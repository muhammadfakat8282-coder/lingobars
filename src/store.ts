import { useSyncExternalStore } from 'react'
import type { CourseId, UiLang } from './types'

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
  /** Spaced repetition: word -> memory box (0 weak … 6 known) and the day it is due. */
  srs: Record<string, Card>
  /** Daily reminder on this device, and its local time (HH:MM). */
  remind: { on: boolean; time: string }
  /** The course being learnt. Progress of every course is kept: lesson ids and word keys never clash. */
  course: CourseId
  /** Show pinyin over Chinese characters. */
  py: boolean
  /** Practice tests: best score by level ('1'…'4' for HSK, 'A1'… for English). */
  exams: Record<string, number>
  /** Wrong answers to practise again: mistake reference -> when it was made (see mistakes.ts). */
  miss: Record<string, number>
  /** When the list of mistakes last changed, for syncing it as a whole. */
  missAt: number
  /** Day of the last mistakes practice (free learners: one a day once the paywall is on). */
  missDay: string
  /** Games: best score by game id. */
  games: Record<string, number>
  /** XP earned each day: day number (see dayNum) -> XP. The last 120 days are kept. */
  hist: Record<string, number>
}

export type Card = { b: number; due: number }

const KEY = 'lingobars:v1'
const fresh: State = { ui: null, goal: 10, xp: 0, done: {}, words: [], streak: 0, best: 0, lastDay: '', todayXp: 0, todayDay: '', srs: {}, remind: { on: false, time: '19:00' }, course: 'en', py: true, exams: {}, miss: {}, missAt: 0, missDay: '', games: {}, hist: {} }

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
/** Days since 1970 in local time: the unit of review due dates. */
export const dayNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5)
const yesterday = () => dayKey(new Date(Date.now() - 864e5))

const load = (): State => {
  try {
    const s = { ...fresh, ...JSON.parse(localStorage.getItem(KEY) || '{}') } as State
    // A streak survives only if the last lesson was today or yesterday.
    if (s.lastDay !== dayKey() && s.lastDay !== yesterday()) s.streak = 0
    if (s.todayDay !== dayKey()) s.todayXp = 0
    // Days before the history existed: today's XP is known.
    if (!Object.keys(s.hist).length && s.todayXp) s.hist = { [dayNum()]: s.todayXp }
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

/** Days until the next review, by box. */
const GAP = [1, 1, 2, 4, 7, 15, 30]
export const MAX_BOX = GAP.length - 1

/** XP, streak and today's goal: shared by lessons and reviews. */
const credit = (s: State, xp: number): Partial<State> => {
  const today = dayKey()
  const d = dayNum()
  const hist: Record<string, number> = {}
  for (const k in s.hist) if (+k > d - 120) hist[k] = s.hist[k]
  hist[d] = (hist[d] || 0) + xp
  const streak = s.lastDay === today ? s.streak : s.lastDay === yesterday() ? s.streak + 1 : 1
  return {
    xp: s.xp + xp,
    streak,
    best: Math.max(s.best, streak),
    lastDay: today,
    todayXp: (s.todayDay === today ? s.todayXp : 0) + xp,
    todayDay: today,
    hist,
  }
}

export const finishLesson = (id: string, xp: number, words: string[]) =>
  set((s) => {
    const srs = { ...s.srs }
    for (const w of words) srs[w] ??= { b: 1, due: dayNum() + 1 }
    return {
      ...credit(s, xp),
      done: { ...s.done, [id]: (s.done[id] || 0) + 1 },
      words: [...new Set([...s.words, ...words])],
      srs,
    }
  })

/** A word known right moves up a box and comes back later; a miss starts it over tomorrow. */
export const finishReview = (xp: number, results: Record<string, boolean>) =>
  set((s) => {
    const srs = { ...s.srs }
    const today = dayNum()
    for (const [w, ok] of Object.entries(results)) {
      const b = ok ? Math.min(MAX_BOX, (srs[w]?.b ?? 1) + 1) : 0
      srs[w] = { b, due: today + GAP[b] }
    }
    return { ...credit(s, xp), srs }
  })

/** A passed placement test: the lessons before the level count as done, their words as met. */
export const placeAt = (ids: string[], words: string[], xp: number) =>
  set((s) => {
    const srs = { ...s.srs }
    for (const w of words) srs[w] ??= { b: 1, due: dayNum() + 1 }
    const done = { ...s.done }
    for (const id of ids) done[id] ||= 1
    return { ...credit(s, xp), done, words: [...new Set([...s.words, ...words])], srs }
  })

/** A finished practice test: XP, and the best score of its level. */
export const finishExam = (level: string, score: number, xp: number) =>
  set((s) => ({ ...credit(s, xp), exams: { ...s.exams, [level]: Math.max(s.exams?.[level] ?? 0, score) } }))

/** A finished game: XP, and the game's best score. */
export const finishGame = (id: string, score: number, xp: number) =>
  set((s) => ({ ...(xp ? credit(s, xp) : {}), games: { ...s.games, [id]: Math.max(s.games?.[id] ?? 0, score) } }))

/** Words learnt before reviews existed have no card yet: treat them as due. */
export const cardOf = (s: State, w: string): Card => s.srs[w] ?? { b: 1, due: 0 }

export const reset = () => set({ ...fresh, ui: state.ui, goal: state.goal, course: state.course })
