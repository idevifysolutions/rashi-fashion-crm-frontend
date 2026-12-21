import React, { useState } from 'react'
import { Button, Title, Table, Form } from '../components/Controls.jsx'
import { roles } from '../roles.js'
import { serverOffset } from '../services/api.js'
import { money, grade, indian } from '../utils/format.js'
function VisitInfo({ v }) {
  return (
    <details>
      <summary className="cursor-pointer">Visit details</summary>
      {Object.entries({
        Mobile: v.phone,
        Shop: v.shop,
        Address: v.address,
        'City / repeat': v.area,
        Source: v.source,
        Purpose: v.purposes?.join(', '),
        'Special requirement': v.special,
        Budget: v.budget != null ? money(v.budget) : null,
      }).map(([k, x]) =>
        x ? (
          <p key={k} style={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>
            {k} · {x}
          </p>
        ) : null,
      )}
    </details>
  )
}
function CustomerCell({ v }) {
  return (
    <>
      <div className="who">
        <span aria-hidden="true">{v.name.trim().slice(0, 1).toUpperCase()}</span>
        <div>
          <b>{v.name}</b>
          <small>{v.phone}</small>
        </div>
      </div>
      <VisitInfo v={v} />
    </>
  )
}
function Requirements({ data }) {
  const manager = data.u.role === 'admin'
  const page = useVisitPage(data.visits, 'requirements')
  return (
    <>
      {page.controls}
      <Table
        headers={['Customer', 'Visit', 'Requirement', 'Budget', 'Salesperson']}
        rows={page.rows.map((v) => {
          const person = data.team?.find((p) => p.id === v.staff) || v.agentInfo
          return [
            <CustomerCell v={v} />,
            <>
              {v.unit || '—'}
              <small>{stamp(v.created, indian(Date.now()))} IST</small>
              {manager && <small>By {v.enteredBy || '—'}</small>}
            </>,
            <>
              {v.category}
              <small>{v.special}</small>
            </>,
            v.budget == null ? '—' : money(v.budget),
            <>
              {v.agent || 'Unassigned'}
              {person && (
                <small>
                  {person.years} yrs · {person.expertise || 'General'}
                  {person.phone ? ' · ' + person.phone : ''}
                </small>
              )}
              {manager && <ServiceRange visit={v} />}
            </>,
          ]
        })}
      />
    </>
  )
}
function Feedback({ rows, open }) {
  const finished = rows.filter((v) => v.closed).sort((a, b) => Date.parse(b.closed) - Date.parse(a.closed))
  const page = useVisitPage(finished, 'feedback')
  return (
    <>
      <Title name="Customer feedback" sub={finished.length + ' completed visits'} />
      {page.controls}
      <Table
        headers={['Customer', 'Visit', 'Outcome', 'Feedback & notes', 'Transaction']}
        rows={page.rows.map((v) => [
          <CustomerCell v={v} />,
          <>
            {v.category}
            <small>
              {v.unit} · {indian(v.closed)}
            </small>
            <small>{v.agent || 'Unassigned'}</small>
          </>,
          <>
            <span className={v.status === 'Purchased' ? 'tag' : 'busy'}>{v.status}</span>
            <small>{v.reason}</small>
          </>,
          <>
            <span>{v.feedback || '—'}</span>
            {v.notes && <small>Staff note · {v.notes}</small>}
            <small>
              {v.feedbackBy} · {roles[v.feedbackRole] || 'Legacy'}
            </small>
          </>,
          v.status === 'Purchased' ? (
            <>
              {v.sales != null && (
                <small>
                  {money(v.sales)} · GP {money(v.profit)}
                </small>
              )}
              <Button click={() => open('sale', v)}>{v.sales == null ? 'Record sale' : 'Edit sale'}</Button>
            </>
          ) : (
            '—'
          ),
        ])}
      />
    </>
  )
}
function useVisitPage(visits, label) {
  const [query, search] = useState(''),
    [index, choose] = useState(0)
  const term = query.trim().toLowerCase()
  const matches = term
    ? visits.filter((v) =>
        [v.name, v.agent, v.category, v.phone, v.shop].some((x) =>
          String(x || '')
            .toLowerCase()
            .includes(term),
        ),
      )
    : visits
  const size = 24,
    last = Math.max(0, Math.ceil(matches.length / size) - 1)
  const page = Math.min(index, last),
    offset = page * size
  const controls = (visits.length > size ||
    query ||
    (['feedback', 'requirements'].includes(label) && visits.length > 0)) && (
    <div className="row">
      <label>
        Find {label}
        <input
          type="search"
          value={query}
          placeholder="Customer, phone, shop or salesperson"
          onChange={(e) => {
            search(e.target.value)
            choose(0)
          }}
        />
      </label>
      {last > 0 && (
        <div className="actions">
          <button type="button" disabled={!page} onClick={() => choose(page - 1)}>
            Previous
          </button>
          <small aria-live="polite">
            {matches.length
              ? offset + 1 + '–' + Math.min(matches.length, offset + size) + ' of ' + matches.length
              : 'No matching visits'}
          </small>
          <button type="button" disabled={page >= last} onClick={() => choose(page + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  )
  return { controls, rows: matches.slice(offset, offset + size) }
}
const categories = ['Saree wholesale', 'Saree retail', 'Lehenga', 'Wedding / Basta', 'Suit', 'Other']
const clockListeners = new Set()
let clockTimer,
  clockNow = Date.now()
function tickClock() {
  clockNow = Date.now() + serverOffset
  clockListeners.forEach((listener) => listener())
}
function subscribeClock(listener) {
  clockListeners.add(listener)
  if (clockListeners.size === 1) {
    tickClock()
    clockTimer = setInterval(tickClock, 1000)
    document.addEventListener('visibilitychange', tickClock)
  }
  return () => {
    clockListeners.delete(listener)
    if (!clockListeners.size) {
      clearInterval(clockTimer)
      document.removeEventListener('visibilitychange', tickClock)
    }
  }
}
const readClock = () => clockNow
const indiaTime = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})
const indiaDate = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})
function stamp(value, day) {
  const date = new Date(value)
  return (indian(date) === day ? '' : indiaDate.format(date) + ' · ') + indiaTime.format(date).toUpperCase()
}
function elapsed(ms) {
  const seconds = Math.max(0, Math.floor(ms / 1000))
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}
function Duration({ since, label }) {
  const now = React.useSyncExternalStore(subscribeClock, readClock)
  if (!since) return label ? <span>{label} · Start unknown</span> : null
  const duration = elapsed(now - Date.parse(since))
  return label ? (
    <div className="statusTime">
      <b>
        {label} ·{' '}
        <time role="timer" dateTime={since}>
          {duration}
        </time>
      </b>
      <span>Since {stamp(since, indian(now))} IST</span>
    </div>
  ) : (
    <> · {duration}</>
  )
}
function ServiceRange({ visit }) {
  const end = visit.released || visit.closed
  if (!visit.assigned || !end) return null
  const day = indian(Date.now() + serverOffset)
  return (
    <small className="serviceRange">
      Served {stamp(visit.assigned, day)} – {stamp(end, day)} IST ·{' '}
      {elapsed(Date.parse(end) - Date.parse(visit.assigned))}
    </small>
  )
}
function Team({ data, open, run, manage = false }) {
  return (
    <>
      {manage && (
        <>
          <Title name="Salespeople" sub="Profiles only · no login access">
            <Button style="primary" click={() => open('salesperson')}>
              + Add salesperson
            </Button>
          </Title>
          <details>
            <summary>How grades work</summary>
            <p>
              {Object.entries(data.weights)
                .map(([k, v]) => k + ' ' + v + '%')
                .join(' · ')}
              . A starts at 70, B at 35. Age does not affect scores. Only sales recorded against a visit
              count.
            </p>
          </details>
        </>
      )}
      <section className="team">
        {data.team.map((p) => (
          <div key={p.id}>
            <b>{p.name}</b>
            <small>
              {p.unit || 'Set unit'} · {p.expertise || 'General'}
            </small>
            <small>
              Grade {p.grade} · {p.score}/100 · {p.years} yrs
            </small>
            <div className={p.busySince ? 'statusBlock occupied' : 'statusBlock available'}>
              <Duration label={p.busySince ? 'Busy' : 'Free'} since={p.busySince || p.freeSince} />
            </div>
            <details>
              <summary>Profile</summary>
              <p>
                {p.phone} {p.age ? ' · Age ' + p.age : ''}
              </p>
              <p>
                {p.engagements} customers · {p.tasks} completed · {p.purchases} purchases
              </p>
              <p>
                Sales {money(p.sales)} · Profit {money(p.profit)}
              </p>
              <small>{p.since ? 'Experience tracked from ' + p.since : 'Legacy profile'}</small>
            </details>
            {manage ? (
              <div className="actions">
                <Button click={() => open('salesperson', p)}>Edit</Button>
                <Button style="danger" click={() => open('removeSalesperson', p)}>
                  Remove
                </Button>
              </div>
            ) : (
              !p.visit && (
                <Button click={() => open('availability', p)}>
                  {p.manual ? 'Mark free' : 'Mark busy'}
                </Button>
              )
            )}
          </div>
        ))}
      </section>
      {!data.team.length && <p>Add a salesperson to enable assignments.</p>}
    </>
  )
}
function Assignment({ v, team, run }) {
  const free = team.filter((p) => p.unit === v.unit && !p.busySince)
  const suggestion = v.suggestion
  const pick = free.find((p) => p.id === suggestion?.id)
  const [choice, choose] = useState('')
  if (!pick) return <small>No salesman is free in this unit yet.</small>
  const { target, expert, wins, longestFree } = suggestion
  const alternatives = free.filter((p) => p.id !== pick.id)
  const selected = alternatives.find((p) => p.id === choice)
  const person = selected || pick
  return (
    <div className="assign">
      <span className="roleCaption">{selected ? 'Selected salesman' : 'Suggested salesman'}</span>
      <div className="staffIdentity">
        <strong>{person.name}</strong>
        <span>
          Grade {person.grade} · {person.years} yrs
        </span>
      </div>
      <div className="whyPick">
        <span>
          {!selected && longestFree ? 'Longest free among matches' : 'Free'}
          <Duration since={person.freeSince} />
        </span>
        {!selected && expert && <span>{v.category} specialist</span>}
        {target === person.grade && <span>Budget match</span>}
      </div>
      {!selected && (
        <details>
          <summary>Why this suggestion?</summary>
          <small>
            {target ? 'Budget grade ' + target : 'No budget specified'} · {pick.score}/100 · {wins} similar
            purchases.{' '}
            {expert
              ? 'Specialises in ' + v.category + '.'
              : 'No exact specialist in the best available grade.'}{' '}
            {longestFree ? 'Free longest among equally suitable staff.' : ''}
          </small>
        </details>
      )}
      <Form
        label={selected ? 'Assign ' + selected.name : 'Accept suggestion'}
        submit={() => run('assign', { id: v.id, staff: person.id })}
      >
        {alternatives.length > 0 && (
          <select
            aria-label={'Choose another salesman for ' + v.name}
            value={selected?.id || ''}
            onChange={(e) => choose(e.target.value)}
          >
            <option value="">
              {selected ? 'Use suggestion · ' + pick.name : 'Choose another salesman'}
            </option>
            {alternatives.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · Grade {p.grade} · {p.years} yrs
              </option>
            ))}
          </select>
        )}
      </Form>
    </div>
  )
}
function Floor({ data, open, run, refresh }) {
  const manager = data.u.role === 'admin',
    rows = data.visits
  const serving = rows.filter((v) => v.status === 'Serving'),
    waiting = rows.filter((v) => v.status === 'Waiting').reverse()
  const released = rows.filter((v) => v.status === 'Released')
  const team = data.team || [],
    free = team.filter((p) => !p.busySince)
  const [tab, select] = useState(0)
  const groups = [
    ['All', manager ? [...waiting, ...serving, ...released] : [...serving, ...released, ...waiting]],
    ['Waiting', waiting],
    ['In service', serving],
    ['Feedback due', released],
  ]
  const current = groups[tab][1].length ? tab : 0
  return (
    <section className="desk">
      <div className="deskHero">
        <div>
          <small>{[data.u.branch, data.u.unit].filter(Boolean).join(' · ')}</small>
          <h1>{manager ? 'Live floor' : 'Unit desk'}</h1>
        </div>
        <Button style="gold" click={() => open('intake')}>
          + Customer intake
        </Button>
      </div>
      {manager && (
        <details className="roster">
          <summary>
            Sales team{' '}
            <span>
              {free.length} free · {team.length - free.length} busy
            </span>
          </summary>
          <Team data={data} open={open} run={run} />
        </details>
      )}
      <div className="row deskLine">
        <h2>Customers</h2>
        <button type="button" aria-label="Refresh" title="Refresh" onClick={refresh}>
          <span className="material-symbols-outlined">refresh</span>
        </button>
      </div>
      {groups[0][1].length > 0 ? (
        <>
          <div className="filters">
            {groups.map(([label, list], i) => (
              <button
                key={label}
                aria-pressed={current === i}
                disabled={!list.length}
                onClick={() => select(i)}
              >
                {label} <b>{list.length}</b>
              </button>
            ))}
          </div>
          <VisitList
            key={current}
            label="Customers"
            visits={groups[current][1]}
            {...{ manager, open, team, run }}
          />
        </>
      ) : (
        <div className="deskEmpty">
          <span className="material-symbols-outlined">storefront</span>
          <h3>No open visits</h3>
          <p>Use Customer intake when someone arrives.</p>
        </div>
      )}
    </section>
  )
}
function VisitList({ label, visits, manager, open, team, run, history = false }) {
  const page = useVisitPage(visits, label.toLowerCase())
  return (
    <>
      {history && (
        <h2>
          {label} · {visits.length}
        </h2>
      )}
      {page.controls}
      <div className="grid">
        {!visits.length && <p>No visits here yet.</p>}
        {page.rows.map((v) => (
          <article key={v.id}>
            <div className="row">
              <div>
                <span className="roleCaption">Customer</span>
                <h3>{v.name}</h3>
              </div>
              <span className="tag">
                {!history && (
                  <>
                    {v.status === 'Waiting'
                      ? 'Waiting'
                      : v.status === 'Serving'
                        ? 'In service'
                        : 'Feedback due'}
                    {manager ? ' · ' : ''}
                  </>
                )}
                {(manager || history) && (v.unit || 'Legacy')}
              </span>
            </div>
            <p>
              {v.category} · {v.budget == null ? 'Budget not specified' : money(v.budget)}
            </p>
            <p>
              {v.agent ? (
                <>
                  <span className="roleCaption">
                    {v.released || history ? 'Served by salesman' : 'Assigned salesman'}
                  </span>
                  <strong>{v.agent}</strong>
                </>
              ) : v.status === 'Waiting' ? (
                'Waiting for salesman'
              ) : (
                'No salesman assigned'
              )}
              {!history && !(manager && v.status === 'Serving') && (
                <Duration since={v.released || v.assigned || v.created} />
              )}
            </p>
            {manager && v.status === 'Serving' && (
              <div className="statusBlock occupied">
                <Duration label="Busy" since={v.assigned || v.created} />
              </div>
            )}
            {manager && <ServiceRange visit={v} />}
            {v.agentInfo && (
              <small>
                {team?.find((p) => p.id === v.staff)?.years ?? v.agentInfo.years} yrs ·{' '}
                {v.agentInfo.expertise || 'General'}
                {v.agentInfo.phone ? ' · ' + v.agentInfo.phone : ''}
              </small>
            )}
            <VisitInfo v={v} />
            {manager && history && <small>Intake by {v.enteredBy || '—'}</small>}
            {!history && manager && v.status === 'Waiting' && <Assignment v={v} team={team} run={run} />}
            {!history && (
              <div className="actions">
                {manager && <Button click={() => open('requirement', v)}>Edit requirement</Button>}
                {v.status === 'Serving' && <Button click={() => open('release', v)}>Mark free</Button>}
                <Button
                  style={manager && v.status === 'Waiting' ? '' : 'primary'}
                  click={() => open('finish', v)}
                >
                  Give feedback
                </Button>
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  )
}

export { Requirements, Feedback, categories, Team, Floor }
