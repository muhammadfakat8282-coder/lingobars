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
  prefs?: { course?: State['course']; py?: boolean; exams?: State['exams']; miss?: State['miss']; missAt?: number; missDay?: string }
}
const toRow = (s: State): Row => ({
  ui: s.ui, goal: s.goal, xp: s.xp, done: s.done, words: s.words, streak: s.streak, best: s.best,
  last_day: s.lastDay, today_xp: s.todayXp, today_day: s.todayDay,
  // Sent only once the database has the srs column (migration 0002), so older databases keep syncing.
  ...(hasSrs ? { srs: s.srs } : {}),
  // Likewise prefs, once migration 0004 has added the column.
  ...(hasPrefs ? { prefs: { course: s.course, py: s.py, exams: s.exams, miss: s.miss, missAt: s.missAt, missDay: s.missDay } } : {}),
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
export const resetPassword = (email: string) =>
  sb!.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })

export type ChatMsg = { role: 'user' | 'assistant'; content: string }

/** Streams Bars's reply; calls onText with the text so far. */
export const chat = async (ui: string, scene: string, messages: ChatMsg[], onText: (t: string) => void) => {
  if (!sb || !session) throw new Error('auth')
  const res = await fetch(`${SUPABASE_URL}/functions/v1/bars-chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}`, apikey: SUPABASE_ANON_KEY },
    body: JSON.stringify({ ui, scene, messages }),
  })
  if (res.status === 429) throw new Error('limit')
  if (!res.ok || !res.body) throw new Error(res.status === 401 ? 'auth' : 'error')
  const rd = res.body.getReader()
  const dec = new TextDecoder()
  let text = ''
  for (;;) {
    const { done, value } = await rd.read()
    if (done) break
    text += dec.decode(value, { stream: true })
    onText(text)
  }
  return { text, remaining: Number(res.headers.get('X-Chat-Remaining') ?? NaN) }
}
