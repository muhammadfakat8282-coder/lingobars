// Daily reminders: a Supabase Edge Function (Deno) that sends Web Push notifications.
// No secrets to set: the VAPID key pair is made on first use and kept in the app_keys table.
// Turn OFF "Verify JWT" for this function. A pg_cron job (migration 0003) calls { action: 'send' } every 15 minutes.
//
// Actions (POST JSON, or GET ?action=key):
//   key          -> { key }                      the public VAPID key for PushManager.subscribe
//   subscribe    { sub, time: 'HH:MM', tz, ui, active? }
//   unsubscribe  { endpoint }
//   active       { endpoint, day: 'YYYY-MM-DD' }  learner practised today: no reminder today
//   send         (cron) remind everyone whose time has come and who has not practised today

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
}

const MESSAGES = {
  tg: [
    'Барс интизори шумост 🐆 Имрӯз ҳанӯз дарс нахондаед — 5 дақиқа кифоя аст!',
    'Силсилаатонро нигоҳ доред 🔥 Як дарси кӯтоҳ — ва имрӯз ҳисоб мешавад.',
    'Калимаҳои нав интизоранд 📚 Биёед, якҷоя такрор кунем!',
  ],
  ru: [
    'Барс ждёт вас 🐆 Сегодня ещё не было урока — хватит 5 минут!',
    'Сохраните свою серию 🔥 Один короткий урок — и день засчитан.',
    'Новые слова ждут 📚 Давайте повторим вместе!',
  ],
} as const

// ---------- Web Push (RFC 8291 aes128gcm + RFC 8292 VAPID), WebCrypto only ----------

const enc = new TextEncoder()
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const unb64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0))
const cat = (...a: Uint8Array[]) => {
  const out = new Uint8Array(a.reduce((n, x) => n + x.length, 0))
  let i = 0
  for (const x of a) out.set(x, i), (i += x.length)
  return out
}
const hmac = async (key: Uint8Array, data: Uint8Array) =>
  new Uint8Array(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), data))

export type Keys = { pub: string; priv: JsonWebKey }
export type Sub = { endpoint: string; keys: { p256dh: string; auth: string } }

export const makeKeys = async (): Promise<Keys> => {
  const k = (await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair
  return { pub: b64u(new Uint8Array(await crypto.subtle.exportKey('raw', k.publicKey))), priv: await crypto.subtle.exportKey('jwk', k.privateKey) }
}

/** The Authorization header: a JWT for the push service's origin, signed with our VAPID key. */
export const vapid = async (endpoint: string, keys: Keys, subject: string) => {
  const head = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })))
  const body = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: subject })))
  const key = await crypto.subtle.importKey('jwk', keys.priv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(`${head}.${body}`)))
  return `vapid t=${head}.${body}.${b64u(sig)}, k=${keys.pub}`
}

/** Encrypts the payload for one subscription (a single aes128gcm record). */
export const encrypt = async (sub: Sub, payload: Uint8Array, salt = crypto.getRandomValues(new Uint8Array(16)), local?: CryptoKeyPair) => {
  const uaPub = unb64u(sub.keys.p256dh)
  const auth = unb64u(sub.keys.auth)
  const as = local ?? ((await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])) as CryptoKeyPair)
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey))
  const ua = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, [])
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: ua }, as.privateKey, 256))
  // HKDF with the auth secret, then with the salt (RFC 8291 §3.4, RFC 8188 §2.2).
  const ikm = await hmac(await hmac(auth, shared), cat(enc.encode('WebPush: info\0'), uaPub, asPub, new Uint8Array([1])))
  const prk = await hmac(salt, ikm)
  const cek = (await hmac(prk, cat(enc.encode('Content-Encoding: aes128gcm\0'), new Uint8Array([1])))).slice(0, 16)
  const nonce = (await hmac(prk, cat(enc.encode('Content-Encoding: nonce\0'), new Uint8Array([1])))).slice(0, 12)
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt'])
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(payload, new Uint8Array([2]))))
  const rs = new Uint8Array([0, 0, 16, 0]) // record size 4096
  return cat(salt, rs, new Uint8Array([asPub.length]), asPub, ct)
}

