import { useSyncExternalStore } from 'react'
import { sb } from './cloud'
import { PAYWALL_ON } from './config'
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

if (sb)
  sb.auth.onAuthStateChange((_ev, session) => {
    if (!session) return save(null)
    // Deferred: a Supabase call made inside this callback waits for the auth lock the callback holds.
    // A database without the table yet (migration not run) simply means no Premium.
    setTimeout(() => sb!.from('premium').select('until').eq('user_id', session.user.id).maybeSingle().then(({ data, error }) => {
      if (!error) save(data?.until ?? null)
    }))
  })

const active = () => !!until && new Date(until).getTime() > Date.now()

/** Whether this learner has Premium, and until when. */
export const usePremium = () => {
  const u = useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => until,
  )
  return { active: active(), until: u ? new Date(u) : null }
}

/** Free learners take each level test once; Premium (or no paywall yet) retakes as often as wanted. */
export const canTakeExam = (s: State, level: string) =>
  !PAYWALL_ON || active() || s.exams?.[scoreKey(level)] === undefined
