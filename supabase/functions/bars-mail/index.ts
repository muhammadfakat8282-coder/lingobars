// Emails to learners through Resend: a welcome a few minutes after the account is confirmed and,
// while Premium is on sale, a Premium reminder five days later. A Supabase Edge Function (Deno).
// Turn OFF "Verify JWT": the cron job and the unsubscribe link carry no user token.
// Secrets: RESEND_API_KEY. Optional: MAIL_FROM (default "Lingobars <bars@lingobars.com>"), APP_URL (default https://lingobars.com),
// PREMIUM_SALE=1 to talk about Premium (set it together with ALIF_ON in the app).
//
// POST { action: 'send' }              (pg_cron, migration 0007) send what is due; each email goes once
// GET|POST /bars-mail/unsub?u=…&s=…    the unsubscribe link (and one-click unsubscribe from the mail app)
import { createClient } from 'npm:@supabase/supabase-js@2'

const KEY = Deno.env.get('RESEND_API_KEY') || ''
const FROM = Deno.env.get('MAIL_FROM') || 'Lingobars <bars@lingobars.com>'
const APP = Deno.env.get('APP_URL') || 'https://lingobars.com'
const SALE = Deno.env.get('PREMIUM_SALE') === '1'
const FN = `${Deno.env.get('SUPABASE_URL')}/functions/v1/bars-mail`
const db = () => createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

type Ui = 'tg' | 'ru'
type Kind = 'welcome' | 'premium'
const KINDS: { kind: Kind; after: string; on: boolean }[] = [
  { kind: 'welcome', after: '10 minutes', on: true },
  { kind: 'premium', after: '5 days', on: SALE },
]

// ---------- the unsubscribe link: signed, so nobody can unsubscribe someone else ----------
const enc = new TextEncoder()
const sig = async (uid: string) => {
  const k = await crypto.subtle.importKey('raw', enc.encode(Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode('unsub:' + uid)))].slice(0, 16).map((b) => b.toString(16).padStart(2, '0')).join('')
}
const unsubUrl = async (uid: string) => `${FN}/unsub?u=${uid}&s=${await sig(uid)}`

// ---------- the emails ----------
const T = {
  tg: {
    welcomeSubj: 'Хуш омадед ба Lingobars! 🐆',
    hi: 'Салом!',
    welcome1: 'Ташаккур, ки ба Lingobars ҳамроҳ шудед. Ман Барс ҳастам ва дар омӯзиши забон ёрдам медиҳам.',
    welcome2: 'Дар Lingobars: англисӣ аз A1 то C1, чинӣ аз HSK 1 то HSK 6, ҳикояҳо, калимаҳо бо овоз ва санҷишҳои сатҳ.',
    tip: 'Маслиҳат: ҳар рӯз 5–10 дақиқа машқ кунед. Ин аз як соат дар як ҳафта беҳтар кор мекунад.',
    learn: 'Идомаи омӯзиш',
    premH: 'Lingobars Premium',
    premTx: 'Санҷишҳои HSK ва сатҳро ҳар чанд бор хоҳед, супоред ва хатоҳои худро беҳад ислоҳ кунед. Ба зудӣ: дарсҳо бе интернет.',
    price: '25 сомонӣ дар як моҳ ё 199 сомонӣ дар як сол.',
    premBtn: 'Premium-ро бинед',
    premSubj: 'Як ҳафтаи нахустин қариб тамом шуд 🎉',
    prem1: 'Шумо чанд рӯз аст, ки бо Lingobars меомӯзед. Офарин!',
    prem2: 'Агар хоҳед зудтар пеш равед, Premium барои шумост.',
    pay: 'Пардохт бо Корти миллӣ, Alif Mobi, Visa ё Mastercard. Premium дар ҳамаи дастгоҳҳо бо ҳамин ҳисоб кор мекунад.',
    foot: 'Шумо ин мактубро гирифтед, чунки дар Lingobars ҳисоб сохтед.',
    unsub: 'Дигар мактуб нафиристед',
    unsubDone: 'Тайёр. Дигар мактуб намефиристем.',
    unsubBad: 'Пайванд нодуруст аст.',
  },
  ru: {
    welcomeSubj: 'Добро пожаловать в Lingobars! 🐆',
    hi: 'Привет!',
    welcome1: 'Спасибо, что присоединились к Lingobars. Я Барс и помогаю учить языки.',
    welcome2: 'В Lingobars: английский от A1 до C1, китайский от HSK 1 до HSK 6, истории, слова с озвучкой и тесты уровня.',
    tip: 'Совет: занимайтесь по 5–10 минут каждый день. Это работает лучше, чем час раз в неделю.',
    learn: 'Продолжить учиться',
    premH: 'Lingobars Premium',
    premTx: 'Пересдавайте экзамены HSK и тесты уровня и исправляйте свои ошибки сколько угодно. Скоро: уроки без интернета.',
    price: '25 сомони в месяц или 199 сомони в год.',
    premBtn: 'Посмотреть Premium',
    premSubj: 'Первая неделя почти позади 🎉',
    prem1: 'Вы уже несколько дней учитесь с Lingobars. Отлично!',
    prem2: 'Если хотите двигаться быстрее, Premium для вас.',
    pay: 'Оплата картой Корти милли, Alif Mobi, Visa или Mastercard. Premium работает на всех устройствах с этим аккаунтом.',
    foot: 'Вы получили это письмо, потому что создали аккаунт в Lingobars.',
    unsub: 'Больше не присылать письма',
    unsubDone: 'Готово. Больше писем не будет.',
    unsubBad: 'Ссылка неверна.',
  },
} as const

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const p = (s: string) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.5;color:#1c2433">${esc(s)}</p>`
const btn = (href: string, label: string, color: string) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:4px 0 18px;padding:13px 26px;border-radius:14px;background:${color};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none">${esc(label)}</a>`

