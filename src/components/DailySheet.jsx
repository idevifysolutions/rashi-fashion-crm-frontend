import React, { useState } from 'react'

const metrics = ['GP %', 'GP amount', 'Sales']
const layout = [
  [0, 1, 2],
  [1, 2, 0],
  [0, 2, 1],
]
const format = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
const stamp = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})
const csvCell = (value) => {
  const s = String(value)
  return '"' + (/^[=+@-]/.test(s) && !Number.isFinite(Number(s)) ? "'" : '') + s.replaceAll('"', '""') + '"'
}

export function DailySheet({ data, showroom, showrooms, back, direct = false }) {
  const [compact, setCompact] = useState(true)
  const [from, start] = useState(''),
    [to, end] = useState('')
  const names = new Set(showrooms)
  for (const [branch, units] of Object.entries(data.branches)) {
    if (branch !== 'Online') for (const unit of units) names.add(showroom(branch, unit))
  }
  const days = new Map()
  for (const r of data.reports) {
    if (r.branch === 'Online' || (from && r.day < from) || (to && r.day > to)) continue
    const key = showroom(r.branch, r.unit)
    names.add(key)
    if (!days.has(r.day)) days.set(r.day, { groups: new Map(), total: 0, time: 0 })
    const day = days.get(r.day)
    if (!day.groups.has(key)) day.groups.set(key, { sales: 0, gp: 0 })
    const group = day.groups.get(key)
    group.sales += r.sales
    group.gp += r.gp
    day.total += r.sales
    if (r.submittedAt) day.time = Math.max(day.time, Date.parse(r.submittedAt) || 0)
  }
  const columns = [...names].flatMap((name, i) => (layout[i] || layout[0]).map((k) => ({ name, k })))
  const headers = [
    'Timestamp (IST)',
    ...columns.map((c) => c.name + ' ' + metrics[c.k]),
    'All branch total amount',
    'Date',
  ]
  const rows = [...days]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, d]) => [
      d.time ? stamp.format(d.time) : '—',
      ...columns.map(({ name, k }) => {
        const v = d.groups.get(name)
        if (!v) return '—'
        if (k === 0) return v.sales ? ((100 * v.gp) / v.sales).toFixed(2) + '%' : '—'
        return Number((k === 1 ? v.gp : v.sales).toFixed(2))
      }),
      Number(d.total.toFixed(2)),
      date,
    ])
  function download() {
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
    a.download = 'Daily-GP-and-sales.csv'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 10000)
  }
  return (
    <div className="gpLedger">
      <style>{'@page {size: A3 landscape; margin: 10mm}'}</style>
      <div className="ledgerTools">
        <h1>Daily GP &amp; Sales</h1>
        <button onClick={back}>{direct ? 'Back to branches' : 'Back to GP & Sales'}</button>
      </div>
      <p>One row per report date · Amounts in ₹ · Latest submission in IST</p>
      <div className="ledgerTools noPrint">
        <label>
          From
          <input type="date" value={from} max={to || data.today} onChange={(e) => start(e.target.value)} />
        </label>
        <label>
          To
          <input type="date" value={to} min={from} max={data.today} onChange={(e) => end(e.target.value)} />
        </label>
        <button
          onClick={() => {
            start('')
            end('')
          }}
        >
          All dates
        </button>
        <button className="density" aria-pressed={compact} onClick={() => setCompact(!compact)}>
          {compact ? 'Larger text' : 'Compact view'}
        </button>
        <button disabled={!rows.length} onClick={download}>
          Export CSV
        </button>
        <button disabled={!rows.length} onClick={() => window.print()}>
          Print / Save PDF
        </button>
      </div>
      {rows.length ? (
        <>
          <div className="ledgerScroll" tabIndex={0} role="region" aria-label="Daily showroom totals">
            <table className={compact ? 'compact' : ''}>
              <thead>
                <tr>
                  <th rowSpan={2}>
                    Timestamp
                    <br />
                    (IST)
                  </th>
                  {[...names].map((name) => (
                    <th key={name} scope="colgroup" colSpan={3}>
                      {name}
                    </th>
                  ))}
                  <th rowSpan={2}>Total sales</th>
                  <th rowSpan={2}>Report date</th>
                </tr>
                <tr>
                  {columns.map(({ k }, i) => (
                    <th scope="col" key={i}>
                      {metrics[k]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.at(-1)}>
                    {row.map((v, i) => (
                      <td key={i}>{typeof v === 'number' ? format(v) : v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="noPrint">
            A dash indicates missing data or an undefined margin. Totals include submitted reports only.
          </p>
        </>
      ) : (
        <p>
          {from && to && from > to
            ? 'Choose a start date before the end date.'
            : 'No showroom reports for these dates.'}
        </p>
      )}
    </div>
  )
}
