import React, { useState, useEffect } from 'react'
import brand from '../assets/brand.webp'

import rangoli from '../assets/rangoli.svg'
import address from '../assets/address.webp'

import { roles } from '../roles'
import '../styles/portal.css'

function Icon({ children }) {
  return (
    <span aria-hidden="true" className="material-symbols-outlined">
      {children}
    </span>
  )
}
export function Portal({ data, open, run }) {
  const [visible, reveal] = useState(false),
    [login, identify] = useState(''),
    [error, fail] = useState(''),
    [busy, setBusy] = useState(false)
  const [waiting, setWaiting] = useState(false)
  useEffect(() => {
    if (!busy) {
      setWaiting(false)
      return
    }
    const timer = setTimeout(() => setWaiting(true), 4000)
    return () => clearTimeout(timer)
  }, [busy])
  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    fail('')
    try {
      await run('login', fields)
    } catch (err) {
      fail(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className="portal">
      <aside>
        <img className="rf-mark" src={brand} alt="Rashi Fashion · Wholesale Executive Portal" />
        <div className="rf-intro">
          <h2 style={{ font: "bold clamp(32px,3vw,48px)/1.14 'Playfair Display',Georgia", color: 'white' }}>
            Rashi Fashion
            <br />
            <em style={{ color: '#e2b857' }}>Store Operations</em>
          </h2>
          <p className="mt-6 text-base text-white">
            Daily reporting, customer requirements and shop floor assignments across your showrooms.
          </p>
          <div className="mt-10 flex gap-3 flex-wrap">
            {Object.values(roles).map((r) => (
              <span className="rounded-full border border-accent/60 text-white px-4 py-1.5" key={r}>
                {r}
              </span>
            ))}
          </div>
          <img src={rangoli} alt="" className="mt-8 w-48 opacity-50" />
        </div>
        <img
          className="rf-address"
          loading="lazy"
          src={address}
          alt="Headquarters · Vidarbha Wholesale House, Nagpur"
        />
      </aside>
      <section>
        <div className="access">
          <small className="font-semibold tracking-widest text-secondary">RASHI FASHION GROUP</small>
          <h1 className="font-headline text-display-lg-mobile mt-2 text-primary">Staff sign in</h1>
          <p className="mt-2">Use your assigned account to access your workspace.</p>
          <div className="authbox">
            <form onSubmit={submit}>
              <label>
                Username, email or mobile number
                <div className="control">
                  <Icon>person</Icon>
                  <input
                    required
                    autoComplete="username"
                    name="login"
                    value={login}
                    onChange={(e) => identify(e.target.value)}
                    placeholder="Email, mobile or username"
                  />
                </div>
              </label>
              <div>
                <div className="passline">
                  <label htmlFor="pass">Password</label>
                  <button
                    disabled={busy}
                    type="button"
                    onClick={() => open('verifyKey', { prefill: login })}
                  >
                    <span className="lettering forgot">Forgot password?</span>
                  </button>
                </div>
                <div className="control">
                  <Icon>lock</Icon>
                  <input
                    required
                    id="pass"
                    name="password"
                    type={visible ? 'text' : 'password'}
                    placeholder="Enter password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="reveal"
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    onClick={() => reveal(!visible)}
                  >
                    <Icon>{visible ? 'visibility_off' : 'visibility'}</Icon>
                  </button>
                </div>
              </div>
              <div className="stay">
                <label>
                  <input type="checkbox" name="remember" defaultChecked />
                  <span className="lettering keep">Keep session active on this device</span>
                </label>
                <span>{data.sms ? 'SMS OTP enabled' : 'Secure sign in'}</span>
              </div>
              {waiting && busy && (
                <p role="status">
                  Signing you in. During busy periods this can take a few minutes. Keep this tab open.
                </p>
              )}
              {error && <p role="alert">{error}</p>}
              <button disabled={busy} className="submit" aria-label="Sign in">
                <Icon>verified_user</Icon>
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          </div>
          <div className="rf-contact text-sm">
            Need Superadmin authorization? Contact Nagpur Head Office (+91 9764804422)
            <p className="mt-2 font-semibold">Rashi Fashion Wholesale © 2026</p>
          </div>
        </div>
      </section>
    </main>
  )
}