const layout = (ui: Ui, body: string, unsub: string) => `<!doctype html><html lang="${ui}"><body style="margin:0;background:#f5f7fa;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7fa;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:20px;padding:28px">
<tr><td>
<p style="margin:0 0 22px;font-size:26px;font-weight:800;color:#12a4a0">Lingo<span style="color:#ff9b3d">bars</span></p>
${body}
<p style="margin:26px 0 0;font-size:12px;line-height:1.5;color:#687186">${esc(T[ui].foot)}<br><a href="${esc(unsub)}" style="color:#687186">${esc(T[ui].unsub)}</a></p>
</td></tr></table></td></tr></table></body></html>`

const premiumBlock = (ui: Ui) =>
  `<div style="margin:8px 0 16px;padding:18px;border-radius:16px;background:#f1edfe"><p style="margin:0 0 8px;font-size:18px;font-weight:800;color:#7a5af5">${esc(T[ui].premH)}</p>${p(T[ui].premTx)}${p(T[ui].price)}${btn(`${APP}/?premium=1`, T[ui].premBtn, '#7a5af5')}</div>`

const build = (kind: Kind, ui: Ui, unsub: string) => {
  const t = T[ui]
  if (kind === 'welcome') {
    const html = layout(ui, p(t.hi) + p(t.welcome1) + p(t.welcome2) + p(t.tip) + btn(APP, t.learn, '#12a4a0') + (SALE ? premiumBlock(ui) : ''), unsub)
    const text = [t.hi, t.welcome1, t.welcome2, t.tip, `${t.learn}: ${APP}`, ...(SALE ? [t.premH, t.premTx, t.price, `${APP}/?premium=1`] : []), '', `${t.unsub}: ${unsub}`].join('\n\n')
    return { subject: t.welcomeSubj, html, text }
  }
  const html = layout(ui, p(t.prem1) + p(t.prem2) + premiumBlock(ui) + p(t.pay), unsub)
  const text = [t.prem1, t.prem2, t.premTx, t.price, `${t.premBtn}: ${APP}/?premium=1`, t.pay, '', `${t.unsub}: ${unsub}`].join('\n\n')
  return { subject: t.premSubj, html, text }
}

const sendOne = async (to: string, kind: Kind, ui: Ui, uid: string) => {
  const unsub = await unsubUrl(uid)
  const m = build(kind, ui, unsub)
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM, to: [to], subject: m.subject, html: m.html, text: m.text,
      headers: { 'List-Unsubscribe': `<${unsub}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    }),
  })
  if (!res.ok) throw new Error(`resend ${res.status} ${await res.text()}`)
}

const send = async () => {
  const sb = db()
  let sent = 0
  for (const k of KINDS.filter((k) => k.on)) {
    const { data, error } = await sb.rpc('mail_due', { p_kind: k.kind, p_after: k.after, p_limit: 50 })
    if (error) throw error
    for (const r of (data ?? []) as { user_id: string; email: string; ui: string }[]) {
      // Claim it first: a second run at the same time cannot send it again.
      const { data: claimed } = await sb.from('mail_log').upsert({ user_id: r.user_id, kind: k.kind }, { onConflict: 'user_id,kind', ignoreDuplicates: true }).select()
      if (!claimed?.length) continue
      try {
        await sendOne(r.email, k.kind, r.ui === 'ru' ? 'ru' : 'tg', r.user_id)
        sent++
      } catch (e) {
        console.error(String(e))
        await sb.from('mail_log').delete().eq('user_id', r.user_id).eq('kind', k.kind) // try again next run
      }
    }
  }
  return sent
}

const page = (msg: string) =>
  new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Lingobars</title><body style="font-family:Arial,sans-serif;text-align:center;padding:60px 20px;color:#1c2433"><p style="font-size:26px;font-weight:800;color:#12a4a0">Lingo<span style="color:#ff9b3d">bars</span></p><p style="font-size:18px">${esc(msg)}</p></body>`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })

const unsubscribe = async (url: URL) => {
  const uid = url.searchParams.get('u') || ''
  const ok = /^[0-9a-f-]{36}$/.test(uid) && (url.searchParams.get('s') || '') === (await sig(uid))
  const both = (k: 'unsubDone' | 'unsubBad') => `${T.tg[k]} / ${T.ru[k]}`
  if (!ok) return page(both('unsubBad'))
  await db().from('mail_optout').upsert({ user_id: uid }, { onConflict: 'user_id', ignoreDuplicates: true })
  return page(both('unsubDone'))
}

Deno.serve(async (req) => {
  const url = new URL(req.url)
  if (url.pathname.endsWith('/unsub')) return unsubscribe(url)
  if (req.method !== 'POST') return new Response('ok')
  if (!KEY) return Response.json({ error: 'not_configured' }, { status: 503 })
  const body = await req.json().catch(() => ({}))
  if (body.action !== 'send') return Response.json({ error: 'bad_request' }, { status: 400 })
  try {
    return Response.json({ sent: await send() })
  } catch (e) {
    console.error(String(e))
    return Response.json({ error: 'server' }, { status: 500 })
  }
})
