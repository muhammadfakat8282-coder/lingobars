import type { CourseId, Ex, L } from './types'
import { COURSES } from './course'
import { levelsOf } from './jump'

/**
 * Practice tests: HSK 1–6 for Chinese, A1–C1 for English. Questions are drawn
 * from the course's own exercises of one level, so every item is hand-made and
 * checked; the test groups them into sections (listening, reading, writing),
 * gives no feedback until the end, and scores each section out of 100.
 */
export type Section = 'listen' | 'read' | 'write'
export type ExamItem = { sec: Section; ex: Ex }
export type Exam = { course: CourseId; level: string; items: ExamItem[]; minutes: number }

export const examLevels = (c: CourseId) => levelsOf(c)
export const SECTION_NAME: Record<Section, { zh: string; en: string; tr: L }> = {
  listen: { zh: '听力', en: 'Listening', tr: { tg: 'Шунидан', ru: 'Аудирование' } },
  read: { zh: '阅读', en: 'Reading', tr: { tg: 'Хондан', ru: 'Чтение' } },
  write: { zh: '书写', en: 'Writing', tr: { tg: 'Навиштан', ru: 'Письмо' } },
}
/** A section's name in the course language, then in the learner's. */
export const secLabel = (sec: Section, c: CourseId, lang: 'tg' | 'ru') => `${SECTION_NAME[sec][c]} ${SECTION_NAME[sec].tr[lang]}`

type Plan = { listen: number; read: number; write: number; minutes: number }
/** Questions per section, and the time limit, by level. HSK 1–2 have no writing part. */
const PLAN: Record<string, Plan> = {
  'HSK 1': { listen: 10, read: 10, write: 0, minutes: 12 },
  'HSK 2': { listen: 12, read: 12, write: 0, minutes: 15 },
  'HSK 3': { listen: 12, read: 12, write: 6, minutes: 22 },
  'HSK 4': { listen: 14, read: 14, write: 8, minutes: 28 },
  'HSK 5': { listen: 16, read: 16, write: 8, minutes: 32 },
  'HSK 6': { listen: 18, read: 18, write: 10, minutes: 40 },
  A1: { listen: 10, read: 10, write: 5, minutes: 15 },
  A2: { listen: 10, read: 12, write: 6, minutes: 18 },
  B1: { listen: 12, read: 12, write: 6, minutes: 20 },
  B2: { listen: 12, read: 14, write: 7, minutes: 24 },
  C1: { listen: 14, read: 14, write: 8, minutes: 28 },
}
export const planOf = (level: string) => PLAN[level]
export const sectionsOf = (level: string): Section[] => (PLAN[level].write ? ['listen', 'read', 'write'] : ['listen', 'read'])
export const maxScore = (level: string) => sectionsOf(level).length * 100
/** A pass is 60% of the total, as in HSK. */
export const passScore = (level: string) => maxScore(level) * 0.6
/** Where the best score is kept: '1'…'4' for HSK (as before), 'A1'… for English. */
export const scoreKey = (level: string) => level.replace('HSK ', '')

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

/** Take n items from the pools in turn, so each kind of question appears. */
const mixFrom = (pools: Ex[][], n: number) => {
  const ps = pools.filter((p) => p.length).map((p) => shuffle(p))
  const out: Ex[] = []
  for (let i = 0; out.length < n && ps.some((p) => p.length); i++) {
    const p = ps[i % ps.length]
    if (p.length) out.push(p.pop()!)
  }
  return out
}

/** Where a test question came from, so a wrong answer can join the learner's mistakes. */
const ORIG = new WeakMap<Ex, Ex>()
const WORD = new WeakMap<Ex, string>()
/** The course exercise a question copies (itself if it is not a copy), and the word a made-up question tests. */
export const sourceOf = (e: Ex) => ({ ex: ORIG.get(e) ?? e, word: WORD.get(e) })

/** Hear a word of the level and choose its meaning; the wrong options are other words of the level. */
const hearWord = (cards: Extract<Ex, { k: 'new' }>[]): Ex[] => {
  const words = cards.filter((c) => !c.en.includes(' ') && !c.en.includes('→'))
  return words.map((w) => {
    const others = shuffle(words.filter((o) => o.tr.tg !== w.tr.tg && o.tr.ru !== w.tr.ru)).slice(0, 2)
    const opts = shuffle([w, ...others])
    const q = { k: 'choose', en: w.en, opts: opts.map((o) => o.tr), ans: opts.indexOf(w), hide: true } as Ex
    WORD.set(q, w.en.toLowerCase())
    return q
  })
}

export const makeExam = (course: CourseId, level: string): Exam => {
  const plan = PLAN[level]
  const all = COURSES[course].units.filter((u) => u.level === level).flatMap((u) => u.lessons.flatMap((l) => l.ex))
  const of = <K extends Ex['k']>(k: K) => all.filter((e): e is Extract<Ex, { k: K }> => e.k === k)
  const hidden = <T extends Ex>(e: T) => {
    const h = { ...e, hide: true as const }
    ORIG.set(h, e)
    return h
  }
  // Listening: hear a word and choose its meaning, hear a line and choose the reply, write down what was heard.
  const words = of('choose').length >= 10 ? of('choose').map(hidden) : hearWord(of('new'))
  const listen = mixFrom([words, of('reply').map(hidden), of('listen')], plan.listen)
  // Reading: fill the gap in a sentence, find the word for a meaning.
  const read = mixFrom([of('fill'), of('pick'), of('fill')], plan.read)
  // Writing: put the words of a sentence in order.
  const write = mixFrom([of('build')], plan.write)
  const items: ExamItem[] = [
    ...listen.map((ex) => ({ sec: 'listen' as const, ex })),
    ...read.map((ex) => ({ sec: 'read' as const, ex })),
    ...write.map((ex) => ({ sec: 'write' as const, ex })),
  ]
  return { course, level, items, minutes: plan.minutes }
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