export const push = async (sub: Sub, data: unknown, keys: Keys, subject: string) =>
  fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      Authorization: await vapid(sub.endpoint, keys, subject),
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: String(12 * 3600),
      Urgency: 'normal',
    },
    body: await encrypt(sub, enc.encode(JSON.stringify(data))),
  })

// ---------- The function ----------

/** Local date and minutes past midnight in a time zone. */
const localNow = (tz: string) => {
  let p: Record<string, string>
  try {
    p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]))
  } catch {
    return localNow('UTC')
  }
  return { day: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute }
}

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

if (typeof Deno !== 'undefined')
  Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
    try {
      return await handle(req)
    } catch (e) {
      console.error(e)
      return json({ error: String((e as Error)?.message || e) }, 500)
    }
  })

async function handle(req: Request): Promise<Response> {
    const { createClient } = await import('npm:@supabase/supabase-js@2')
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

    const getKeys = async (): Promise<Keys> => {
      const { data, error } = await db.from('app_keys').select('pub, priv').eq('id', 1).maybeSingle()
      if (error) throw new Error(`app_keys read: ${error.message}`)
      if (data) return data as Keys
      const made = await db.from('app_keys').upsert({ id: 1, ...(await makeKeys()) }, { onConflict: 'id', ignoreDuplicates: true })
      if (made.error) throw new Error(`app_keys write: ${made.error.message}`)
      const again = await db.from('app_keys').select('pub, priv').eq('id', 1).single()
      if (again.error) throw new Error(`app_keys reread: ${again.error.message}`)
      return again.data as Keys
    }

    const url = new URL(req.url)
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {}
    const action = body.action || url.searchParams.get('action')

    if (action === 'key') return json({ key: (await getKeys()).pub })

    if (action === 'subscribe') {
      const { sub, time, tz, ui, active } = body
      if (!sub?.endpoint?.startsWith('https://') || !sub.keys?.p256dh || !sub.keys?.auth || !/^\d\d:\d\d$/.test(time)) return json({ error: 'bad request' }, 400)
      const [h, m] = time.split(':').map(Number)
      const { error } = await db.from('push_subs').upsert({
        endpoint: sub.endpoint,
        sub: { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } },
        remind_min: Math.min(h * 60 + m, 1439),
        tz: String(tz || 'UTC').slice(0, 64),
        ui: ui === 'ru' ? 'ru' : 'tg',
        last_active: typeof active === 'string' ? active : null,
      })
      return error ? json({ error: error.message }, 500) : json({ ok: true })
    }

    if (action === 'unsubscribe') {
      await db.from('push_subs').delete().eq('endpoint', String(body.endpoint))
      return json({ ok: true })
    }

    if (action === 'active') {
      if (!/^\d{4}-\d\d-\d\d$/.test(body.day)) return json({ error: 'bad request' }, 400)
      await db.from('push_subs').update({ last_active: body.day }).eq('endpoint', String(body.endpoint))
      return json({ ok: true })
    }

    if (action === 'send') {
      const keys = await getKeys()
      const subject = Deno.env.get('PUSH_SUBJECT') || 'https://muhammadfakat8282-coder.github.io/lingobars/'
      const { data: rows } = await db.from('push_subs').select('*')
      let sent = 0
      for (const r of rows ?? []) {
        const now = localNow(r.tz)
        if (now.min < r.remind_min || r.last_active === now.day || r.last_sent === now.day) continue
        const list = MESSAGES[r.ui as 'tg' | 'ru'] ?? MESSAGES.tg
        const res = await push(r.sub, { title: 'Lingobars', body: list[Math.floor(Math.random() * list.length)] }, keys, subject).catch(() => null)
        if (res && (res.status === 404 || res.status === 410)) await db.from('push_subs').delete().eq('endpoint', r.endpoint)
        else if (res?.ok) await db.from('push_subs').update({ last_sent: now.day }).eq('endpoint', r.endpoint), sent++
      }
      return json({ ok: true, sent })
    }

    return json({ error: 'unknown action' }, 400)
}
