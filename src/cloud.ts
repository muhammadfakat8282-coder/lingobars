import { createClient, type Session } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './config'
import { dayKey, getState, set, subscribe, type State } from './store'
import { mergeMiss } from './mistakes'

export const cloudOn = !!(SUPABASE_URL && SUPABASE_ANON_KEY)
export const sb = cloudOn ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null

let session: Session | null = null
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())
export const useSession = () =>
  useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => session,
  )

type Row = {
  ui: State['ui']; goal: number; xp: number; done: Record<string, number>; words: string[]
  streak: number; best: number; last_day: string; today_xp: number; today_day: string
  srs?: State['srs']
  prefs?: { course?: State['course']; py?: boolean; exams?: State['exams']; miss?: State['miss']; missAt?: number; missDay?: string; games?: State['games']; hist?: State['hist'] }
}
const toRow = (s: State): Row => ({
  ui: s.ui, goal: s.goal, xp: s.xp, done: s.done, words: s.words, streak: s.streak, best: s.best,
  last_day: s.lastDay, today_xp: s.todayXp, today_day: s.todayDay,
  // Sent only once the database has the srs column (migration 0002), so older databases keep syncing.
  ...(hasSrs ? { srs: s.srs } : {}),
  // Likewise prefs, once migration 0004 has added the column.
  ...(hasPrefs ? { prefs: { course: s.course, py: s.py, exams: s.exams, miss: s.miss, missAt: s.missAt, missDay: s.missDay, games: s.games, hist: s.hist } } : {}),
})
let hasSrs = false
let hasPrefs = false

/** Per word, keep the card reviewed most recently (the later due date). */
const mergeSrs = (a: State['srs'], b: State['srs']) => {
  const out = { ...b }
  for (const k in a) if (!out[k] || a[k].due > out[k].due) out[k] = a[k]
  return out
}

/** Merge what the server has with what this device has: nothing learnt is lost. */
const merge = (s: State, r: Row): Partial<State> => {
  const p = r.prefs || {}
  // A device with no lessons done yet takes the course and settings saved on the account.
  const blank = !Object.keys(s.done).length
  const exams = { ...p.exams }
  for (const k in s.exams) exams[k] = Math.max(exams[k] || 0, s.exams[k])
  const games = { ...p.games }
  for (const k in s.games) games[k] = Math.max(games[k] || 0, s.games[k])
  // Per day, the larger XP (one device's day is part of the other's when both synced).
  const hist = { ...p.hist }
  for (const k in s.hist) hist[k] = Math.max(hist[k] || 0, s.hist[k])
  const done = { ...r.done }
  for (const k in s.done) done[k] = Math.max(done[k] || 0, s.done[k])
  const newer = (r.last_day || '') > (s.lastDay || '') ? 'r' : 's'
  return {
    ui: s.ui || r.ui,
    goal: r.goal || s.goal,
    xp: Math.max(s.xp, r.xp),
    done,
    words: [...new Set([...r.words, ...s.words])],
    best: Math.max(s.best, r.best),
    srs: mergeSrs(s.srs, r.srs || {}),
    exams,
    games,
    hist,
    ...mergeMiss(s, p),
    ...(p.missDay === dayKey() ? { missDay: p.missDay } : {}),
    ...(blank && p.course ? { course: p.course, py: p.py ?? s.py } : {}),
    ...(newer === 'r'
      ? { streak: r.streak, lastDay: r.last_day, todayXp: r.today_xp, todayDay: r.today_day }
      : {}),
  }
}

let pulling = false
const pull = async () => {
  if (!sb || !session) return
  pulling = true
  const { data } = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle()
  if (data) {
    hasSrs = 'srs' in data
    hasPrefs = 'prefs' in data
    set((s) => merge(s, data as Row))
  }
  pulling = false
  push()
}

let timer: ReturnType<typeof setTimeout> | undefined
const push = () => {
  if (!sb || !session || pulling) return
  clearTimeout(timer)
  timer = setTimeout(() => {
    sb!.from('profiles').upsert({ id: session!.user.id, ...toRow(getState()), updated_at: new Date().toISOString() }).then(() => {})
  }, 800)
}

if (sb) {
  sb.auth.getSession().then(({ data }) => {
    session = data.session
    emit()
    pull()
  })
  sb.auth.onAuthStateChange((ev, s) => {
    session = s
    emit()
    if (ev === 'SIGNED_IN') pull()
  })
  subscribe(push)
}

export const signUp = (email: string, password: string) =>
  sb!.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })
export const signIn = (email: string, password: string) => sb!.auth.signInWithPassword({ email, password })
export const signOut = () => sb!.auth.signOut()
/** Deletes the account and its data on the server (bars-delete), then signs out. Progress on this device stays. */
export const deleteAccount = async () => {
  const { data } = await sb!.auth.getSession()
  if (!data.session) return false
  const res = await fetch(`${SUPABASE_URL}/functions/v1/bars-delete`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${data.session.access_token}`, apikey: SUPABASE_ANON_KEY },
  }).catch(() => null)
  if (!res?.ok) return false
  await sb!.auth.signOut({ scope: 'local' })
  return true
}
export const resetPassword = (email: string) =>
  sb!.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })
