const apiOrigin=(import.meta.env.VITE_API_URL || (import.meta.env.DEV?'http://localhost:4000':'')).replace(/\/+$/,'')
const apiUrl=apiOrigin+'/api'
import {DailySheet} from './DailySheet'
import './ledger.css'
import {Portal} from './Portal'
import {browserCredential} from './login'
import {Shell,Overview,Reports,TeamModal} from './Stitch'
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {roles} from './roles'
const money=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2})
const pct=(n,d)=>d?(100*n/d).toFixed(1)+'%':'—'
const grade=y=>y>=5?'A':y>=2?'B':'C'
const sum=(rows,k)=>rows.reduce((s,r)=>s+r[k],0)
const indian=d=>new Date(new Date(d).getTime()+19800000).toISOString().slice(0,10)
const Button=({children,click,style=''})=><button className={style} type="button" onClick={click}>{children}</button>
const Field=({label,name,type='text',value,optional=false,...props})=><label>{label}<input name={name} type={type} defaultValue={value} required={!optional} maxLength={300} {...props}/></label>
const Phone=({value,optional})=><Field name="phone" label={optional?'Phone (optional)':'Phone number'} type="tel" pattern="[0-9]{10}" maxLength={10} value={value} optional={optional}/>
const Amount=props=><Field type="number" step="0.01" min="0" {...props}/>
const Select=({name,label,list,value,...props})=><label>{label}<select name={name} defaultValue={value} {...props}>{list.map(i=>{const [v,t]=Array.isArray(i)?i:[i,i];return <option key={v} value={v}>{t}</option>})}</select></label>
const Title=({name,sub,children})=><div className="row"><div><h1>{name}</h1><p>{sub}</p></div><div className="actions">{children}</div></div>
const Stats=({items})=><div className="stats">{items.map(([t,v])=><article key={t}><small>{t}</small><strong>{v}</strong></article>)}</div>
function Table({headers,rows,total}){
 const cells=r=>r.map((v,i)=><td key={i} data-label={headers[i]} className={String(v).startsWith('₹')?'num':''}>{v}</td>)
 return <div className="sheet"><table><thead><tr>{headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{cells(r)}</tr>)}</tbody>{total&&<tfoot><tr>{cells(total)}</tr></tfoot>}</table>{!rows.length&&<div className="empty">No entries yet</div>}</div>
}
function Form({submit,label,children}){
 const [busy,set]=useState(false),[error,fail]=useState('')
 async function send(e){
  e.preventDefault();if(busy)return
  const values=Object.fromEntries(new FormData(e.currentTarget))
  set(true);fail('')
  try{await submit(values)}catch(err){fail(err.message)}finally{set(false)}
 }
 return <form onSubmit={send}>{children}{error&&<p className="error" role="alert">{error}</p>}<div className="actions"><button disabled={busy} className="primary">{busy?'Saving…':label}</button></div></form>
}
function Modal({title,close,children,wide}){
 const ref=useRef()
 useEffect(()=>{ref.current.showModal()},[])
 return <dialog ref={ref} onCancel={close} className={wide?'large':''}><div className="row"><h2>{title}</h2><Button click={close}>×</Button></div>{children}</dialog>
}
const newPassword=<Field name="password" type="password" label="New password · exactly 9 characters" minLength={9} maxLength={9}/>
const showrooms=['Gurudev','R Studio','Chhindwara','Rashi Nagpur','Seoni']
function showroom(branch,unit){
 return branch==='Nagpur'?(unit==='Rashi Fashion'?'Rashi Nagpur':unit):branch
}
function GPReport({data,go}){
 const [sheet,setSheet]=useState(false)
 const [date,choose]=useState(data.today)
 if(sheet)return <DailySheet {...{data,showroom,showrooms}} back={()=>setSheet(false)}/>
 const rows=data.reports.filter(r=>r.day===date)
 const group=name=>rows.filter(r=>showroom(r.branch,r.unit)===name)
 const metrics=items=>items.length?[pct(sum(items,'gp'),sum(items,'sales')),money(sum(items,'gp')),money(sum(items,'sales'))]:['—','—','—']
 const physical=rows.filter(r=>r.branch!=='Online')
 const summary=[...new Set([...showrooms,...Object.entries(data.branches).filter(([b])=>b!=='Online').flatMap(([b,units])=>units.map(u=>showroom(b,u)))])].map(name=>{
  const expected=Object.entries(data.branches).flatMap(([b,units])=>units.filter(u=>showroom(b,u)===name)).length
  const items=group(name)
  return [name,items.length+' / '+expected,...metrics(items)]
 })
 return <div className="workspace relative"><main>
 <Title name="GP &amp; Sales" sub="Gross profit and sales from submitted daily reports"><Button style="primary" click={()=>setSheet(true)}>Daily sheet</Button><Button click={()=>go('overview')}>Back to branches</Button></Title>
 <div className="gpHighlights">
 <Field name="date" label="Report date" type="date" max={data.today} value={date} onChange={e=>choose(e.target.value)}/>
 {['Gross margin','Gross profit','Showroom sales'].map((label,i)=><div key={label}><small>{label}</small><strong>{metrics(physical)[i]}</strong></div>)}
 </div>
 <Table headers={['Showroom','Reports','GP %','GP amount','Sales amount']} rows={summary} total={['All branch total amount',physical.length+' / '+Object.entries(data.branches).reduce((n,[b,u])=>b==='Online'?n:n+u.length,0),...metrics(physical)]}/>
 <p>Totals include submitted showroom reports only. Online sales are separate. GP % uses total gross profit divided by total sales.</p>
 {group('Online').length>0&&<Table headers={['Channel','GP %','GP amount','Sales amount']} rows={[['Online',...metrics(group('Online'))]]}/>}
 <h2>Branch Daily Report</h2>
 <Table headers={['Branch','Unit','Entry by','Bills','Return customers','Customer visits','Reason for return','Good things at branch','Bad things at branch']} rows={rows.map(r=>[showroom(r.branch,r.unit),r.unit,r.author,...['bills','returns','customers','returnReason','good','bad'].map(k=>r[k]===0?0:r[k]||'—')])}/>
 </main></div>
}
function Daily({data,run}){
 const [seq,inc]=useState(0),[f,set]=useState({}),[receipt,save]=useState(null)
 const units=data.branches[data.u.branch],pending=units.filter(x=>!data.submitted.includes(x))
 return <><Title name="Branch Daily Report" sub={data.u.branch+' · End of day · '+data.today}/>
 <p>Pending today · {pending.join(' / ')||'All units submitted'}</p>
 <details><summary>Today's sales by unit · {data.u.branch}</summary>
 <Table headers={['Unit','Sales','Gross profit']} rows={units.map(unit=>{
  const row=data.todaySales?.find(r=>r.unit===unit)
  return row?[unit,money(row.sales),money(row.gp)]:[unit,'Pending','—']
 })}/></details>
 {receipt&&<section className="notice">Report submitted · {receipt.unit} · {receipt.day} · GP {pct(+receipt.gp,+receipt.sales)}</section>}
 <article className="dailySheet" onInput={e=>set(Object.fromEntries(new FormData(e.target.form)))}>
 <Form key={seq} label="Submit daily report" submit={async v=>{await run('report',v);inc(n=>n+1);save(v);set({})}}>
 <h3 className="sectionTitle">Sales &amp; footfall</h3><Select label="Unit" name="unit" list={units} value={pending[0]}/><Field name="day" type="date" label="Date" value={data.today} max={data.today}/>
 <Field label="Your Branch" value={showroom(data.u.branch,f.unit||pending[0]||units[0])} key={f.unit||pending[0]||units[0]} type="text" readOnly/><Amount label="Today's Sales (₹)" name="sales"/><Amount label="Gross profit (₹)" name="gp" min={undefined}/>
 <Amount label="Footfall (%)" name="foot" max="100"/><h3 className="sectionTitle">Daily deposit</h3><Amount label="Offline cash (₹)" name="cash" value={0}/>
 <Amount label="UPI (₹)" name="upi" value={0}/><Amount label="Card (₹)" name="card" value={0}/>
 <Select label="Bank name" name="bank" list={[['','Select bank or leave for cash only'],'Indian Bank','Kotak Bank','Bank of India','SBI','HDFC Bank','ICICI Bank','Axis Bank','Other']}/>
 <div className="depositTotal"><small>GP {pct(+f.gp,+f.sales)} · Total deposit</small><strong>{money((+f.cash||0)+(+f.upi||0)+(+f.card||0))}</strong></div>
 <h3 className="sectionTitle">Visits &amp; returns</h3><Amount label="Total no. of bills" name="bills" optional step="1"/>
 <Amount label="No. of return customers" name="returns" optional step="1"/>
 <Amount label="Total customer visits" name="customers" optional step="1"/>
 <Field label="Reason for return" name="returnReason" optional/>
 <Field label="Good things at branch" name="good" optional/>
 <Field label="Bad things at branch" name="bad" optional/>
 </Form></article></>
}
function VisitInfo({v}){
 return <details><summary className="cursor-pointer">Visit details</summary>
 {Object.entries({'Mobile':v.phone,'Shop':v.shop,'Address':v.address,'City / repeat':v.area,'Source':v.source,'Purpose':v.purposes?.join(', '),'Special requirement':v.special,'Budget':v.budget!=null?money(v.budget):null}).map(([k,x])=>x?<p key={k} style={{whiteSpace:'normal',overflowWrap:'anywhere'}}>{k} · {x}</p>:null)}</details>
}
function CustomerCell({v}){
 return <><div className="who"><span aria-hidden="true">{v.name.trim().slice(0,1).toUpperCase()}</span><div><b>{v.name}</b><small>{v.phone}</small></div></div><VisitInfo v={v}/></>
}
function Requirements({data}){
 const manager=data.u.role==='admin'
 const page=useVisitPage(data.visits,'requirements')
 return <>{page.controls}<Table headers={['Customer','Visit','Requirement','Budget','Salesperson']} rows={page.rows.map(v=>{
  const person=data.team?.find(p=>p.id===v.staff)||v.agentInfo
  return [<CustomerCell v={v}/>,<>{v.unit||'—'}<small>{stamp(v.created,indian(Date.now()))} IST</small>{manager&&<small>By {v.enteredBy||'—'}</small>}</>,
   <>{v.category}<small>{v.special}</small></>,v.budget==null?'—':money(v.budget),
   <>{v.agent||'Unassigned'}{person&&<small>{person.years} yrs · {person.expertise||'General'}{person.phone?' · '+person.phone:''}</small>}{manager&&<ServiceRange visit={v}/>}</>]
 })}/></>
}
function Feedback({rows,open}){
 const finished=rows.filter(v=>v.closed).sort((a,b)=>Date.parse(b.closed)-Date.parse(a.closed))
 const page=useVisitPage(finished,'feedback')
 return <><Title name="Customer feedback" sub={finished.length+' completed visits'}/>{page.controls}
 <Table headers={['Customer','Visit','Outcome','Feedback & notes','Transaction']}
 rows={page.rows.map(v=>[<CustomerCell v={v}/>,<>{v.category}<small>{v.unit} · {indian(v.closed)}</small><small>{v.agent||'Unassigned'}</small></>,
 <><span className={v.status==='Purchased'?'tag':'busy'}>{v.status}</span><small>{v.reason}</small></>,
 <><span>{v.feedback||'—'}</span>{v.notes&&<small>Staff note · {v.notes}</small>}<small>{v.feedbackBy} · {roles[v.feedbackRole]||'Legacy'}</small></>,
 v.status==='Purchased'?<>{v.sales!=null&&<small>{money(v.sales)} · GP {money(v.profit)}</small>}<Button click={()=>open('sale',v)}>{v.sales==null?'Record sale':'Edit sale'}</Button></>:'—'])}/></>
}
function PeoplePages({data,browse}){
 if(!data.more&&!data.after&&!data.lookup)return null
 return <section>
 <p>Showing up to 200 accounts per page.</p>
 <form className="actions" onSubmit={e=>{e.preventDefault();browse('find',e.currentTarget.elements.query.value.trim())}}>
 <Field name="query" label="Exact username" optional value={data.lookup}/>
 <button>Find</button><Button click={()=>browse('first')}>First page</Button>
 {data.after&&<Button click={()=>browse('prev')}>Previous page</Button>}
 {data.more&&<Button click={()=>browse('next',data.people.at(-1).login)}>Next page</Button>}
 </form></section>
}
function useVisitPage(visits,label){
 const [query,search]=useState(''),[index,choose]=useState(0)
 const term=query.trim().toLowerCase()
 const matches=term?visits.filter(v=>[v.name,v.agent,v.category,v.phone,v.shop].some(x=>String(x||'').toLowerCase().includes(term))):visits
 const size=24,last=Math.max(0,Math.ceil(matches.length/size)-1)
 const page=Math.min(index,last),offset=page*size
 const controls=(visits.length>size||query||(['feedback','requirements'].includes(label)&&visits.length>0))&&<div className="row">
  <label>Find {label}<input type="search" value={query} placeholder="Customer, phone, shop or salesperson" onChange={e=>{search(e.target.value);choose(0)}}/></label>
  {last>0&&<div className="actions">
   <button type="button" disabled={!page} onClick={()=>choose(page-1)}>Previous</button>
   <small aria-live="polite">{matches.length?((offset+1)+'–'+Math.min(matches.length,offset+size)+' of '+matches.length):'No matching visits'}</small>
   <button type="button" disabled={page>=last} onClick={()=>choose(page+1)}>Next</button>
  </div>}
 </div>
 return {controls,rows:matches.slice(offset,offset+size)}
}
const categories=['Saree wholesale','Saree retail','Lehenga','Wedding / Basta','Suit','Other']
const clockListeners=new Set()
let clockTimer,clockNow=Date.now(),serverOffset=0
function tickClock(){
 clockNow=Date.now()+serverOffset
 clockListeners.forEach(listener=>listener())
}
function subscribeClock(listener){
 clockListeners.add(listener)
 if(clockListeners.size===1){
  tickClock()
  clockTimer=setInterval(tickClock,1000)
  document.addEventListener('visibilitychange',tickClock)
 }
 return ()=>{
  clockListeners.delete(listener)
  if(!clockListeners.size){
   clearInterval(clockTimer)
   document.removeEventListener('visibilitychange',tickClock)
  }
 }
}
const readClock=()=>clockNow
const indiaTime=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true})
const indiaDate=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric'})
function stamp(value,day){
 const date=new Date(value)
 return (indian(date)===day?'':indiaDate.format(date)+' · ')+indiaTime.format(date).toUpperCase()
}
function elapsed(ms){
 const seconds=Math.max(0,Math.floor(ms/1000))
 return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
}
function Duration({since,label}){
 const now=React.useSyncExternalStore(subscribeClock,readClock)
 if(!since)return label?<span>{label} · Start unknown</span>:null
 const duration=elapsed(now-Date.parse(since))
 return label?<div className="statusTime"><b>{label} · <time role="timer" dateTime={since}>{duration}</time></b>
 <span>Since {stamp(since,indian(now))} IST</span></div>:<> · {duration}</>
}
function ServiceRange({visit}){
 const end=visit.released||visit.closed
 if(!visit.assigned||!end)return null
 const day=indian(Date.now()+serverOffset)
 return <small className="serviceRange">Served {stamp(visit.assigned,day)} – {stamp(end,day)} IST · {elapsed(Date.parse(end)-Date.parse(visit.assigned))}</small>
}
function Team({data,open,run,manage=false}){
 return <>{manage&&<><Title name="Salespeople" sub="Profiles only · no login access"><Button style="primary" click={()=>open('salesperson')}>+ Add salesperson</Button></Title>
 <details><summary>How grades work</summary><p>{Object.entries(data.weights).map(([k,v])=>k+' '+v+'%').join(' · ')}. A starts at 70, B at 35. Age does not affect scores. Only sales recorded against a visit count.</p></details></>}
 <section className="team">{data.team.map(p=><div key={p.id}>
 <b>{p.name}</b><small>{p.unit||'Set unit'} · {p.expertise||'General'}</small>
 <small>Grade {p.grade} · {p.score}/100 · {p.years} yrs</small>
 <div className={p.busySince?'statusBlock occupied':'statusBlock available'}><Duration label={p.busySince?'Busy':'Free'} since={p.busySince||p.freeSince}/></div>
 <details><summary>Profile</summary><p>{p.phone} {p.age?' · Age '+p.age:''}</p>
 <p>{p.engagements} customers · {p.tasks} completed · {p.purchases} purchases</p>
 <p>Sales {money(p.sales)} · Profit {money(p.profit)}</p><small>{p.since?'Experience tracked from '+p.since:'Legacy profile'}</small></details>
 {manage?<div className="actions"><Button click={()=>open('salesperson',p)}>Edit</Button><Button style="danger" click={()=>open('removeSalesperson',p)}>Remove</Button></div>:!p.visit&&<Button click={()=>open('availability',p)}>{p.manual?'Mark free':'Mark busy'}</Button>}
 </div>)}</section>
 {!data.team.length&&<p>Add a salesperson to enable assignments.</p>}</>
}
function Assignment({v,team,run}){
 const free=team.filter(p=>p.unit===v.unit&&!p.busySince)
 const suggestion=v.suggestion
 const pick=free.find(p=>p.id===suggestion?.id)
 const [choice,choose]=useState('')
 if(!pick)return <small>No salesman is free in this unit yet.</small>
 const {target,expert,wins,longestFree}=suggestion
 const alternatives=free.filter(p=>p.id!==pick.id)
 const selected=alternatives.find(p=>p.id===choice)
 const person=selected||pick
 return <div className="assign">
 <span className="roleCaption">{selected?'Selected salesman':'Suggested salesman'}</span>
 <div className="staffIdentity"><strong>{person.name}</strong><span>Grade {person.grade} · {person.years} yrs</span></div>
 <div className="whyPick"><span>{!selected&&longestFree?'Longest free among matches':'Free'}<Duration since={person.freeSince}/></span>{!selected&&expert&&<span>{v.category} specialist</span>}{target===person.grade&&<span>Budget match</span>}</div>
 {!selected&&<details><summary>Why this suggestion?</summary><small>{target?'Budget grade '+target:'No budget specified'} · {pick.score}/100 · {wins} similar purchases. {expert?'Specialises in '+v.category+'.':'No exact specialist in the best available grade.'} {longestFree?'Free longest among equally suitable staff.':''}</small></details>}
 <Form label={selected?'Assign '+selected.name:'Accept suggestion'} submit={()=>run('assign',{id:v.id,staff:person.id})}>
 {alternatives.length>0&&<select aria-label={'Choose another salesman for '+v.name} value={selected?.id||''} onChange={e=>choose(e.target.value)}>
 <option value="">{selected?'Use suggestion · '+pick.name:'Choose another salesman'}</option>
 {alternatives.map(p=><option key={p.id} value={p.id}>{p.name} · Grade {p.grade} · {p.years} yrs</option>)}
 </select>}
 </Form>
 </div>
}
function Floor({data,open,run,refresh}){
 const manager=data.u.role==='admin',rows=data.visits
 const serving=rows.filter(v=>v.status==='Serving'),waiting=rows.filter(v=>v.status==='Waiting').reverse()
 const released=rows.filter(v=>v.status==='Released')
 const team=data.team||[],free=team.filter(p=>!p.busySince)
 const [tab,select]=useState(0)
 const groups=[['All',manager?[...waiting,...serving,...released]:[...serving,...released,...waiting]],['Waiting',waiting],['In service',serving],['Feedback due',released]]
 const current=groups[tab][1].length?tab:0
 return <section className="desk">
 <div className="deskHero">
 <div><small>{[data.u.branch,data.u.unit].filter(Boolean).join(' · ')}</small>
 <h1>{manager?'Live floor':'Unit desk'}</h1></div>
 <Button style="gold" click={()=>open('intake')}>+ Customer intake</Button></div>
 {manager&&<details className="roster"><summary>Sales team <span>{free.length} free · {team.length-free.length} busy</span></summary><Team data={data} open={open} run={run}/></details>}
 <div className="row deskLine"><h2>Customers</h2><button type="button" aria-label="Refresh" title="Refresh" onClick={refresh}><span className="material-symbols-outlined">refresh</span></button></div>
 {groups[0][1].length>0?<><div className="filters">{groups.map(([label,list],i)=><button key={label} aria-pressed={current===i} disabled={!list.length} onClick={()=>select(i)}>{label} <b>{list.length}</b></button>)}</div>
 <VisitList key={current} label="Customers" visits={groups[current][1]} {...{manager,open,team,run}}/></>:
 <div className="deskEmpty"><span className="material-symbols-outlined">storefront</span><h3>No open visits</h3><p>Use Customer intake when someone arrives.</p></div>}
 </section>}
