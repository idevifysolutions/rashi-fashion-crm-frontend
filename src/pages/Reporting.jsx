import React, { useState } from 'react'
import { Field, Amount, Select, Title, Table, Form } from '../components/Controls.jsx'
import { money, pct } from '../utils/format.js'
const showrooms = ['Gurudev', 'R Studio', 'Chhindwara', 'Rashi Nagpur', 'Seoni']
function showroom(branch, unit) {
  return branch === 'Nagpur' ? (unit === 'Rashi Fashion' ? 'Rashi Nagpur' : unit) : branch
}
function BranchNotes({ data }) {
  const [date, choose] = useState(data.today)
  const rows = data.reports.filter((r) => r.day === date)
  return (
    <div className="workspace relative">
      <main>
        <Field
          name="date"
          label="Report date"
          type="date"
          max={data.today}
          value={date}
          onChange={(e) => choose(e.target.value)}
        />
        <h2>Branch Daily Report</h2>
        <Table
          headers={[
            'Branch',
            'Unit',
            'Entry by',
            'Bills',
            'Return customers',
            'Customer visits',
            'Reason for return',
            'Good things at branch',
            'Bad things at branch',
          ]}
          rows={rows.map((r) => [
            showroom(r.branch, r.unit),
            r.unit,
            r.author,
            ...['bills', 'returns', 'customers', 'returnReason', 'good', 'bad'].map((k) =>
              r[k] === 0 ? 0 : r[k] || '—',
            ),
          ])}
        />
      </main>
    </div>
  )
}
function Daily({ data, run }) {
  const [seq, inc] = useState(0),
    [f, set] = useState({}),
    [receipt, save] = useState(null)
  const units = data.branches[data.u.branch],
    pending = units.filter((x) => !data.submitted.includes(x))
  return (
    <>
      <Title name="Branch Daily Report" sub={data.u.branch + ' · End of day · ' + data.today} />
      <p>Pending today · {pending.join(' / ') || 'All units submitted'}</p>
      <details>
        <summary>Today's sales by unit · {data.u.branch}</summary>
        <Table
          headers={['Unit', 'Sales', 'Gross profit']}
          rows={units.map((unit) => {
            const row = data.todaySales?.find((r) => r.unit === unit)
            return row ? [unit, money(row.sales), money(row.gp)] : [unit, 'Pending', '—']
          })}
        />
      </details>
      {receipt && (
        <section className="notice">
          Report submitted · {receipt.unit} · {receipt.day} · GP {pct(+receipt.gp, +receipt.sales)}
        </section>
      )}
      <article className="dailySheet" onInput={(e) => set(Object.fromEntries(new FormData(e.target.form)))}>
        <Form
          key={seq}
          label="Submit daily report"
          submit={async (v) => {
            await run('report', v)
            inc((n) => n + 1)
            save(v)
            set({})
          }}
        >
          <h3 className="sectionTitle">Sales &amp; footfall</h3>
          <Select label="Unit" name="unit" list={units} value={pending[0]} />
          <Field name="day" type="date" label="Date" value={data.today} max={data.today} />
          <Field
            label="Your Branch"
            value={showroom(data.u.branch, f.unit || pending[0] || units[0])}
            key={f.unit || pending[0] || units[0]}
            type="text"
            readOnly
          />
          <Amount label="Today's Sales (₹)" name="sales" />
          <Amount label="Gross profit (₹)" name="gp" min={undefined} />
          <Amount label="Footfall (%)" name="foot" max="100" />
          <h3 className="sectionTitle">Daily deposit</h3>
          <Amount label="Offline cash (₹)" name="cash" value={0} />
          <Amount label="UPI (₹)" name="upi" value={0} />
          <Amount label="Card (₹)" name="card" value={0} />
          <Select
            label="Bank name"
            name="bank"
            list={[
              ['', 'Select bank or leave for cash only'],
              'Indian Bank',
              'Kotak Bank',
              'Bank of India',
              'SBI',
              'HDFC Bank',
              'ICICI Bank',
              'Axis Bank',
              'Other',
            ]}
          />
          <div className="depositTotal">
            <small>GP {pct(+f.gp, +f.sales)} · Total deposit</small>
            <strong>{money((+f.cash || 0) + (+f.upi || 0) + (+f.card || 0))}</strong>
          </div>
          <h3 className="sectionTitle">Visits &amp; returns</h3>
          <Amount label="Total no. of bills" name="bills" optional step="1" />
          <Amount label="No. of return customers" name="returns" optional step="1" />
          <Amount label="Total customer visits" name="customers" optional step="1" />
          <Field label="Reason for return" name="returnReason" optional />
          <Field label="Good things at branch" name="good" optional />
          <Field label="Bad things at branch" name="bad" optional />
        </Form>
      </article>
    </>
  )
}

export { showrooms, showroom, BranchNotes, Daily }
