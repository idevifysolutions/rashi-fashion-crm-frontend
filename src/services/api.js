const apiOrigin = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:4000' : '')
).replace(/\/+$/, '')
const apiUrl = (apiOrigin === 'https://YOUR_BACKEND_DOMAIN' ? '' : apiOrigin) + '/api'
import { browserCredential } from './login'
export let serverOffset = 0
const endpoints = {
  login: 'auth/login',
  loginSalt: 'auth/salt',
  browserLogin: 'auth/browser-login',
  logout: 'auth/logout',
  issueKey: 'auth/recovery-keys',
  verifyKey: 'auth/verify',
  reset: 'auth/reset',
  password: 'auth/password',
  changePhone: 'profile/phone',
  state: 'dashboard',
  add: 'users',
  edit: 'users/update',
  remove: 'users/remove',
  branch: 'branches',
  unit: 'units',
  report: 'reports',
  intake: 'visits',
  requirement: 'visits/requirements',
  assign: 'visits/assignments',
  release: 'visits/release',
  finish: 'visits/feedback',
  sale: 'visits/sales',
  salesperson: 'salespeople',
  removeSalesperson: 'salespeople/remove',
  availability: 'salespeople/availability',
}
export async function request(action, values = {}) {
  if (action === 'login' && globalThis.crypto?.subtle) {
    const { login, password, remember } = values
    const params = await request('loginSalt', { login })
    if (!params.legacy) {
      const credential = await browserCredential(password, params.salt)
      return request('browserLogin', { login, credential, remember })
    }
  }
  let json
  try {
    const response = await fetch(apiUrl + '/' + endpoints[action], {
      credentials: 'include',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(action === 'login' ? 615000 : 20000),
    })
    const serverTime = Date.parse(response.headers.get('date'))
    if (Number.isFinite(serverTime) && Math.abs(serverTime - Date.now() - serverOffset) > 2000)
      serverOffset = serverTime - Date.now()
    json = await response.json()
  } catch {
    throw Error(
      action === 'state'
        ? 'Could not reach the CRM server. Reconnecting automatically…'
        : 'Connection lost. Check whether the change was saved before trying again.',
    )
  }
  if (json.error) throw Error(json.error)
  return json
}
