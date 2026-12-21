import React, { useState } from 'react'
const initials = (x) =>
  x
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
function ExtraUnits({ branch, units, show, open, data }) {
  return (
    <>
      {units.map((unit) => (
        <button
          className="text-body-sm text-primary hover:underline"
          key={unit}
          aria-label={unit}
          onClick={(e) => {
            e.stopPropagation()
            show(branch, unit)
          }}
        >
          <UnitPhoto data={data} branch={branch} unit={unit} />
          {unit}
        </button>
      ))}
      <button
        className="text-body-sm text-secondary font-semibold"
        aria-label={'Add unit to ' + branch}
        onClick={(e) => {
          e.stopPropagation()
          open('unit', { branch })
        }}
      >
        + Unit
      </button>
    </>
  )
}
const format = (day) =>
  new Date(day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
import { roles } from '../roles'
const money = (n) => '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })
const pct = (n, d) => (d ? ((100 * n) / d).toFixed(1) + '%' : '—')
const sum = (rows, k) => rows.reduce((s, r) => s + r[k], 0)
export function Shell({ user, go, open, exit }) {
  const [menu, toggle] = useState(false)
  React.useEffect(() => {
    if (!menu) return
    function dismiss(e) {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('#profileDropdown,#profileMenuBtn'))
        toggle(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', dismiss)
    }
  }, [menu])
  return (
    <>
      {' '}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <g id="rangoli-mandala">
            <circle
              cx="200"
              cy="200"
              r="192"
              fill="none"
              stroke="#541638"
              strokeWidth="1.4"
              strokeDasharray="3 6"
            ></circle>
            <circle cx="200" cy="200" r="176" fill="none" stroke="#D4AF37" strokeWidth="1.7"></circle>
            <circle
              cx="200"
              cy="200"
              r="144"
              fill="none"
              stroke="#541638"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            ></circle>
            <circle cx="200" cy="200" r="108" fill="none" stroke="#D4AF37" strokeWidth="1.5"></circle>
            <circle cx="200" cy="200" r="70" fill="none" stroke="#541638" strokeWidth="1.2"></circle>
            <circle cx="200" cy="200" r="34" fill="none" stroke="#D4AF37" strokeWidth="1.6"></circle>
            <circle cx="200" cy="200" r="10" fill="none" stroke="#541638" strokeWidth="1.4"></circle>

            <g stroke="#D4AF37" strokeWidth="1.35" fill="none">
              <path d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(30 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(60 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(90 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(120 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(150 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(180 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(210 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(240 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(270 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(300 200 200)"
              ></path>
              <path
                d="M200 12 C216 44, 216 74, 200 94 C184 74, 184 44, 200 12 Z"
                transform="rotate(330 200 200)"
              ></path>
            </g>

            <g stroke="#541638" strokeWidth="1.15" fill="none">
              <path d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"></path>
              <path
                d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"
                transform="rotate(45 200 200)"
              ></path>
              <path
                d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"
                transform="rotate(90 200 200)"
              ></path>
              <path
                d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"
                transform="rotate(135 200 200)"
              ></path>
              <path
                d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"
                transform="rotate(180 200 200)"
              ></path>
              <path
                d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"
                transform="rotate(225 200 200)"
              ></path>
              <path
                d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"
                transform="rotate(270 200 200)"
              ></path>
              <path
                d="M200 56 C222 72, 218 98, 200 112 C182 98, 178 72, 200 56 Z"
                transform="rotate(315 200 200)"
              ></path>
            </g>

            <g stroke="#D4AF37" strokeWidth="1.2" fill="none">
              <path d="M200 132 Q212 162 200 190 Q188 162 200 132 Z"></path>
              <path d="M200 132 Q212 162 200 190 Q188 162 200 132 Z" transform="rotate(60 200 200)"></path>
              <path d="M200 132 Q212 162 200 190 Q188 162 200 132 Z" transform="rotate(120 200 200)"></path>
              <path d="M200 132 Q212 162 200 190 Q188 162 200 132 Z" transform="rotate(180 200 200)"></path>
              <path d="M200 132 Q212 162 200 190 Q188 162 200 132 Z" transform="rotate(240 200 200)"></path>
              <path d="M200 132 Q212 162 200 190 Q188 162 200 132 Z" transform="rotate(300 200 200)"></path>
            </g>
          </g>
          <g id="corner-rangoli">
            <path
              d="M0 0 L76 0 C44 8, 20 30, 12 62 L0 76 Z"
              fill="none"
              stroke="#E2B857"
              strokeWidth="1.4"
            ></path>
            <path
              d="M0 0 L54 0 C32 8, 16 24, 10 46 L0 54 Z"
              fill="none"
              stroke="#541638"
              strokeWidth="1"
            ></path>
            <circle cx="20" cy="20" r="11" fill="none" stroke="#541638" strokeWidth="1.1"></circle>
            <path
              d="M20 4 C26 12, 26 28, 20 36 C14 28, 14 12, 20 4 Z"
              fill="none"
              stroke="#E2B857"
              strokeWidth="1.1"
            ></path>
            <path
              d="M4 20 C12 14, 28 14, 36 20 C28 26, 12 26, 4 20 Z"
              fill="none"
              stroke="#E2B857"
              strokeWidth="1.1"
            ></path>
          </g>
          <g id="lotus-flourish">
            <path
              d="M24 2 C29 10, 29 18, 24 24 C19 18, 19 10, 24 2 Z"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.5"
            ></path>
            <path
              d="M24 24 C16 20, 10 14, 6 6 C14 8, 20 14, 24 24 Z"
              fill="none"
              stroke="#541638"
              strokeWidth="1.3"
            ></path>
            <path
              d="M24 24 C32 20, 38 14, 42 6 C34 8, 28 14, 24 24 Z"
              fill="none"
              stroke="#541638"
              strokeWidth="1.3"
            ></path>
            <circle cx="24" cy="24" r="2.5" fill="#D4AF37"></circle>
          </g>
        </defs>
      </svg>
      <div
        className="pointer-events-none fixed -top-24 -right-24 w-[460px] h-[460px] opacity-20 z-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <use href="#rangoli-mandala"></use>
        </svg>
      </div>
      <div
        className="pointer-events-none fixed -top-20 -left-24 w-80 h-80 opacity-15 z-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <use href="#rangoli-mandala"></use>
        </svg>
      </div>
      <div
        className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] opacity-15 z-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <use href="#rangoli-mandala"></use>
        </svg>
      </div>
      <div
        className="pointer-events-none fixed -bottom-28 -left-28 w-[460px] h-[460px] opacity-20 z-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <use href="#rangoli-mandala"></use>
        </svg>
      </div>
      <div
        className="pointer-events-none fixed -bottom-20 -right-20 w-72 h-72 opacity-20 z-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <use href="#rangoli-mandala"></use>
        </svg>
      </div>{' '}
      <header className="relative z-30 bg-primary text-on-primary shadow-md">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {' '}
          <div
            className="pointer-events-none absolute -top-16 left-1/3 w-48 h-48 opacity-15"
            aria-hidden="true"
          >
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <use href="#rangoli-mandala"></use>
            </svg>
          </div>
          <div
            className="pointer-events-none absolute -bottom-16 right-1/4 w-40 h-40 opacity-15"
            aria-hidden="true"
          >
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <use href="#rangoli-mandala"></use>
            </svg>
          </div>
        </div>
        <div className="relative w-full px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              id="brandHomeBtn"
              onClick={() => go(user?.role === 'superadmin' ? 'overview' : 'floor')}
              className="flex items-center gap-3 text-left"
            >
              <div className="w-10 h-10 rounded-md bg-accent text-on-accent flex items-center justify-center font-headline font-bold text-title-lg shadow-sm border border-surface/30">
                RF
              </div>
              <span
                data-design-text-token="headline-md"
                className="font-headline text-headline-md text-on-primary tracking-tight"
              >
                Rashi Fashion Group
              </span>
            </button>
            <span className="hidden sm:inline-block h-6 w-px bg-accent/50" aria-hidden="true"></span>
            <span
              data-design-text-token="label-md"
              className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-secondary/70 border border-accent/40 font-label text-label-md text-accent"
            >
              {roles[user?.role] || 'CRM'}
            </span>
          </div>

          <div hidden={!user} className="flex items-center gap-3">
            {user.role === 'admin' && <strong className="branchBadge">{user.branch} Branch</strong>}
            <div className="relative">
              <button
                id="profileMenuBtn"
                onClick={() => toggle(!menu)}
                type="button"
                aria-expanded={menu}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-secondary/80 border border-accent/40 hover:border-accent transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-accent text-on-accent flex items-center justify-center font-label text-label-md font-bold">
                  {(user?.name || 'SA').slice(0, 2).toUpperCase()}
                </div>
                <span
                  data-design-text-token="label-md"
                  className="hidden md:inline font-label text-label-md text-on-primary"
                >
                  {user?.name}
                </span>
                <span className="material-symbols-outlined text-[18px] text-accent">expand_more</span>
              </button>
              <div
                id="profileDropdown"
                hidden={!menu}
                className="absolute right-0 mt-2 w-48 rounded-md bg-surface-card border border-outline shadow-lg py-1.5 z-50"
              >
                {user.role !== 'superadmin' && (
                  <button
                    className="block px-4 py-2 text-primary text-body-sm"
                    onClick={() => {
                      toggle(false)
                      open('password')
                    }}
                  >
                    Password
                  </button>
                )}
                <button
                  aria-label="Logout"
                  onClick={() => {
                    toggle(false)
                    exit()
                  }}
                  type="button"
                  id="logoutBtn"
                  className="w-full flex items-center gap-2 px-4 py-2 text-body-sm text-error hover:bg-error-container/40 transition-colors text-left"
                >
                  <span className="material-symbols-outlined text-[18px]">logout</span>
                  <span className="font-label text-label-md">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="w-full h-2.5 bg-primary border-t border-accent/60 zari-trim"
          aria-hidden="true"
        ></div>
      </header>
    </>
  )
}
export function Overview({ data, show, gp, sheet, open }) {
  const rows = data.reports.filter((r) => r.day === data.today),
    all = sum(rows, 'sales')
  const totals = Object.fromEntries(
    Object.keys(data.branches).map((b) => {
      const list = rows.filter((r) => r.branch === b),
        sales = sum(list, 'sales')
      return [
        b,
        {
          sales,
          profit: pct(sum(list, 'gp'), sales),
          share: list.length ? pct(sales, all) : 'Awaiting report',
          width: all ? pct(sales, all) : '0%',
        },
      ]
    }),
  )
  const best = all && Object.keys(totals).sort((a, b) => totals[b].sales - totals[a].sales)[0]
  return (
    <main
      id="view-overview"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-9 flex flex-col gap-7"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-secondary font-label text-label-sm uppercase tracking-widest mb-1.5">
            <span aria-hidden="true">✦</span>
            <span>Heritage Textile &amp; Bridal Couture Network</span>
            <span aria-hidden="true">✦</span>
          </div>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
            Branch Overview
          </h1>
          <p className="font-body text-body-md text-on-surface-muted mt-1 text-pretty">
            Select a showroom branch to explore sales, daily unit reports, and team access.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg"
            onClick={sheet}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              table_chart
            </span>
            Daily sheet
          </button>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-card border border-accent/50 shadow-sm self-start sm:self-auto">
            <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
              calendar_today
            </span>
            <button
              aria-label="Open daily sheet"
              title="GP &amp; Sales"
              onClick={gp}
              className="font-label text-label-lg text-primary tabular-nums hover:underline"
            >
              {format(data.today)}
            </button>
          </div>
        </div>
      </div>

      <section
        aria-label="Group Summary"
        className="relative overflow-hidden rounded-lg bg-gradient-to-r from-primary via-secondary to-primary text-on-primary border border-accent/70 ring-1 ring-inset ring-accent/35 shadow-lg p-6"
      >
        <div
          className="pointer-events-none absolute -top-20 -right-12 w-64 h-64 opacity-20"
          aria-hidden="true"
        >
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <use href="#rangoli-mandala"></use>
          </svg>
        </div>
        <div
          className="pointer-events-none absolute -bottom-24 left-1/4 w-56 h-56 opacity-15"
          aria-hidden="true"
        >
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <use href="#rangoli-mandala"></use>
          </svg>
        </div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-accent/30 pb-4 md:pb-0 md:pr-6">
            <span className="font-label text-label-sm uppercase tracking-wider text-accent block mb-1">
              Group Total Today
            </span>
            <p className="font-metric text-metric-lg text-on-primary tabular-nums">{money(all)}</p>
          </div>
          <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-accent/30 pb-4 md:pb-0 md:pr-6">
            <span className="font-label text-label-sm uppercase tracking-wider text-accent block mb-1">
              Blended Gross Profit
            </span>
            <p className="font-metric text-metric-lg text-on-primary tabular-nums">
              {pct(sum(rows, 'gp'), all)}
            </p>
          </div>
          <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-accent/30 pb-4 md:pb-0 md:pr-6">
            <span className="font-label text-label-sm uppercase tracking-wider text-accent block mb-1">
              Active Network
            </span>
            <p className="font-title text-title-lg text-on-primary">
              {Object.keys(data.branches).length} Branches · {Object.values(data.branches).flat().length}{' '}
              Units
            </p>
          </div>
          <div className="md:col-span-1 flex flex-col gap-1.5">
            <span className="font-label text-label-sm uppercase tracking-wider text-accent">
              Interactive Flow
            </span>
            <div className="flex flex-wrap items-center gap-1.5 text-label-sm text-on-primary/90">
              <span className="px-2 py-0.5 rounded-full bg-accent text-on-accent font-bold">
                1. Branches
              </span>
              <span>→</span>
              <span className="px-2 py-0.5 rounded-full bg-on-primary/15 border border-accent/30">
                2. Overall
              </span>
              <span>→</span>
              <span className="px-2 py-0.5 rounded-full bg-on-primary/15 border border-accent/30">
                3. Unit
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center gap-4 px-2">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/60 to-accent"></div>
        <div className="flex items-center gap-2 text-secondary font-label text-label-sm uppercase tracking-widest">
          <svg viewBox="0 0 48 28" className="w-8 h-5">
            <use href="#lotus-flourish"></use>
          </svg>
          <span>Showroom Houses</span>
          <button
            onClick={() => open('branch')}
            className="ml-3 text-body-sm text-primary rounded-full border border-accent bg-surface-card px-3 py-1"
          >
            + Add branch
          </button>
          <svg viewBox="0 0 48 28" className="w-8 h-5">
            <use href="#lotus-flourish"></use>
          </svg>
        </div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-accent/60 to-accent"></div>
      </div>

      <section
        aria-label="Showroom Branches"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
      >
        <div
          role="button"
          tabIndex={0}
          aria-label="View Nagpur reports"
          onClick={() => show('Nagpur', '')}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && ['Enter', ' '].includes(e.key)) {
              e.preventDefault()
              show('Nagpur', '')
            }
          }}
          data-branch="nagpur"
          className="branch-card cursor-pointer text-left group relative overflow-hidden flex flex-col justify-between bg-surface-card border border-accent/50 ring-1 ring-inset ring-accent/25 rounded-lg p-7 shadow-md hover:border-secondary hover:-translate-y-0.5 hover:shadow-xl transition-all duration-state-change"
        >
          <div
            className="pointer-events-none absolute top-0 right-0 w-24 h-24 opacity-30"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full transform scale-x-[-1]">
              <use href="#corner-rangoli"></use>
            </svg>
          </div>
          <div
            className="pointer-events-none absolute bottom-0 left-0 w-20 h-20 opacity-20"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full transform scale-y-[-1]">
              <use href="#corner-rangoli"></use>
            </svg>
          </div>
          <header className="w-full flex items-start justify-between gap-4 pb-5 border-b border-outline">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary text-on-primary border-2 border-accent/70 flex items-center justify-center font-headline font-bold text-title-lg shrink-0 shadow-sm">
                NG
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-headline text-headline-md text-primary">Nagpur Branch</h2>
                  <span className="px-2 py-0.5 rounded-full bg-accent/20 border border-accent/60 text-primary font-label text-label-sm">
                    {best === 'Nagpur' ? '✦ Top Showroom' : 'Flagship'}
                  </span>
                </div>
                <p className="font-body text-body-sm text-secondary mt-0.5">
                  Flagship Bridal &amp; Silk House
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <button
                    type="button"
                    aria-label="Rashi Fashion"
                    className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-muted hover:underline"
                    onClick={(e) => {
                      e.stopPropagation()
                      show('Nagpur', 'Rashi Fashion')
                    }}
                  >
                    <UnitPhoto
                      data={data}
                      branch="Nagpur"
                      unit="Rashi Fashion"
                      fallback={
                        <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-label-sm font-bold inline-flex items-center justify-center">
                          RF
                        </span>
                      }
                    />
                    Rashi Fashion
                  </button>
                  <button
                    type="button"
                    aria-label="R Studio"
                    className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-muted hover:underline"
                    onClick={(e) => {
                      e.stopPropagation()
                      show('Nagpur', 'R Studio')
                    }}
                  >
                    <UnitPhoto
                      data={data}
                      branch="Nagpur"
                      unit="R Studio"
                      fallback={
                        <span className="w-5 h-5 rounded-full bg-accent text-on-accent text-label-sm font-bold inline-flex items-center justify-center">
                          RS
                        </span>
                      }
                    />
                    R Studio
                  </button>
                  <button
                    type="button"
                    aria-label="Gurudev"
                    className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-muted hover:underline"
                    onClick={(e) => {
                      e.stopPropagation()
                      show('Nagpur', 'Gurudev')
                    }}
                  >
                    <UnitPhoto
                      data={data}
                      branch="Nagpur"
                      unit="Gurudev"
                      fallback={
                        <span className="w-5 h-5 rounded-full bg-error text-on-error text-label-sm font-bold inline-flex items-center justify-center">
                          G
                        </span>
                      }
                    />
                    Gurudev
                  </button>
                  <ExtraUnits
                    data={data}
                    branch="Nagpur"
                    units={(data.branches?.Nagpur ?? []).slice(3)}
                    show={show}
                    open={open}
                  />
                </div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-ivory-tint border border-outline group-hover:bg-primary group-hover:text-on-primary group-hover:border-accent font-label text-label-md text-secondary inline-flex items-center gap-1 shrink-0 transition-colors">
              View Reports <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </span>
          </header>
          <div className="w-full pt-5 flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4 items-end">
              <div>
                <span className="text-body-sm text-on-surface-muted block mb-1">Today&#39;s Sales</span>
                <span className="font-metric text-metric-lg text-primary tabular-nums">
                  {money(totals.Nagpur.sales)}
                </span>
              </div>
              <div>
                <span className="text-body-sm text-on-surface-muted block mb-1">Gross Profit</span>
                <span className="font-metric text-metric-md text-secondary tabular-nums">
                  {totals.Nagpur.profit}
                </span>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-body-sm mb-1.5">
                <span className="text-on-surface-muted">Share of total sales</span>
                <span className="font-label text-label-md text-primary tabular-nums">
                  {totals.Nagpur.share}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-ivory-tint overflow-hidden border border-outline/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                  style={{ width: totals.Nagpur.width }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          aria-label="View Seoni reports"
          onClick={() => show('Seoni', '')}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && ['Enter', ' '].includes(e.key)) {
              e.preventDefault()
              show('Seoni', '')
            }
          }}
          data-branch="seoni"
          className="branch-card cursor-pointer text-left group relative overflow-hidden flex flex-col justify-between bg-surface-card border border-accent/50 ring-1 ring-inset ring-accent/25 rounded-lg p-7 shadow-md hover:border-secondary hover:-translate-y-0.5 hover:shadow-xl transition-all duration-state-change"
        >
          <div
            className="pointer-events-none absolute top-0 right-0 w-24 h-24 opacity-30"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full transform scale-x-[-1]">
              <use href="#corner-rangoli"></use>
            </svg>
          </div>
          <div
            className="pointer-events-none absolute bottom-0 left-0 w-20 h-20 opacity-20"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full transform scale-y-[-1]">
              <use href="#corner-rangoli"></use>
            </svg>
          </div>
          <header className="w-full flex items-start justify-between gap-4 pb-5 border-b border-outline">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary text-on-primary border-2 border-accent/70 flex items-center justify-center font-headline font-bold text-title-lg shrink-0 shadow-sm">
                SE
              </div>
              <div>
                <h2 className="font-headline text-headline-md text-primary">Seoni Branch</h2>
                <p className="font-body text-body-sm text-secondary mt-0.5">Regional Ethnic &amp; Studio</p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <button
                    type="button"
                    aria-label="Rashi Fashion"
                    className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-muted hover:underline"
                    onClick={(e) => {
                      e.stopPropagation()
                      show('Seoni', 'Rashi Fashion')
                    }}
                  >
                    <UnitPhoto
                      data={data}
                      branch="Seoni"
                      unit="Rashi Fashion"
                      fallback={
                        <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-label-sm font-bold inline-flex items-center justify-center">
                          RF
                        </span>
                      }
                    />
                    Rashi Fashion
                  </button>
                  <button
                    type="button"
                    aria-label="R Studio"
                    className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-muted hover:underline"
                    onClick={(e) => {
                      e.stopPropagation()
                      show('Seoni', 'R Studio')
                    }}
                  >
                    <UnitPhoto
                      data={data}
                      branch="Seoni"
                      unit="R Studio"
                      fallback={
                        <span className="w-5 h-5 rounded-full bg-accent text-on-accent text-label-sm font-bold inline-flex items-center justify-center">
                          RS
                        </span>
                      }
                    />
                    R Studio
                  </button>
                  <ExtraUnits
                    data={data}
                    branch="Seoni"
                    units={(data.branches?.Seoni ?? []).slice(2)}
                    show={show}
                    open={open}
                  />
                </div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-ivory-tint border border-outline group-hover:bg-primary group-hover:text-on-primary group-hover:border-accent font-label text-label-md text-secondary inline-flex items-center gap-1 shrink-0 transition-colors">
              View Reports <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </span>
          </header>
          <div className="w-full pt-5 flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4 items-end">
              <div>
                <span className="text-body-sm text-on-surface-muted block mb-1">Today&#39;s Sales</span>
                <span className="font-metric text-metric-lg text-primary tabular-nums">
                  {money(totals.Seoni.sales)}
                </span>
              </div>
              <div>
                <span className="text-body-sm text-on-surface-muted block mb-1">Gross Profit</span>
                <span className="font-metric text-metric-md text-secondary tabular-nums">
                  {totals.Seoni.profit}
                </span>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-body-sm mb-1.5">
                <span className="text-on-surface-muted">Share of total sales</span>
                <span className="font-label text-label-md text-primary tabular-nums">
                  {totals.Seoni.share}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-ivory-tint overflow-hidden border border-outline/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                  style={{ width: totals.Seoni.width }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          aria-label="View Chhindwara reports"
          onClick={() => show('Chhindwara', '')}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && ['Enter', ' '].includes(e.key)) {
              e.preventDefault()
              show('Chhindwara', '')
            }
          }}
          data-branch="chhindwara"
          className="branch-card cursor-pointer text-left group relative overflow-hidden flex flex-col justify-between bg-surface-card border border-accent/50 ring-1 ring-inset ring-accent/25 rounded-lg p-7 shadow-md hover:border-secondary hover:-translate-y-0.5 hover:shadow-xl transition-all duration-state-change"
        >
          <div
            className="pointer-events-none absolute top-0 right-0 w-24 h-24 opacity-30"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full transform scale-x-[-1]">
              <use href="#corner-rangoli"></use>
            </svg>
          </div>
          <div
            className="pointer-events-none absolute bottom-0 left-0 w-20 h-20 opacity-20"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full transform scale-y-[-1]">
              <use href="#corner-rangoli"></use>
            </svg>
          </div>
          <header className="w-full flex items-start justify-between gap-4 pb-5 border-b border-outline">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary text-on-primary border-2 border-accent/70 flex items-center justify-center font-headline font-bold text-title-lg shrink-0 shadow-sm">
                CH
              </div>
              <div>
                <h2 className="font-headline text-headline-md text-primary">Chhindwara Branch</h2>
                <p className="font-body text-body-sm text-secondary mt-0.5">
                  Heritage Weaves &amp; Menswear
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <button
                    type="button"
                    aria-label="Rashi Fashion"
                    className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-muted hover:underline"
                    onClick={(e) => {
                      e.stopPropagation()
                      show('Chhindwara', 'Rashi Fashion')
                    }}
                  >
                    <UnitPhoto
                      data={data}
                      branch="Chhindwara"
                      unit="Rashi Fashion"
                      fallback={
                        <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-label-sm font-bold inline-flex items-center justify-center">
                          RF
                        </span>
                      }
                    />
                    Rashi Fashion
                  </button>
                  <button
                    type="button"
                    aria-label="Gurudev"
                    className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-muted hover:underline"
                    onClick={(e) => {
                      e.stopPropagation()
                      show('Chhindwara', 'Gurudev')
                    }}
                  >
                    <UnitPhoto
                      data={data}
                      branch="Chhindwara"
                      unit="Gurudev"
                      fallback={
                        <span className="w-5 h-5 rounded-full bg-error text-on-error text-label-sm font-bold inline-flex items-center justify-center">
                          G
                        </span>
                      }
                    />
                    Gurudev
                  </button>
                  <ExtraUnits
                    data={data}
                    branch="Chhindwara"
                    units={(data.branches?.Chhindwara ?? []).slice(2)}
                    show={show}
                    open={open}
                  />
                </div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-ivory-tint border border-outline group-hover:bg-primary group-hover:text-on-primary group-hover:border-accent font-label text-label-md text-secondary inline-flex items-center gap-1 shrink-0 transition-colors">
              View Reports <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </span>
          </header>
          <div className="w-full pt-5 flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4 items-end">
              <div>
                <span className="text-body-sm text-on-surface-muted block mb-1">Today&#39;s Sales</span>
                <span className="font-metric text-metric-lg text-primary tabular-nums">
                  {money(totals.Chhindwara.sales)}
                </span>
              </div>
              <div>
                <span className="text-body-sm text-on-surface-muted block mb-1">Gross Profit</span>
                <span className="font-metric text-metric-md text-secondary tabular-nums">
                  {totals.Chhindwara.profit}
                </span>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-body-sm mb-1.5">
                <span className="text-on-surface-muted">Share of total sales</span>
                <span className="font-label text-label-md text-primary tabular-nums">
                  {totals.Chhindwara.share}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-ivory-tint overflow-hidden border border-outline/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                  style={{ width: totals.Chhindwara.width }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {Object.entries(data.branches)
          .filter(([name]) => !['Nagpur', 'Seoni', 'Chhindwara', 'Online'].includes(name))
          .map(([name, list]) => (
            <div
              role="button"
              tabIndex={0}
              key={name}
              aria-label={'View ' + name + ' reports'}
              onClick={() => show(name, '')}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && ['Enter', ' '].includes(e.key)) {
                  e.preventDefault()
                  show(name, '')
                }
              }}
              data-branch={name}
              className="branch-card cursor-pointer text-left group relative overflow-hidden flex flex-col justify-between bg-surface-card border border-accent/50 ring-1 ring-inset ring-accent/25 rounded-lg p-7 shadow-md hover:border-secondary hover:-translate-y-0.5 hover:shadow-xl transition-all duration-state-change"
            >
              <div
                className="pointer-events-none absolute top-0 right-0 w-24 h-24 opacity-30"
                aria-hidden="true"
              >
                <svg viewBox="0 0 80 80" className="w-full h-full transform scale-x-[-1]">
                  <use href="#corner-rangoli"></use>
                </svg>
              </div>
              <div
                className="pointer-events-none absolute bottom-0 left-0 w-20 h-20 opacity-20"
                aria-hidden="true"
              >
                <svg viewBox="0 0 80 80" className="w-full h-full transform scale-y-[-1]">
                  <use href="#corner-rangoli"></use>
                </svg>
              </div>
              <header className="w-full flex items-start justify-between gap-4 pb-5 border-b border-outline">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary text-on-primary border-2 border-accent/70 flex items-center justify-center font-headline font-bold text-title-lg shrink-0 shadow-sm">
                    {name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-headline text-headline-md text-primary">{name} Branch</h2>
                      <span className="px-2 py-0.5 rounded-full bg-accent/20 border border-accent/60 text-primary font-label text-label-sm">
                        {best === name ? '✦ Top Showroom' : 'Showroom'}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-secondary mt-0.5">{list.length} units</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <ExtraUnits data={data} branch={name} units={list} show={show} open={open} />
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-ivory-tint border border-outline group-hover:bg-primary group-hover:text-on-primary group-hover:border-accent font-label text-label-md text-secondary inline-flex items-center gap-1 shrink-0 transition-colors">
                  View Reports <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </span>
              </header>
              <div className="w-full pt-5 flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-4 items-end">
                  <div>
                    <span className="text-body-sm text-on-surface-muted block mb-1">Today&#39;s Sales</span>
                    <span className="font-metric text-metric-lg text-primary tabular-nums">
                      {money(totals[name].sales)}
                    </span>
                  </div>
                  <div>
                    <span className="text-body-sm text-on-surface-muted block mb-1">Gross Profit</span>
                    <span className="font-metric text-metric-md text-secondary tabular-nums">
                      {totals[name].profit}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-body-sm mb-1.5">
                    <span className="text-on-surface-muted">Share of total sales</span>
                    <span className="font-label text-label-md text-primary tabular-nums">
                      {totals[name].share}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-ivory-tint overflow-hidden border border-outline/80">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                      style={{ width: totals[name].width }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </section>
    </main>
  )
}
export function Reports({ data, initial, go, open }) {
  const [branch, setB] = useState(initial[0]),
    [unit, setU] = useState(initial[1]),
    [from, setF] = useState(branch ? data.today : ''),
    [to, setT] = useState(from)
  const [preset, setPreset] = useState('')
  const [query, search] = useState(''),
    [custom, setCustom] = useState(false)
  const rows = data.reports.filter(
    (r) =>
      [r.unit, r.branch, r.bank, r.author].join(' ').toLowerCase().includes(query.toLowerCase()) &&
      (!branch || r.branch === branch) &&
      (!unit || r.unit === unit) &&
      (!from || r.day >= from) &&
      (!to || r.day <= to),
  )
  const s = (k) => sum(rows, k),
    sales = s('sales'),
    gp = s('gp'),
    deposit = s('cash') + s('upi') + s('card')
  const units = branch ? data.branches[branch] : [...new Set(Object.values(data.branches).flat())]
  const headers = [
    'Date',
    'Branch',
    'Unit',
    'Sales',
    'Gross profit',
    'GP %',
    'Footfall',
    'Cash',
    'UPI',
    'Card',
    'Bank',
    'Total deposit',
    'Entry by',
  ]
  const values = rows.map((r) => [
    r.day,
    r.branch,
    r.unit,
    money(r.sales),
    money(r.gp),
    pct(r.gp, r.sales),
    r.foot + '%',
    money(r.cash),
    money(r.upi),
    money(r.card),
    r.bank || '—',
    money(r.cash + r.upi + r.card),
    r.author,
  ])
  function csv() {
    const text = [headers, ...values]
      .map((r) =>
        r
          .map(
            (v) =>
              '"' +
              String(v)
                .replace(/^[=+@-]/, "'$&")
                .replaceAll('"', '""') +
              '"',
          )
          .join(','),
      )
      .join('\r\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/csv' }))
    a.download = 'Rashi-sales.csv'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  const offset = (n) => new Date(Date.parse(data.today) - 86400000 * n).toISOString().slice(0, 10)
  const label = branch ? branch + ' Branch' : 'All branches'
  function range(d) {
    setPreset('')
    setF(d)
    setT(d)
    setCustom(false)
  }
  function pick(v) {
    setU(v)
    search('')
    window.scrollTo(0, 0)
  }
  function detail(r) {
    setB(r.branch)
    pick(r.unit)
  }
  const badges = { 'Rashi Fashion': 'RF', 'R Studio': 'RS', Sitara: 'S', Gurudev: 'G' }
  return (
    <main
      id="view-branch"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-8 flex flex-col gap-7"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {unit ? (
          <>
            {' '}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-label-md">
                <button
                  aria-label="Back to All Branches"
                  onClick={() => go('overview')}
                  type="button"
                  className="back-to-overview inline-flex items-center gap-1 text-secondary hover:text-primary font-label transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                  <span>All Branches</span>
                </button>
                <span className="text-on-surface-muted">/</span>
                <button
                  type="button"
                  id="backToBranchBtn"
                  onClick={() => pick('')}
                  className="text-secondary hover:text-primary font-label transition-colors"
                >
                  {label}
                </button>
                <span className="text-on-surface-muted">/</span>
                <span id="unitCrumb" className="text-primary font-label font-bold">
                  {unit}
                </span>
              </div>

              <div className="flex items-center gap-3.5 mt-1">
                <div
                  id="unitLogo"
                  className="w-12 h-12 rounded-full bg-primary text-on-primary border-2 border-accent flex items-center justify-center font-headline font-bold text-title-lg shadow-sm"
                >
                  {badges[unit]}
                </div>
                <div>
                  <h1
                    id="unitTitle"
                    className="font-headline text-display-lg-mobile md:text-display-lg text-primary"
                  >
                    {label} / {unit}
                  </h1>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Day-wise sales ledger, payment modes, and cash collection
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {' '}
            <div className="flex flex-col gap-2">
              <button
                aria-label="Back to All Branches"
                onClick={() => go('overview')}
                type="button"
                className="back-to-overview inline-flex items-center gap-1.5 text-secondary hover:text-primary font-label text-label-md self-start transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>Back to All Branches</span>
              </button>
              <div className="flex items-center gap-3">
                <div
                  id="branchBadge"
                  className="w-11 h-11 rounded-md bg-primary text-on-primary border border-accent/50 flex items-center justify-center font-headline font-bold text-title-lg shadow-sm"
                >
                  {{ Nagpur: 'NG', Seoni: 'SE', Chhindwara: 'CH', Online: 'SI' }[branch] || 'RF'}
                </div>
                <div>
                  <h1
                    id="branchTitle"
                    className="font-headline text-display-lg-mobile md:text-display-lg text-primary"
                  >
                    {label}
                  </h1>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Overall branch performance &amp; unit-wise sales summary
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
        <div className="flex flex-wrap items-center gap-2 bg-surface-card/90 backdrop-blur-sm border border-outline rounded-md p-1.5 shadow-sm self-start lg:self-end">
          {unit && (
            <select
              aria-label="Select date range"
              value={preset}
              className="border-0 text-label-md rounded-md"
              onChange={(e) => {
                setPreset(e.target.value)
                if (e.target.value) {
                  setF(offset(Number(e.target.value) - 1))
                  setT(data.today)
                  setCustom(true)
                } else range(data.today)
              }}
            >
              <option value="">Date range</option>
              {[7, 14, 30].map((n) => (
                <option key={n} value={n}>
                  Last {n} days
                </option>
              ))}
            </select>
          )}
          {[
            ['Today', data.today],
            ['Yesterday', offset(1)],
            ['All dates', ''],
          ].map(([name, d]) => (
            <button
              key={name}
              aria-label={name}
              onClick={() => range(d)}
              className={
                'px-3.5 py-1.5 rounded-sm font-label text-label-md ' +
                (!custom && from === d && to === d ? 'bg-primary text-on-primary' : 'text-on-surface-muted')
              }
            >
              {name}
              {d ? ' (' + format(d).slice(0, -5) + ')' : ''}
            </button>
          ))}
          <button
            onClick={() => {
              setPreset('')
              setCustom(true)
            }}
            type="button"
            data-date-filter="custom"
            className="date-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm text-on-surface-muted hover:text-primary hover:bg-surface-ivory-tint font-label text-label-md transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">date_range</span>
            <span>Custom Date Range</span>
          </button>
        </div>
      </div>
      {custom && (
        <div className="flex flex-wrap gap-2 text-body-sm">
          <label>
            From{' '}
            <input
              type="date"
              value={from}
              max={to || data.today}
              onChange={(e) => {
                setPreset('')
                setF(e.target.value)
              }}
            />
          </label>
          <label>
            To{' '}
            <input
              type="date"
              value={to}
              min={from}
              max={data.today}
              onChange={(e) => {
                setPreset('')
                setT(e.target.value)
              }}
            />
          </label>
        </div>
      )}
      {from && to && from > to && (
        <p role="alert" className="text-error">
          Start date must be on or before end date.
        </p>
      )}
      <nav aria-label="Branch Unit Navigation">
        <select
          className="mb-2 mr-3 rounded-full text-body-sm border-outline"
          aria-label="Filter by branch"
          value={branch}
          onChange={(e) => {
            setB(e.target.value)
            pick('')
            if (!e.target.value) range('')
          }}
        >
          <option value="">All branches</option>
          {Object.keys(data.branches).map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
        <div
          role="tablist"
          className="inline-flex flex-wrap items-center gap-2 p-2 rounded-full bg-surface-card/75 backdrop-blur-md border border-outline shadow-sm"
        >
          {true && (
            <button
              type="button"
              onClick={() => pick('')}
              aria-pressed={unit === ''}
              className="unit-pill inline-flex items-center gap-2 px-4 py-2 rounded-full font-label text-label-lg transition-all"
            >
              <span className="material-symbols-outlined text-[18px] text-accent">dashboard</span>
              <span>Overall</span>
            </button>
          )}
          {units.includes('Rashi Fashion') && (
            <button
              type="button"
              onClick={() => pick('Rashi Fashion')}
              aria-pressed={unit === 'Rashi Fashion'}
              className="unit-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-on-surface hover:bg-surface-ivory-tint font-label text-label-lg transition-all"
            >
              <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-label-sm font-bold inline-flex items-center justify-center">
                RF
              </span>
              <span>Rashi Fashion</span>
            </button>
          )}
          {units.includes('R Studio') && (
            <button
              type="button"
              onClick={() => pick('R Studio')}
              aria-pressed={unit === 'R Studio'}
              className="unit-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-on-surface hover:bg-surface-ivory-tint font-label text-label-lg transition-all"
            >
              <span className="w-5 h-5 rounded-full bg-accent text-on-accent text-label-sm font-bold inline-flex items-center justify-center">
                RS
              </span>
              <span>R Studio</span>
            </button>
          )}
          {units.includes('Sitara') && (
            <button
              type="button"
              onClick={() => pick('Sitara')}
              aria-pressed={unit === 'Sitara'}
              className="unit-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-on-surface hover:bg-surface-ivory-tint font-label text-label-lg transition-all"
            >
              <span className="w-5 h-5 rounded-full bg-secondary text-on-secondary text-label-sm font-bold inline-flex items-center justify-center">
                S
              </span>
              <span>Sitara</span>
            </button>
          )}
          {units.includes('Gurudev') && (
            <button
              type="button"
              onClick={() => pick('Gurudev')}
              aria-pressed={unit === 'Gurudev'}
              className="unit-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-on-surface hover:bg-surface-ivory-tint font-label text-label-lg transition-all"
            >
              <span className="w-5 h-5 rounded-full bg-error text-on-error text-label-sm font-bold inline-flex items-center justify-center">
                G
              </span>
              <span>Gurudev</span>
            </button>
          )}
          {units
            .filter((x) => !['Rashi Fashion', 'R Studio', 'Sitara', 'Gurudev'].includes(x))
            .map((x) => (
              <button
                key={x}
                onClick={() => pick(x)}
                aria-pressed={unit === x}
                className="unit-pill rounded-full font-label px-4 py-2"
              >
                {x}
              </button>
            ))}
        </div>
      </nav>
      {branch && (
        <div className="text-body-sm text-on-surface-muted">
          {'Pending today · ' +
            (units
              .filter(
                (x) =>
                  (!unit || unit === x) &&
                  !data.reports.some((r) => r.branch === branch && r.unit === x && r.day === data.today),
              )
              .join(' / ') || 'None')}
        </div>
      )}

      {unit ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Total Sales
            </span>
            <p className="font-metric text-metric-lg text-primary tabular-nums">{money(sales)}</p>
            <p className="font-body text-body-sm text-success mt-1.5">{rows.length} daily entries</p>
          </article>
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Gross Profit
            </span>
            <p className="font-metric text-metric-lg text-primary tabular-nums">{money(gp)}</p>
            <p className="font-body text-body-sm text-on-surface-muted mt-1.5">{unit}</p>
          </article>
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Gross Profit Percentage
            </span>
            <p className="font-metric text-metric-lg text-success tabular-nums">{pct(gp, sales)}</p>
            <p className="font-body text-body-sm text-on-surface-muted mt-1.5">Sales margin</p>
          </article>
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Total Cash Collection
            </span>
            <p className="font-metric text-metric-lg text-primary tabular-nums">{money(deposit)}</p>
            <p className="font-body text-body-sm text-on-surface-muted mt-1.5">Cash + UPI + card</p>
          </article>
        </section>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Total Branch Sales
            </span>
            <p id="kpi-sales" className="font-metric text-metric-lg text-primary tabular-nums">
              {money(sales)}
            </p>
            <p className="font-body text-body-sm text-success mt-1.5">{rows.length} daily entries</p>
          </article>
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Gross Profit
            </span>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <p id="kpi-gp" className="font-metric text-metric-lg text-primary tabular-nums">
                {money(gp)}
              </p>
              <span
                id="kpi-gp-pct"
                className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums"
              >
                {pct(gp, sales)}
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted mt-1.5">Gross margin across units</p>
          </article>
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Footfall
            </span>
            <p id="kpi-footfall" className="font-metric text-metric-lg text-primary tabular-nums">
              {rows.length ? (s('foot') / rows.length).toFixed(1) + '%' : '—'}
            </p>
            <p className="font-body text-body-sm text-on-surface-muted mt-1.5">Walk-in conversion index</p>
          </article>
          <article className="relative overflow-hidden bg-surface-card border border-outline rounded-lg p-6 shadow-sm">
            <div className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 opacity-20">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <use href="#rangoli-mandala"></use>
              </svg>
            </div>
            <span className="font-label text-label-md text-on-surface-muted uppercase tracking-wider block mb-2">
              Total Cash / Deposit
            </span>
            <p id="kpi-cash" className="font-metric text-metric-lg text-primary tabular-nums">
              {money(deposit)}
            </p>
            <p className="font-body text-body-sm text-success mt-1.5">
              {rows.length
                ? Math.round(deposit * 100) === Math.round(sales * 100)
                  ? '100% reconciled'
                  : money(sales - deposit) + ' difference'
                : 'No deposits'}
            </p>
          </article>
        </section>
      )}
      <section className="bg-surface-card border border-outline rounded-lg shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-outline flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-md text-primary">
              {unit ? 'Daily Sales Report' : 'Unit-wise Sales Report'}
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
              {unit ? 'Showroom daily ledger entries' : 'Click any unit row to open its day-wise ledger'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <span className="material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input
                id="tableSearch"
                value={query}
                onChange={(e) => search(e.target.value)}
                type="search"
                placeholder="Unit, branch, bank or Admin"
                aria-label="Search reports"
                className="pl-9 pr-4 py-2 rounded-md bg-surface border border-outline text-body-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-accent/40 focus:outline-none w-52"
              />
            </div>
            <button
              type="button"
              className="toast-trigger inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-primary text-on-primary border border-accent/40 hover:bg-secondary font-label text-label-md transition-colors"
              aria-label="Export CSV"
              onClick={csv}
            >
              <span className="material-symbols-outlined text-[17px]">download</span>
              <span>{unit ? 'Export CSV' : 'Export Report'}</span>
            </button>
            <button className="text-label-md" onClick={() => window.print()}>
              Print / PDF
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[980px] text-body-sm">
            <thead className="bg-primary text-on-primary border-b-2 border-accent">
              <tr>
                {[
                  unit ? 'Date' : 'Unit Name',
                  'Sales',
                  'Gross Profit Amt',
                  'GP %',
                  'Footfall %',
                  'Offline Cash',
                  'Online Payment',
                  'Bank Name',
                  'Entry By',
                ].map((t) => (
                  <th className="px-4 py-3.5 text-label-md uppercase tracking-wider" key={t}>
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {rows.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => detail(r)}
                  className="even:bg-surface hover:bg-surface-ivory-tint cursor-pointer"
                >
                  <td>
                    <button className="font-bold">{unit ? format(r.day) : r.unit}</button>
                    <small className="block">
                      {!branch ? r.branch + ' ' : ''}
                      {(!unit && from !== to) || (!unit && !from) ? r.day : ''}
                    </small>
                  </td>
                  <td>{money(r.sales)}</td>
                  <td>{money(r.gp)}</td>
                  <td>
                    <span className="bg-success-container text-success rounded-full px-2 py-1">
                      {pct(r.gp, r.sales)}
                    </span>
                  </td>
                  <td>{r.foot}%</td>
                  <td>{money(r.cash)}</td>
                  <td>
                    {r.upi > 0 && (
                      <div>
                        UPI · <span>{money(r.upi)}</span>
                      </div>
                    )}
                    {r.card > 0 && (
                      <div>
                        Card · <span>{money(r.card)}</span>
                      </div>
                    )}
                    {!r.upi && !r.card ? '—' : ''}
                  </td>
                  <td>{r.bank || '—'}</td>
                  <td>{r.author}</td>
                </tr>
              ))}
            </tbody>
            {rows.length > 0 && (
              <tfoot className="bg-surface-ivory-tint border-t-2 border-accent font-bold">
                <tr>
                  {[
                    'Total',
                    money(sales),
                    money(gp),
                    pct(gp, sales),
                    '',
                    money(s('cash')),
                    money(s('upi') + s('card')),
                    '',
                    '',
                  ].map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
          {!rows.length && <p className="text-center p-8">No entries yet</p>}
        </div>
      </section>
    </main>
  )
}
export function TeamModal({ close, children }) {
  const ref = React.useRef()
  React.useEffect(() => {
    ref.current.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-labelledby="mmg-title"
      className="m-auto bg-surface border border-accent rounded-xl shadow-2xl max-w-5xl w-[95%] p-6 sm:p-8 backdrop:bg-primary/70 backdrop:backdrop-blur-sm overflow-x-hidden"
    >
      <div
        className="pointer-events-none absolute -top-16 -left-16 w-44 h-44 opacity-20"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <use href="#rangoli-mandala"></use>
        </svg>
      </div>
      <div
        className="pointer-events-none absolute -bottom-16 -right-16 w-44 h-44 opacity-20"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <use href="#rangoli-mandala"></use>
        </svg>
      </div>

      <header className="relative z-10 flex items-start justify-between gap-4 pb-4">
        <div>
          <h2 id="mmg-title" className="font-headline text-headline-lg text-primary">
            Manage Admins
          </h2>
          <p className="font-body text-body-sm text-on-surface-muted mt-1">
            Provision new Admin credentials or manage existing showroom access.
          </p>
        </div>
        <button
          type="button"
          id="closeMmgBtn"
          onClick={close}
          aria-label="Close modal"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface-muted border border-outline hover:text-primary hover:border-accent transition-colors shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
      </header>

      <div className="relative z-10 flex items-center gap-3 mb-6" aria-hidden="true">
        <div className="h-px flex-1 bg-gradient-to-r from-accent/70 via-accent/30 to-transparent"></div>
        <span className="material-symbols-outlined text-[14px] text-accent">diamond</span>
        <div className="h-px flex-1 bg-gradient-to-l from-accent/70 via-accent/30 to-transparent"></div>
      </div>
      <div className="workspace relative z-10">{children}</div>
    </dialog>
  )
}

function UnitPhoto({ data, branch, unit, fallback, size = 22 }) {
  const src = data.photos?.[JSON.stringify([branch, unit])]
  return src ? (
    <img
      alt={unit + ' photo'}
      style={{ width: size, height: size }}
      className="inline-block rounded-full object-cover"
      src={src}
    />
  ) : (
    fallback || (
      <span
        className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary mr-1 text-label-sm"
        style={{ width: size, height: size }}
      >
        {initials(unit)}
      </span>
    )
  )
}
