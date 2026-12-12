import { useSyncExternalStore } from 'react'
import { sb } from './cloud'
import { EXAMS_PREMIUM, PAYWALL_ON, SUPABASE_ANON_KEY, SUPABASE_URL } from './config'
import { scoreKey } from './exam'
import type { State } from './store'

// Who has Premium lives in the `premium` table (migration 0005): the learner can read it, never write it.
// The end date is kept on the device too, so Premium keeps working offline.
const KEY = 'lingobars:premium'
let until: string | null = localStorage.getItem(KEY)
const subs = new Set<() => void>()

const save = (u: string | null) => {
  until = u
  if (u) localStorage.setItem(KEY, u)
  else localStorage.removeItem(KEY)
  subs.forEach((f) => f())
}

let uid: string | null = null
/** Reads this learner's Premium from the server. A database without the table (migration not run) means no Premium. */
export const refreshPremium = async () => {
  if (!sb || !uid) return
  const { data, error } = await sb.from('premium').select('until').eq('user_id', uid).maybeSingle()
  if (!error) save(data?.until ?? null)
}

if (sb)
  sb.auth.onAuthStateChange((_ev, session) => {
    uid = session?.user.id ?? null
    if (!session) return save(null)
    // Deferred: a Supabase call made inside this callback waits for the auth lock the callback holds.
    setTimeout(refreshPremium)
  })

export type Plan = 'month' | 'year'
export type Gate = 'korti_milli' | 'wallet' | 'visa' | 'mastercard'

/** Starts an Alif payment and goes to Alif's payment form. Throws 'auth' or 'error'. */
export const startPay = async (plan: Plan, gate: Gate) => {
  const { data } = (await sb?.auth.getSession()) ?? { data: { session: null } }
  if (!data.session) throw new Error('auth')
  const res = await fetch(`${SUPABASE_URL}/functions/v1/alif-pay`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}`, apikey: SUPABASE_ANON_KEY },
    body: JSON.stringify({ plan, gate }),
  })
  const out = await res.json().catch(() => ({}))
  if (!res.ok || typeof out.url !== 'string') throw new Error(res.status === 401 ? 'auth' : 'error')
  location.href = out.url
}

const active = () => !!until && new Date(until).getTime() > Date.now()

/** Whether this learner has Premium, and until when. */
export const usePremium = () => {
  const u = useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => until,
  )
  return { active: active(), until: u ? new Date(u) : null }
}

/** Premium features are open: the learner has Premium, or nothing is locked yet. */
export const usePremiumOpen = () => {
  const p = usePremium()
  return !PAYWALL_ON || p.active
}

/** Free learners take each level test once; Premium (or no paywall yet) retakes as often as wanted. */
export const canTakeExam = (s: State, level: string) =>
  !PAYWALL_ON || !EXAMS_PREMIUM || active() || s.exams?.[scoreKey(level)] === undefined
