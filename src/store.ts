import { useSyncExternalStore } from 'react'
import type { UiLang } from './types'

export type State = {
  ui: UiLang | null
  goal: number // minutes a day, also the XP goal ×2
  xp: number
  done: Record<string, number> // lesson id -> times completed
  words: string[]
  streak: number
  best: number
  lastDay: string // day of the last completed lesson
  todayXp: number
  todayDay: string
}

const KEY = 'lingobars:v1'
const fresh: State = { ui: null, goal: 10, xp: 0, done: {}, words: [], streak: 0, best: 0, lastDay: '', todayXp: 0, todayDay: '' }

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const yesterday = () => dayKey(new Date(Date.now() - 864e5))

const load = (): State => {
  try {
    const s = { ...fresh, ...JSON.parse(localStorage.getItem(KEY) || '{}') } as State
    // A streak survives only if the last lesson was today or yesterday.
    if (s.lastDay !== dayKey() && s.lastDay !== yesterday()) s.streak = 0
    if (s.todayDay !== dayKey()) s.todayXp = 0
    return s
  } catch {
    return fresh
  }
}

let state = load()
const subs = new Set<() => void>()

export const set = (patch: Partial<State> | ((s: State) => Partial<State>)) => {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage full or blocked: keep going in memory */
  }
  subs.forEach((f) => f())
}

export const getState = () => state
export const subscribe = (f: () => void) => (subs.add(f), () => void subs.delete(f))

export const useStore = () =>
  useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state,
  )

export const finishLesson = (id: string, xp: number, words: string[]) =>
  set((s) => {
    const today = dayKey()
    const streak = s.lastDay === today ? s.streak : s.lastDay === yesterday() ? s.streak + 1 : 1
    return {
      xp: s.xp + xp,
      done: { ...s.done, [id]: (s.done[id] || 0) + 1 },
      words: [...new Set([...s.words, ...words])],
      streak,
      best: Math.max(s.best, streak),
      lastDay: today,
      todayXp: (s.todayDay === today ? s.todayXp : 0) + xp,
      todayDay: today,
    }
  })

export const reset = () => set({ ...fresh, ui: state.ui, goal: state.goal })
