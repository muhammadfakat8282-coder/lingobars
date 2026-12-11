import type { CourseId, Ex, Lesson } from './types'
import { WORD_LESSONS } from './course'
import { makeReview, VOCABS, wordOf } from './review'
import { dayKey, getState, set, type State } from './store'
import { PAYWALL_ON } from './config'

/**
 * "My mistakes": every exercise the learner got wrong is kept, and can be
 * practised again until it is answered right. A mistake is kept as a reference:
 * `L:<lesson id>:<index>` for an exercise of a lesson, `W:<word key>` for a word
 * missed in a review. Wrong exercises of placement and practice tests are found
 * by the course exercise they were taken from.
 */
const KINDS = new Set<Ex['k']>(['choose', 'pick', 'build', 'listen', 'fill', 'reply'])
/** Mistakes kept at most; the oldest go first. */
const MAX = 300
export const MISS_SIZE = 10

const BY_ID = new Map<string, Lesson>()
const REF = new Map<Ex, string>()
const COURSE_OF = new Map<string, CourseId>()
for (const c of ['en', 'zh'] as CourseId[])
  for (const l of WORD_LESSONS[c]) {
    BY_ID.set(l.id, l)
    COURSE_OF.set(l.id, c)
    l.ex.forEach((e, i) => KINDS.has(e.k) && !REF.has(e) && REF.set(e, `L:${l.id}:${i}`))
  }

/** The reference of a course exercise (null for kinds not kept). */
export const refOfEx = (e: Ex) => REF.get(e) ?? null
export const lessonRef = (lessonId: string, i: number) => {
  const e = BY_ID.get(lessonId)?.ex[i]
  return e && KINDS.has(e.k) ? `L:${lessonId}:${i}` : null
}
export const wordRef = (key: string) => `W:${key}`

const exOf = (ref: string): Ex | undefined => {
  const m = /^L:(.+):(\d+)$/.exec(ref)
  return m ? BY_ID.get(m[1])?.ex[+m[2]] : undefined
}
const courseOf = (ref: string): CourseId | undefined => {
  if (ref.startsWith('W:')) {
    const k = ref.slice(2)
    return VOCABS.zh.some((w) => w.key === k) ? 'zh' : VOCABS.en.some((w) => w.key === k) ? 'en' : undefined
  }
  return COURSE_OF.get(/^L:(.+):\d+$/.exec(ref)?.[1] ?? '')
}

/** Mistakes of the course being learnt, the latest first. */
export const missOf = (s: State) =>
  Object.entries(s.miss || {})
    .filter(([r]) => courseOf(r) === s.course && (r.startsWith('W:') ? !!wordOf(r.slice(2)) : !!exOf(r)))
    .sort((a, b) => b[1] - a[1])
    .map(([r]) => r)

/** Wrong answers: added (or moved to the front). */
export const addMisses = (refs: (string | null | undefined)[]) => {
  const add = refs.filter((r): r is string => !!r)
  if (!add.length) return
  set((s) => {
    const now = Date.now()
    const miss = { ...s.miss }
    add.forEach((r, i) => (miss[r] = now + i))
    const keep = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, MAX)
    return { miss: Object.fromEntries(keep), missAt: now }
  })
}

/** After a mistakes practice: what was answered right at the first try is fixed and leaves the list. */
export const finishMisses = (results: Record<string, boolean>) =>
  set((s) => {
    const miss = { ...s.miss }
    const now = Date.now()
    for (const [r, ok] of Object.entries(results)) if (ok) delete miss[r]
    return { miss, missAt: now, ...(PAYWALL_ON ? { missDay: dayKey() } : {}) }
  })

/** Free learners practise their mistakes once a day; Premium (or no paywall yet) as often as wanted. */
export const canPracticeMisses = (s: State, premium: boolean) => !PAYWALL_ON || premium || s.missDay !== dayKey()

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

/** A lesson of the latest mistakes. `refs[i]`: the mistake exercise i practises. */
export const makeMisses = (): { lesson: Lesson; refs: (string | null)[] } => {
  const s = getState()
  const pick = missOf(s).slice(0, MISS_SIZE)
  const words = pick.filter((r) => r.startsWith('W:')).map((r) => wordOf(r.slice(2))!)
  const items: { ex: Ex; ref: string | null }[] = pick.filter((r) => r.startsWith('L:')).map((r) => ({ ex: exOf(r)!, ref: r }))
  if (words.length) {
    const rv = makeReview(words, s.words, s.course)
    rv.lesson.ex.forEach((ex, i) => rv.keys[i] && items.push({ ex, ref: wordRef(rv.keys[i]!) }))
  }
  const mixed = shuffle(items)
  return {
    lesson: { id: 'mistakes', title: { tg: 'Хатоҳои ман', ru: 'Мои ошибки' }, ex: mixed.map((x) => x.ex) },
    refs: mixed.map((x) => x.ref),
  }
}

/** Cloud sync: the list changed last on the device or on the server wins as a whole, so fixed mistakes stay fixed. */
export const mergeMiss = (s: State, r?: { miss?: State['miss']; missAt?: number }) =>
  r?.miss && (r.missAt ?? 0) > (s.missAt ?? 0) ? { miss: r.miss, missAt: r.missAt } : {}