function VisitList({label,visits,manager,open,team,run,history=false}){
 const page=useVisitPage(visits,label.toLowerCase())
 return <>{history&&<h2>{label} · {visits.length}</h2>}{page.controls}
 <div className="grid">{!visits.length&&<p>No visits here yet.</p>}{page.rows.map(v=><article key={v.id}>
 <div className="row"><div><span className="roleCaption">Customer</span><h3>{v.name}</h3></div><span className="tag">{!history&&<>{v.status==='Waiting'?'Waiting':v.status==='Serving'?'In service':'Feedback due'}{manager?' · ':''}</>}{(manager||history)&&(v.unit||'Legacy')}</span></div>
 <p>{v.category} · {v.budget==null?'Budget not specified':money(v.budget)}</p>
 <p>{v.agent?<><span className="roleCaption">{v.released||history?'Served by salesman':'Assigned salesman'}</span><strong>{v.agent}</strong></>:v.status==='Waiting'?'Waiting for salesman':'No salesman assigned'}{!history&&!(manager&&v.status==='Serving')&&<Duration since={v.released||v.assigned||v.created}/>}</p>
 {manager&&v.status==='Serving'&&<div className="statusBlock occupied"><Duration label="Busy" since={v.assigned||v.created}/></div>}
 {manager&&<ServiceRange visit={v}/>}
 {v.agentInfo&&<small>{team?.find(p=>p.id===v.staff)?.years??v.agentInfo.years} yrs · {v.agentInfo.expertise||'General'}{v.agentInfo.phone?' · '+v.agentInfo.phone:''}</small>}
 <VisitInfo v={v}/>{manager&&history&&<small>Intake by {v.enteredBy||'—'}</small>}
 {!history&&manager&&v.status==='Waiting'&&<Assignment v={v} team={team} run={run}/>}
 {!history&&<div className="actions">{manager&&<Button click={()=>open('requirement',v)}>Edit requirement</Button>}
 {v.status==='Serving'&&<Button click={()=>open('release',v)}>Mark free</Button>}
 <Button style={manager&&v.status==='Waiting'?'':'primary'} click={()=>open('finish',v)}>Give feedback</Button></div>}
 </article>)}</div></>
}
function AccountForm({owner,data,person,run}){
 const available=Object.keys(data.branches).filter(branch=>branch===person.branch||!data.managedBranches?.includes(branch))
 if(owner&&!available.length)return <p>Every branch has an Admin. Edit or remove an existing Admin to reassign a branch.</p>
 return <Form label={person.id?'Save changes':owner?'Create Admin':'Create Enduser'} submit={v=>run(person.id?'edit':'add',{...v,id:person.id})}>
 <Field label="Full name" name="name" value={person.name}/><Phone value={person.phone}/>
 {owner?<Select name="branch" label="Branch" list={available} value={person.branch}/>:<Select name="unit" label="Assigned unit" list={data.branches[data.u.branch]} value={person.unit}/>}
 {!person.id&&<Field name="username" label="Username" pattern="[A-Za-z][A-Za-z0-9._]{2,49}" autoComplete="off"/>}
 <Field type="password" name="password" optional={!!person.id} label={person.id?'New password · 9 characters (leave blank to keep current)':'Set password · exactly 9 characters'} minLength={9} maxLength={9} autoComplete="new-password"/>
 </Form>
}
function Directory({data,open,run,owner=false,browse}){
 const [add,set]=useState(data.people.length===0&&owner&&!data.lookup&&!data.after)
 return <>{owner?<nav><Button style={add?'active':''} click={()=>set(true)}>+ Add Admin</Button><Button style={add?'':'active'} click={()=>set(false)}>Remove / Manage</Button></nav>:<Title name="Unit Endusers" sub="One unit per account"><Button style="primary" click={()=>open('add')}>+ Add Enduser</Button></Title>}
 {!add&&<PeoplePages data={data} browse={browse}/>}
 {add?<AccountForm owner data={data} person={{}} run={run}/>:<Table headers={['Name',owner?'Branch':'Unit','Phone','Username','Actions']} rows={data.people.map(p=>[p.name,owner?p.branch:p.unit,p.phone,p.login,<div className="actions"><Button click={()=>open('edit',p)}>Edit</Button><Button click={()=>open('otp',p)}>Reset OTP</Button><Button style="danger" click={()=>open('remove',p)}>Remove</Button></div>])}/>}</>
}
function PhotoField({current=''}){
 const [photo,update]=useState(current),[error,fail]=useState('')
 async function load(e){
  const file=e.target.files[0]
  if(!file)return
  const input=e.target
  input.setCustomValidity("Processing photo…")
  try{
   if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8000000)throw Error()
   const img=await createImageBitmap(file),canvas=document.createElement('canvas')
   canvas.width=canvas.height=128
   const side=Math.min(img.width,img.height)
   canvas.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,128,128)
   img.close();if(input.files[0]!==file)return;input.setCustomValidity('');update(canvas.toDataURL('image/jpeg',0.82));fail('')
  }catch{input.value='';input.setCustomValidity('');fail('Choose a JPG, PNG or WebP image under 8 MB.')}
 }
 return <div><label>Unit photo (optional)<input type="file" accept="image/png,image/jpeg,image/webp" onChange={load}/></label>
 <input type="hidden" name="photo" value={photo}/>{error&&<p className="error">{error}</p>}
 {photo&&<div className="actions"><img src={photo} className="rounded-full w-16 h-16" alt="Unit preview"/><Button click={()=>update('')}>Remove photo</Button></div>}</div>
}
function Popup({box,close,open,data,run}){
 const {type:t,item:v}=box
 const [left,set]=useState(false)
 const owner=data.u?.role==='superadmin'
 const titles={branch:'New branch',unit:'New unit',photo:'Unit photo',profile:'Superadmin profile',changePhone:'Change registered mobile',confirmPhone:'Verify mobile',sale:'Record sale',release:'Complete service',salesperson:v.id?'Edit salesperson':'New salesperson',availability:'Availability',removeSalesperson:'Remove salesperson',updated:'Password updated',mmg:'Manage Admins',edit:'Edit '+v.name,add:'Add Enduser',remove:'Remove '+v.name+'?',credentials:'Credentials ready',otp:'Password reset',reset:'Verify registered phone',password:'Change password',intake:'Customer Visit data',requirement:'Edit requirement',finish:'Customer feedback · '+v.name}
 return <Modal title={titles[t]} close={close} wide={['mmg','intake','requirement'].includes(t)}>
 {t==='branch'&&<Form label="Create branch" submit={values=>run(t,values)}><Field label="Branch name" name="branch" maxLength={60}/><Field label="First unit" name="unit" maxLength={60}/><PhotoField/></Form>}
 {t==='unit'&&<Form label="Create unit" submit={values=>run(t,{...values,branch:v.branch})}><p>{v.branch}</p><Field label="Unit name" name="unit" maxLength={60}/><PhotoField/></Form>}
 {t==='photo'&&<Form label="Save photo" submit={fields=>run(t,{...fields,branch:v.branch,unit:v.unit})}>
 <p>{v.branch} · {v.unit}</p><PhotoField current={data.photos?.[JSON.stringify([v.branch,v.unit])]}/></Form>}
 {t==='profile'&&<><p>{data.u.name} · {data.u.login}</p><p>Registered mobile · {data.u.phone}</p><div className="actions"><Button click={()=>open('changePhone')}>Change mobile</Button><Button click={()=>open('password')}>Change password</Button></div></>}
 {t==='changePhone'&&<Form label="Verify new mobile" submit={fields=>run(t,fields)}><Field type="password" name="current" label="Current password"/><Phone/><p>We’ll send a code to this new number.</p></Form>}
 {t==='confirmPhone'&&<Form label="Confirm and sign out" submit={fields=>run(t,fields)}><p>New mobile ending in {v.last}</p><Field label="Verification code" name="code" pattern="[0-9]{6}" maxLength={6}/></Form>}
 {t==='salesperson'&&<Form label="Save salesperson" submit={fields=>run(t,{...fields,id:v.id})}>
 <Field label="Full name" name="name" value={v.name}/><Phone optional value={v.phone}/>
 <Select name="unit" label="Unit" list={data.branches[data.u.branch]} value={v.unit}/>
 <Amount label="Experience in years" step="1" name="years" value={v.years??0} max="80"/>
 <Amount label="Age (optional)" name="age" value={v.age??''} optional step="1" min="1" max="100"/>
 <Select name="expertise" label="Speciality" list={[[ '', 'General'],...categories]} value={v.expertise}/>
 </Form>}
 {['removeSalesperson','availability','release'].includes(t)&&<Form label="Confirm" submit={()=>run(t,{id:v.id,mode:v.manual?'free':'busy'})}>
 <p>{t==='release'?'Mark '+v.agent+' free and keep the assignment record for feedback?':t==='availability'?'Mark '+v.name+(v.manual?' available?':' busy with other work?'):'Remove '+v.name+' from the active sales team?'}</p></Form>}
 {t==='sale'&&<Form label="Save sale" submit={fields=>run(t,{...fields,id:v.id})}><p>{v.name} · {v.agent}</p><Amount label="Sale amount (₹)" name="sales" value={v.sales}/><Amount label="Gross profit (₹)" name="profit" min={undefined} value={v.profit}/></Form>}
 {t==='mmg'&&<Directory owner data={data} open={open} run={run}/>}
 {['edit','add'].includes(t)&&<AccountForm owner={owner} data={data} person={v} run={run}/>}
 {t==='remove'&&<Form label="Confirm removal" submit={()=>run(t,{id:v.id})}><p>Access will be revoked. Historical records will remain.</p></Form>}
 {t==='updated'&&<><p>Use your new password to sign in.</p><Button click={close}>Back to sign in</Button></>}
 {t==='credentials'&&<><p>Share privately. This password is shown only once.</p><small>Username</small><code>{v.login}</code><small>Password</small><code>{v.password}</code></>}
 {t==='password'&&<Form label="Save and sign out" submit={fields=>run(t,fields)}><Field label="Current password" name="current" type="password"/>{newPassword}</Form>}
 {t==='otp'&&<Form label="Send OTP to registered phone" submit={fields=>run(t,fields)}><Field name="login" label={v.login?'Username':'Email, mobile or username'} value={v.login||v.prefill} readOnly={!!v.login}/></Form>}
 {t==='reset'&&<Form label="Reset password" submit={fields=>run(t,fields)}><Field label="Username" name="login" value={v.login} readOnly/><p>Enter the code sent to the registered phone ending in {v.last}. It expires in 5 minutes.</p><Field autoComplete="one-time-code" inputMode="numeric" label="6-digit OTP" name="code" pattern="[0-9]{6}"/>{!data.u&&<>{newPassword}<Field name="confirm" type="password" label="Confirm new password" minLength={9} maxLength={9}/></>}</Form>}
 {['intake','requirement'].includes(t)&&<Form label={v.id?'Save requirement':'Add to queue'} submit={fields=>run(t,{...fields,id:v.id})}>
 <h3 className="sectionTitle">Customer details</h3>
 <Field label="Customer name *" name="name" value={v.name}/><Field label="Mobile number *" name="phone" type="tel" pattern="[0-9]{10}" inputMode="numeric" maxLength={10} value={v.phone}/>
 {t==='intake'&&data.u.role==='admin'?<Select label="Unit" name="unit" list={data.branches[data.u.branch]}/>:<Field label="Unit" readOnly value={v.unit||data.u.unit||'—'}/>}
 <Field label="Shop name" name="shop" optional value={v.shop}/>
 <h3 className="sectionTitle">Shopping preferences</h3>
 <Select label="Requirement" name="category" value={v.category} list={categories}/><Amount optional label="Budget / Investment (₹)" name="budget" value={v.budget??''}/>
 <fieldset className="wide purpose"><legend>Purpose of purchase</legend><div>{['New Shop','Old Shop','Marriage'].map((name,i)=><label key={name}><input type="checkbox" name={'purpose'+i} defaultChecked={v.purposes?.includes(name)}/> {name}</label>)}</div></fieldset>
 <Field label="Special requirement" name="special" optional value={v.special}/>
 <Field label="Salesperson" readOnly value={v.agent||'Admin assigns on live floor'}/>
 <h3 className="sectionTitle">Location &amp; referral</h3>
 <Field label="Address" name="address" optional value={v.address}/>
 <Field label="City, area or repeat customer" name="area" optional value={v.area}/>
 <Field label="आपको हमारी दुकान के बारे में कैसे पता चला?" name="source" list="sources" placeholder="Facebook, Instagram or referral" optional value={v.source}/>
 <datalist id="sources"><option>Facebook</option><option>Instagram</option><option>Referral</option></datalist></Form>}
 {t==='finish'&&<Form label="Complete visit" submit={fields=>run(t,{...fields,id:v.id})}><h3 className="sectionTitle">Visit outcome</h3><div className="outcome"><input type="hidden" name="status" value={left?'Left without buying':'Purchased'}/>{['Purchased','Left without buying'].map((label,i)=><button key={label} type="button" aria-pressed={left===!!i} onClick={()=>set(!!i)}>{label}</button>)}</div>{left&&<Field name="reason" label="Exit reason"/>} {!left&&data.u.role==='admin'&&<><Amount label="Sale amount (₹)" name="sales"/><Amount label="Gross profit (₹)" name="profit" min={undefined}/></>}<h3 className="sectionTitle">Feedback</h3><label>Staff notes<textarea name="notes" maxLength={300}/></label><label>Customer feedback<textarea name="feedback" maxLength={300}/></label></Form>}
 </Modal>
}
const menus={superadmin:{overview:'Branches',reports:'Report history',mmg:'Manage Admins'},admin:{floor:'Live floor',daily:'Daily report',directory:'Sales staff',cashiers:'Endusers',requirements:'Requirements',feedback:'Feedback'},enduser:{floor:'Unit desk',requirements:'Requirements'}}
async function request(action,values={}){
 if(action==='login'&&globalThis.crypto?.subtle){
  const {login,password,remember}=values
  const params=await request('loginSalt',{login})
  if(!params.legacy){
   const credential=await browserCredential(password,params.salt)
   return request('browserLogin',{login,credential,remember})
  }
 }
 let json
 try{
  const response=await fetch(apiUrl,{credentials:'include',method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,action}),signal:AbortSignal.timeout(action==='login'?615000:20000)})
  const serverTime=Date.parse(response.headers.get('date'))
  if(Number.isFinite(serverTime)&&Math.abs(serverTime-Date.now()-serverOffset)>2000)serverOffset=serverTime-Date.now()
  json=await response.json()
 }catch{
  throw Error(action==='state'?'Could not reach the CRM server. Reconnecting automatically…':'Connection lost. Check whether the change was saved before trying again.')
 }
 if(json.error)throw Error(json.error)
 return json
}
function App(){
 const [data,setData]=useState(null),[page,setPage]=useState(''),[box,setBox]=useState(null),[error,fail]=useState(''),[initial,filter]=useState(['',''])
 const [reportKey,setReportKey]=useState(0)
 const cursors=useRef([]),lookup=useRef("")
 const revision=useRef(0),last=useRef(''),busy=useRef(false)
 const user=data?.u,role=user?.role
 const open=(type,item={})=>setBox({type,item}),close=()=>setBox(null)
 function go(p){
  if(p==='mmg')return open('mmg')
  if(p==='reports')setReportKey(k=>k+1)
  filter(['','']);setPage(p);window.scrollTo(0,0)
 }
 async function sync(force=false,revisionHint,initialState){
  const n=++revision.current
  const next=initialState||await request('state',{revision:revisionHint,after:cursors.current.at(-1),lookup:lookup.current})
  if(next.unchanged){fail('');return}
  if(n!==revision.current)return
  const key=next.u?.id||''
  if(force||key!==last.current){cursors.current=[];lookup.current='';close();setPage(next.u?.role==='superadmin'?'overview':'floor');filter(['','']);last.current=key}
  setData(next);fail('')
 }
 const refresh=()=>sync().catch(e=>fail(e.message))
 useEffect(()=>{refresh()},[])
 useEffect(()=>{
  if(box||(!user&&!error))return
  let timer,stopped=false,delay=5000
  const poll=async()=>{
   if(!document.hidden&&!busy.current){
    try{await sync(false,data?.revision);delay=5000}
    catch(e){fail(e.message);delay=Math.min(delay*2,30000)}
   }
   if(!stopped)timer=setTimeout(poll,delay+Math.random()*450)
  }
  timer=setTimeout(poll,4700+Math.random()*600)
  return ()=>{stopped=true;clearTimeout(timer)}
 },[user?.id,box,data?.revision,error])
 async function run(a,v){
  const r=await request(a,v)
  if(a==='changePhone')return open('confirmPhone',r)
  if(a==='otp')return open('reset',{login:v.login,last:r.last})
  try{await sync(false,undefined,a==='login'&&r.u?r:undefined)}catch{fail('Saved. Waiting for the connection to refresh your dashboard.')}
  if(a==="reset"&&!r.password)return open("updated")
  if(r.password)open('credentials',r)
  else if(['edit','remove'].includes(a)&&role==='superadmin')open('mmg')
  else setBox(active=>active===box?null:active)
 }
 const exit=async()=>{try{await request('logout');await sync(true)}catch(e){fail(e.message)}}
 function browse(action,value){
  if(action==='next')cursors.current.push(value)
  else if(action==='prev')cursors.current.pop()
  else cursors.current=[]
  lookup.current=action==='find'?value:''
  refresh()
 }
 const props={data,run,open,go,refresh,browse}
 return <>{user&&<Shell user={user} go={go} open={open} exit={exit}/>}
 {role==='superadmin'&&<nav className="superTabs" aria-label="Superadmin navigation">
 {[['overview','dashboard','Dashboard'],['reports','history','Report History'],['gp','monitoring','GP & Sales'],['profile','account_circle','Profile']].map(([key,icon,label])=>
 <button key={key} type="button" aria-current={(page==='sheet'?'gp':page)===key?'page':undefined} onClick={()=>go(key)}><span className="material-symbols-outlined" aria-hidden="true">{icon}</span>{label}</button>)}
 </nav>}
 {error&&<div className="relative z-20 mx-auto mt-6 max-w-xl p-4 rounded-lg bg-warning-container text-primary" role="alert">{error} <Button click={refresh}>Retry</Button></div>}
 {!data?(error?null:<main className="text-center p-6">Connecting…</main>):!user?<Portal {...props}/>:<>{role!=='superadmin'&&<div className="workspace relative staffUI"><main>
 <nav>{Object.entries(menus[role]).map(([p,name])=><Button key={p} style={page===p?'active':''} click={()=>go(p)}>{name}</Button>)}</nav>
 {role==='admin'&&page==='directory'&&<Team manage {...props}/>}
 {role==='admin'&&page==='cashiers'&&<Directory {...props}/>}
 {role==='admin'&&page==='daily'&&<Daily {...props}/>}
 {role!=='superadmin'&&page==='floor'&&<Floor {...props}/>}
 {role!=='superadmin'&&page==='requirements'&&<><Title name="Customer requirements" sub={user.unit||user.branch}><Button style="primary" click={()=>open('intake')}>+ Customer intake</Button></Title><Requirements data={data}/></>}
 {role==='admin'&&page==='feedback'&&<Feedback rows={data.visits} open={open}/>}
</main></div>} {role==='superadmin'&&page==='overview'&&<Overview sheet={()=>go('sheet')} open={open} gp={()=>go('gp')} data={data} show={(b,u)=>{go('reports');filter([b,u])}}/>}
 {role==='superadmin'&&page==='profile'&&<section className="superProfile">
 <h1>Superadmin profile</h1><p>{user.name} · {user.login}</p>
 <div><span>Registered mobile<strong>{user.phone||'Not configured'}</strong></span><Button click={()=>open('changePhone')}>Change mobile</Button></div>
 <div><span>Password<strong>•••••••••</strong></span><Button click={()=>open('password')}>Change password</Button></div>
 </section>}
 {role==='superadmin'&&page==='sheet'&&<DailySheet data={data} showroom={showroom} showrooms={showrooms} back={()=>go('overview')} direct/>}
 {role==='superadmin'&&page==='gp'&&<GPReport {...props}/>}
 {role==='superadmin'&&page==='reports'&&<Reports open={open} key={reportKey} data={data} initial={initial} go={go}/>}</>}
 {box?.type==='mmg'?<TeamModal {...props} close={close}><Directory owner {...props}/></TeamModal>:box&&<div className={user&&role!=='superadmin'?'workspace staffUI':'workspace'}><Popup key={box.type} {...props} box={box} close={close}/></div>}</>
}
createRoot(document.getElementById('app')).render(<App/>)
