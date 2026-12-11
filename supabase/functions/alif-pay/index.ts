// Premium payments through Alif Acquiring (WebCheckout): a Supabase Edge Function (Deno).
// Turn OFF "Verify JWT" for this function: Alif's callback carries no user token (the create step checks the user itself).
// Secrets (Supabase → Edge Functions → Secrets):
//   ALIF_TERMINAL_ID, ALIF_TERMINAL_PASSWORD  the terminal Alif gives the merchant
//   ALIF_LIVE=1                               real payments; without it the Alif test environment is used
// Optional: APP_URL (default https://lingobars.com), where the learner comes back after paying.
//
// POST /alif-pay           { plan: 'month' | 'year', gate }  (signed-in learner) → { url } of Alif's payment form
// POST /alif-pay/callback  Alif's notification: verified, then confirmed with a status lookup, then Premium is added.
import { createClient } from 'npm:@supabase/supabase-js@2'

const TERMINAL = Deno.env.get('ALIF_TERMINAL_ID') || ''
const PASSWORD = Deno.env.get('ALIF_TERMINAL_PASSWORD') || ''
const BASE = Deno.env.get('ALIF_LIVE') === '1' ? 'https://web.alif.tj' : 'https://test-web.alif.tj'
const APP_URL = Deno.env.get('APP_URL') || 'https://lingobars.com'
const FN_URL = `${Deno.env.get('SUPABASE_URL')}/functions/v1/alif-pay`

// The price is set here, never taken from the browser. Keep in step with PREMIUM_PRICE in src/config.ts.
const PLANS = { month: { amount: '25.00', info: 'Lingobars Premium, 1 моҳ' }, year: { amount: '199.00', info: 'Lingobars Premium, 1 сол' } }
const GATES = ['korti_milli', 'wallet', 'visa', 'mastercard']

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

// Alif's signature: token = HMAC_SHA256(data, HMAC_SHA256(password, key = terminal id)), both as lowercase hex.
const enc = new TextEncoder()
const hmac = async (key: string, data: string) => {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(data)))].map((b) => b.toString(16).padStart(2, '0')).join('')
}
const sign = async (data: string) => hmac(await hmac(TERMINAL, PASSWORD), data)
/** Compares two hex strings in time that does not depend on where they differ. */
const same = (a: string, b: string) => {
  if (a.length !== b.length) return false
  let d = 0
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return d === 0
}

const alif = async (path: string, body: Record<string, unknown>, headers: Record<string, string> = {}) => {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
    body: JSON.stringify(body),
  })
  return (await res.json().catch(() => ({}))) as Record<string, unknown>
}

const admin = () => createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

/** A learner starts a payment: an order row, then Alif's payment form. */
const create = async (req: Request) => {
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: req.headers.get('Authorization') || '' } },
  })
  const { data: u } = await sb.auth.getUser()
  if (!u?.user) return json({ error: 'auth' }, 401)
  const body = await req.json().catch(() => ({}))
  const plan = body.plan === 'year' ? 'year' : body.plan === 'month' ? 'month' : null
  const gate = GATES.includes(body.gate) ? body.gate : null
  if (!plan || !gate) return json({ error: 'bad_request' }, 400)

  // Digits only: Alif does not document which characters an order id may hold.
  const orderId = `${Date.now()}${Math.floor(Math.random() * 1e4).toString().padStart(4, '0')}`
  const { amount, info } = PLANS[plan]
  const db = admin()
  const { error } = await db.from('payments').insert({ order_id: orderId, user_id: u.user.id, plan, amount, gate })
  if (error) return json({ error: 'server' }, 500)

  const callback = `${FN_URL}/callback`
  const res = await alif(
    '/v2/',
    {
      key: TERMINAL,
      order_id: orderId,
      amount,
      gate,
      callback_url: callback,
      return_url: `${APP_URL}/?paid=${orderId}`,
      info,
      ...(u.user.email ? { email: u.user.email } : {}),
      token: await sign(TERMINAL + orderId + amount + callback),
    },
    { gate },
  )
  if (Number(res.code) !== 200 || typeof res.url !== 'string') {
    await db.from('payments').update({ status: 'failed' }).eq('order_id', orderId)
    console.error('alif create', res.code, res.message)
    return json({ error: 'alif', message: res.message ?? null }, 502)
  }
  return json({ url: res.url, orderId })
}

/** Alif reports a payment. Trust it only after the signature and a status lookup of our own agree. */
const callback = async (req: Request) => {
  const cb = (await req.json().catch(() => ({}))) as Record<string, unknown>
  const orderId = String(cb.orderId ?? '')
  const status = String(cb.status ?? '')
  const txn = String(cb.transactionId ?? '')
  if (!orderId || !same(await sign(orderId + status + txn), String(cb.token ?? ''))) return json({ error: 'signature' }, 400)

  const db = admin()
  const { data: order } = await db.from('payments').select('amount, status').eq('order_id', orderId).maybeSingle()
  // Unknown order: answer 200 so Alif stops resending; nothing to do.
  if (!order) return json({ ok: true })

  // The URL is public, so ask Alif directly what happened to this order.
  const st = await alif('/checktxn', { key: TERMINAL, orderId, token: await sign(TERMINAL + orderId) })
  const s = String(st.status ?? '')
  const t = String(st.transactionId ?? '')
  if (!same(await sign(orderId + s + t), String(st.token ?? ''))) return json({ error: 'status_signature' }, 502)

  if (s === 'ok' && Number(st.amount) === Number(order.amount)) {
    const { error } = await db.rpc('payment_ok', { p_order: orderId, p_txn: t })
    if (error) return json({ error: 'server' }, 500) // not 200: Alif retries
  } else if (s === 'failed' || s === 'canceled') {
    await db.from('payments').update({ status: s, transaction_id: t || null }).eq('order_id', orderId).eq('status', 'pending')
  }
  return json({ ok: true })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'method' }, 405)
  if (!TERMINAL || !PASSWORD) return json({ error: 'not_configured' }, 503)
  return new URL(req.url).pathname.endsWith('/callback') ? callback(req) : create(req)
})
