import React, { useState, useEffect, useRef } from 'react'
const Button = ({ children, click, style = '' }) => (
  <button className={style} type="button" onClick={click}>
    {children}
  </button>
)
const Field = ({ label, name, type = 'text', value, optional = false, ...props }) => (
  <label>
    {label}
    <input name={name} type={type} defaultValue={value} required={!optional} maxLength={300} {...props} />
  </label>
)
const Phone = ({ value, optional }) => (
  <Field
    name="phone"
    label={optional ? 'Phone (optional)' : 'Phone number'}
    type="tel"
    pattern="[0-9]{10}"
    maxLength={10}
    value={value}
    optional={optional}
  />
)
const Amount = (props) => <Field type="number" step="0.01" min="0" {...props} />
const Select = ({ name, label, list, value, ...props }) => (
  <label>
    {label}
    <select name={name} defaultValue={value} {...props}>
      {list.map((i) => {
        const [v, t] = Array.isArray(i) ? i : [i, i]
        return (
          <option key={v} value={v}>
            {t}
          </option>
        )
      })}
    </select>
  </label>
)
const Title = ({ name, sub, children }) => (
  <div className="row">
    <div>
      <h1>{name}</h1>
      <p>{sub}</p>
    </div>
    <div className="actions">{children}</div>
  </div>
)
const Stats = ({ items }) => (
  <div className="stats">
    {items.map(([t, v]) => (
      <article key={t}>
        <small>{t}</small>
        <strong>{v}</strong>
      </article>
    ))}
  </div>
)
function Table({ headers, rows, total }) {
  const cells = (r) =>
    r.map((v, i) => (
      <td key={i} data-label={headers[i]} className={String(v).startsWith('₹') ? 'num' : ''}>
        {v}
      </td>
    ))
  return (
    <div className="sheet">
      <table>
        <thead>
          <tr>
            {headers.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{cells(r)}</tr>
          ))}
        </tbody>
        {total && (
          <tfoot>
            <tr>{cells(total)}</tr>
          </tfoot>
        )}
      </table>
      {!rows.length && <div className="empty">No entries yet</div>}
    </div>
  )
}
function Form({ submit, label, children }) {
  const [busy, set] = useState(false),
    [error, fail] = useState('')
  async function send(e) {
    e.preventDefault()
    if (busy) return
    const values = Object.fromEntries(new FormData(e.currentTarget))
    set(true)
    fail('')
    try {
      await submit(values)
    } catch (err) {
      fail(err.message)
    } finally {
      set(false)
    }
  }
  return (
    <form onSubmit={send}>
      {children}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="actions">
        <button disabled={busy} className="primary">
          {busy ? 'Saving…' : label}
        </button>
      </div>
    </form>
  )
}
function Modal({ title, close, children, wide }) {
  const ref = useRef()
  useEffect(() => {
    ref.current.showModal()
  }, [])
  return (
    <dialog ref={ref} onCancel={close} className={wide ? 'large entryForm' : ''}>
      <div className="row">
        <h2>{title}</h2>
        <Button click={close}>×</Button>
      </div>
      {children}
    </dialog>
  )
}
export { Button, Field, Phone, Amount, Select, Title, Stats, Table, Form, Modal }
