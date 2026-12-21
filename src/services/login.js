export async function browserCredential(password, salt) {
  const bytes = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', bytes.encode(password.trim()), 'PBKDF2', false, [
    'deriveBits',
  ])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: bytes.encode(salt), iterations: 600000 },
    key,
    256,
  )
  return Array.from(new Uint8Array(bits), (v) => v.toString(16).padStart(2, '0')).join('')
}
