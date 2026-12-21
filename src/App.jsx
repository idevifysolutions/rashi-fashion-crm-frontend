import { useNavigate, useLocation } from 'react-router-dom'
import './styles/ledger.css'
import React, { useRef, useState, useEffect } from 'react'
import { Button, Title } from './components/Controls.jsx'
import { request } from './services/api.js'
import { Shell, Overview, Reports, TeamModal } from './pages/Superadmin.jsx'
import { DailySheet } from './components/DailySheet.jsx'
import { Portal } from './pages/Portal.jsx'
import { showrooms, showroom, BranchNotes, Daily } from './pages/Reporting.jsx'
import { Requirements, Feedback, Team, Floor } from './pages/Floor.jsx'
import { Directory, Popup } from './components/Accounts.jsx'
const menus = {
  superadmin: { overview: 'Branches', reports: 'Report history', mmg: 'Manage Admins' },
  admin: {
    floor: 'Live floor',
    daily: 'Daily report',
    directory: 'Sales staff',
    cashiers: 'Endusers',
    requirements: 'Requirements',
    feedback: 'Feedback',
  },
  enduser: { floor: 'Unit desk', requirements: 'Requirements' },
}
export default function App() {
  const [data, setData] = useState(null),
    [box, setBox] = useState(null),
    [error, fail] = useState(''),
    [initial, filter] = useState(['', ''])
  const [reportKey, setReportKey] = useState(0)
  const cursors = useRef([]),
    lookup = useRef('')
  const revision = useRef(0),
    last = useRef(''),
    busy = useRef(false)
  const user = data?.u,
    role = user?.role
  const location = useLocation()
  const navigate = useNavigate()
  const route = location.pathname.slice(1)
  const home = role === 'superadmin' ? 'overview' : 'floor'
  const page =
    (route !== 'mmg' && Object.hasOwn(menus[role] || {}, route)) ||
    (role === 'superadmin' && route === 'profile')
      ? route
      : home
  const setPage = (p) => navigate('/' + p)
  const open = (type, item = {}) => setBox({ type, item }),
    close = () => setBox(null)
  function go(p) {
    if (p === 'mmg') return open('mmg')
    if (p === 'reports') setReportKey((k) => k + 1)
    filter(['', ''])
    setPage(p)
    window.scrollTo(0, 0)
  }
  async function sync(force = false, revisionHint, initialState) {
    const n = ++revision.current
    const next =
      initialState ||
      (await request('state', {
        revision: revisionHint,
        after: cursors.current.at(-1),
        lookup: lookup.current,
      }))
    if (next.unchanged) {
      fail('')
      return
    }
    if (n !== revision.current) return
    const key = next.u?.id || ''
    if (force || key !== last.current) {
      cursors.current = []
      lookup.current = ''
      close()
      navigate('/', { replace: true })
      filter(['', ''])
      last.current = key
    }
    // Older API instances can still return the retired branch during rollout.
    if (next.u?.role === 'superadmin' && next.branches.Online) {
      const { Online, ...active } = next.branches
      next.branches = active
      next.reports = next.reports.filter((r) => r.branch !== 'Online')
      next.people = next.people.filter((r) => r.branch !== 'Online')
    }
    setData(next)
    fail('')
  }
  const refresh = () => sync().catch((e) => fail(e.message))
  useEffect(() => {
    refresh()
  }, [])
  useEffect(() => {
    if (box || (!user && !error)) return
    let timer,
      stopped = false,
      delay = 5000
    const poll = async () => {
      if (!document.hidden && !busy.current) {
        try {
          await sync(false, data?.revision)
          delay = 5000
        } catch (e) {
          fail(e.message)
          delay = Math.min(delay * 2, 30000)
        }
      }
      if (!stopped) timer = setTimeout(poll, delay + Math.random() * 450)
    }
    timer = setTimeout(poll, 4700 + Math.random() * 600)
    return () => {
      stopped = true
      clearTimeout(timer)
    }
  }, [user?.id, box, data?.revision, error])
  async function run(a, v) {
    const r = await request(a, v)
    if (a === 'issueKey') return open('issued', r)
    if (a === 'verifyKey') return open('reset', v)
    try {
      await sync(false, undefined, a === 'login' && r.u ? r : undefined)
    } catch {
      fail('Saved. Waiting for the connection to refresh your dashboard.')
    }
    if (a === 'reset' && !r.password) return open('updated')
    if (r.password) open('credentials', r)
    else if (['edit', 'remove'].includes(a) && role === 'superadmin') open('mmg')
    else setBox((active) => (active === box ? null : active))
  }
  const exit = async () => {
    try {
      await request('logout')
      await sync(true)
    } catch (e) {
      fail(e.message)
    }
  }
  function browse(action, value) {
    if (action === 'next') cursors.current.push(value)
    else if (action === 'prev') cursors.current.pop()
    else cursors.current = []
    lookup.current = action === 'find' ? value : ''
    refresh()
  }
  const props = { data, run, open, go, refresh, browse }
  return (
    <>
      {user && <Shell user={user} go={go} open={open} exit={exit} />}
      {role === 'superadmin' && (
        <nav className="superTabs" aria-label="Superadmin navigation">
          {[
            ['overview', 'dashboard', 'Dashboard'],
            ['reports', 'history', 'Report History'],
            ['mmg', 'group', 'Manage Admins'],
            ['profile', 'account_circle', 'Profile'],
          ].map(([key, icon, label]) => (
            <button
              key={key}
              type="button"
              id={key === 'mmg' ? 'openMmgBtn' : undefined}
              aria-current={(box?.type === 'mmg' ? 'mmg' : page) === key ? 'page' : undefined}
              onClick={() => go(key)}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {icon}
              </span>
              {label}
            </button>
          ))}
        </nav>
      )}
      {error && (
        <div
          className="relative z-20 mx-auto mt-6 max-w-xl p-4 rounded-lg bg-warning-container text-primary"
          role="alert"
        >
          {error} <Button click={refresh}>Retry</Button>
        </div>
      )}
      {!data ? (
        error ? null : (
          <main className="text-center p-6">Connecting…</main>
        )
      ) : !user ? (
        <Portal {...props} />
      ) : (
        <>
          {role !== 'superadmin' && (
            <div className="workspace relative staffUI">
              <main>
                <nav>
                  {Object.entries(menus[role]).map(([p, name]) => (
                    <Button key={p} style={page === p ? 'active' : ''} click={() => go(p)}>
                      {name}
                    </Button>
                  ))}
                </nav>
                {role === 'admin' && page === 'directory' && <Team manage {...props} />}
                {role === 'admin' && page === 'cashiers' && <Directory {...props} />}
                {role === 'admin' && page === 'daily' && <Daily {...props} />}
                {role !== 'superadmin' && page === 'floor' && <Floor {...props} />}
                {role !== 'superadmin' && page === 'requirements' && (
                  <>
                    <Title name="Customer requirements" sub={user.unit || user.branch}>
                      <Button style="primary" click={() => open('intake')}>
                        + Customer intake
                      </Button>
                    </Title>
                    <Requirements data={data} />
                  </>
                )}
                {role === 'admin' && page === 'feedback' && <Feedback rows={data.visits} open={open} />}
              </main>
            </div>
          )}{' '}
          {role === 'superadmin' && page === 'overview' && (
            <>
              <Overview
                sheet={() => document.querySelector('.gpLedger').scrollIntoView()}
                open={open}
                gp={() => document.querySelector('.gpLedger').scrollIntoView()}
                data={data}
                show={(b, u) => {
                  go('reports')
                  filter([b, u])
                }}
              />
              <DailySheet
                data={data}
                showroom={showroom}
                showrooms={showrooms}
                back={() => window.scrollTo(0, 0)}
                direct
              />
              <BranchNotes data={data} />
            </>
          )}
          {role === 'superadmin' && page === 'profile' && (
            <section className="superProfile">
              <h1>Superadmin profile</h1>
              <p>
                {user.name} · {user.login}
              </p>
              <div>
                <span>
                  Registered mobile<strong>{user.phone || 'Not configured'}</strong>
                </span>
                <Button click={() => open('changePhone')}>Change mobile</Button>
              </div>
              <div>
                <span>
                  Password<strong>•••••••••</strong>
                </span>
                <Button click={() => open('password')}>Change password</Button>
              </div>
            </section>
          )}
          {role === 'superadmin' && page === 'reports' && (
            <Reports open={open} key={reportKey} data={data} initial={initial} go={go} />
          )}
        </>
      )}
      {box?.type === 'mmg' ? (
        <TeamModal {...props} close={close}>
          <Directory owner {...props} />
        </TeamModal>
      ) : (
        box && (
          <div className={user && role !== 'superadmin' ? 'workspace staffUI' : 'workspace'}>
            <Popup key={box.type} {...props} box={box} close={close} />
          </div>
        )
      )}
    </>
  )
}
