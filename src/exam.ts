import type { Ex, L } from './types'
import { COURSES } from './course'

/**
 * HSK practice test. Questions are drawn from the course's own exercises of
 * one HSK level, so every item is hand-made and checked; the test mixes them
 * into the real exam's sections, gives no feedback until the end, and scores
 * each section out of 100 as HSK does.
 */
export type Section = 'listen' | 'read' | 'write'
export type ExamItem = { sec: Section; ex: Ex }
export type Exam = { level: number; items: ExamItem[]; minutes: number }

export const EXAM_LEVELS = [1, 2, 3, 4] as const
export const SECTION_NAME: Record<Section, { zh: string; tr: L }> = {
  listen: { zh: '听力', tr: { tg: 'Шунидан', ru: 'Аудирование' } },
  read: { zh: '阅读', tr: { tg: 'Хондан', ru: 'Чтение' } },
  write: { zh: '书写', tr: { tg: 'Навиштан', ru: 'Письмо' } },
}

/** Questions per section, and the time limit, by level. HSK 1–2 have no writing part. */
const PLAN: Record<number, { listen: number; read: number; write: number; minutes: number }> = {
  1: { listen: 10, read: 10, write: 0, minutes: 12 },
  2: { listen: 12, read: 12, write: 0, minutes: 15 },
  3: { listen: 12, read: 12, write: 6, minutes: 22 },
  4: { listen: 14, read: 14, write: 8, minutes: 28 },
}
export const planOf = (level: number) => PLAN[level]
export const sectionsOf = (level: number): Section[] => (PLAN[level].write ? ['listen', 'read', 'write'] : ['listen', 'read'])
export const maxScore = (level: number) => sectionsOf(level).length * 100
/** HSK passes at 60% of the total. */
export const passScore = (level: number) => maxScore(level) * 0.6

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

const poolOf = (level: number) => COURSES.zh.units.filter((u) => u.level === `HSK ${level}`).flatMap((u) => u.lessons.flatMap((l) => l.ex))

/** Take n items from the pools in turn, so each kind of question appears. */
const mixFrom = (pools: Ex[][], n: number) => {
  const ps = pools.map((p) => shuffle(p))
  const out: Ex[] = []
  for (let i = 0; out.length < n && ps.some((p) => p.length); i++) {
    const p = ps[i % ps.length]
    if (p.length) out.push(p.pop()!)
  }
  return out
}

export const makeExam = (level: number): Exam => {
  const plan = PLAN[level]
  const all = poolOf(level)
  const of = <K extends Ex['k']>(k: K) => all.filter((e): e is Extract<Ex, { k: K }> => e.k === k)
  // Listening: hear a word and choose its meaning, hear a line and choose the reply, write down what was heard.
  const listen = mixFrom(
    [of('choose').map((e) => ({ ...e, hide: true as const })), of('reply').map((e) => ({ ...e, hide: true as const })), of('listen')],
    plan.listen,
  )
  // Reading: fill the gap in a sentence, find the word for a meaning.
  const read = mixFrom([of('fill'), of('pick'), of('fill')], plan.read)
  // Writing: put the words of a sentence in order.
  const write = mixFrom([of('build')], plan.write)
  const items: ExamItem[] = [
    ...listen.map((ex) => ({ sec: 'listen' as const, ex })),
    ...read.map((ex) => ({ sec: 'read' as const, ex })),
    ...write.map((ex) => ({ sec: 'write' as const, ex })),
  ]
  return { level, items, minutes: plan.minutes }
}

/** One answer: right or wrong, with what to show in the review of mistakes. */
export type Answer = { ok: boolean; solution?: string }

export type ExamScore = { total: number; max: number; pass: boolean; bySec: { sec: Section; score: number; right: number; of: number }[] }

/** Each section out of 100; unanswered questions count as wrong. */
export const scoreExam = (exam: Exam, answers: (Answer | undefined)[]): ExamScore => {
  const bySec = sectionsOf(exam.level).map((sec) => {
    const idx = exam.items.flatMap((it, i) => (it.sec === sec ? [i] : []))
    const right = idx.filter((i) => answers[i]?.ok).length
    return { sec, right, of: idx.length, score: idx.length ? Math.round((100 * right) / idx.length) : 0 }
  })
  const total = bySec.reduce((a, b) => a + b.score, 0)
  return { total, max: maxScore(exam.level), pass: total >= passScore(exam.level), bySec }
}

/** The question as a short line for the review of mistakes. */
export const promptOf = (ex: Ex, lang: 'tg' | 'ru'): string => {
  switch (ex.k) {
    case 'choose':
      return ex.en
    case 'reply':
      return ex.say
    case 'listen':
      return ex.tr[lang]
    case 'fill':
      return `${ex.before} ___ ${ex.after}`
    case 'pick':
    case 'build':
      return ex.q[lang]
    default:
      return ''
  }
}
