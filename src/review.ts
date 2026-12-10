import type { Ex, L, Lesson } from './types'
import type { CourseId } from './types'
import { WORD_LESSONS } from './course'
import { HSK_WORDS } from './course/zh_hsk'
import { cardOf, dayNum, type State } from './store'

export type Word = { key: string; en: string; tr: L; pic?: string }

/** Every word and phrase a course teaches, in course order. Keys match State.words. */
const vocabOf = (c: CourseId): Word[] => {
  const seen = new Map<string, Word>()
  for (const l of WORD_LESSONS[c])
    for (const e of l.ex)
      if (e.k === 'new' && !seen.has(e.en.toLowerCase())) seen.set(e.en.toLowerCase(), { key: e.en.toLowerCase(), en: e.en, tr: e.tr, pic: e.pic })
  return [...seen.values()]
}
export const VOCABS: Record<CourseId, Word[]> = { en: vocabOf('en'), zh: vocabOf('zh') }
let VOCAB = VOCABS.en
const BY_KEY = new Map([...VOCABS.en, ...VOCABS.zh].map((w) => [w.key, w]))

/** Words of the course being learnt that the learner has met. */
export const learnt = (s: State) => {
  const met = new Set(s.words)
  return VOCABS[s.course].filter((w) => met.has(w.key))
}
export const dueWords = (s: State) => learnt(s).filter((w) => cardOf(s, w.key).due <= dayNum())

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

const isPhrase = (w: Word) => w.en.includes(' ')
const plain = (s: string) => s.replace(/[.,!?…，。！？、；：]/g, '').trim()
const sameTr = (a: L, b: L) => a.tg === b.tg || a.ru === b.ru

/** Words the learner has met: wrong options come from these first, so they are real choices. */
let known = new Set<string>()

/** Wrong options of the same kind (word or phrase) with a different meaning. */
const others = (w: Word, n = 2) => {
  const pool = VOCAB.filter((o) => o.key !== w.key && isPhrase(o) === isPhrase(w) && !sameTr(o.tr, w.tr) && !o.en.includes('→'))
  const ordered = [...shuffle(pool.filter((o) => known.has(o.key))), ...shuffle(pool.filter((o) => !known.has(o.key)))]
  const out: Word[] = []
  for (const o of ordered) if (out.length < n && !out.some((x) => sameTr(x.tr, o.tr))) out.push(o)
  return out
}

export const REVIEW_SIZE = 8

/** Due words first, then the weakest, then the oldest. */
export const pickWords = (s: State, n = REVIEW_SIZE) =>
  shuffle(learnt(s))
    .map((w) => ({ w, c: cardOf(s, w.key) }))
    .sort((a, b) => Number(b.c.due <= dayNum()) - Number(a.c.due <= dayNum()) || a.c.b - b.c.b || a.c.due - b.c.due)
    .slice(0, n)
    .map((x) => x.w)

/**
 * A lesson made of the chosen words: each word gets one exercise, the type
 * rotating between meaning → English, English → meaning and listening.
 * `keys[i]` is the word exercise i tests (null for the closing match).
 */
export const makeReview = (words: Word[], met: string[] = [], course: CourseId = 'en'): { lesson: Lesson; keys: (string | null)[] } => {
  known = new Set(met)
  VOCAB = VOCABS[course]
  const ex: Ex[] = []
  const keys: (string | null)[] = []
  shuffle(words).forEach((w, i) => {
    const kind = w.en.includes('→') ? i % 2 : i % 3
    if (kind === 0) {
      const opts = shuffle([w, ...others(w)])
      ex.push({ k: 'choose', en: w.en, opts: opts.map((o) => o.tr), ans: opts.indexOf(w) })
    } else if (kind === 1) {
      const opts = shuffle([w, ...others(w)])
      ex.push({ k: 'pick', q: w.tr, opts: opts.map((o) => o.en), ans: opts.indexOf(w) })
    } else {
      const ans = plain(w.en)
      const mine = new Set(ans.toLowerCase().split(' '))
      const extra = shuffle(others(w, 6).flatMap((o) => plain(o.en).split(' ')))
        .filter((t) => !mine.has(t.toLowerCase()))
        .filter((t, j, a) => a.indexOf(t) === j)
        .slice(0, 3)
      ex.push({ k: 'listen', ans, extra, tr: w.tr })
    }
    keys.push(w.key)
  })
  // A closing match over the single words, when there are enough of them.
  const singles = words
    .filter((w) => !isPhrase(w) && !w.en.includes('→'))
    .filter((w, i, a) => a.findIndex((o) => sameTr(o.tr, w.tr)) === i)
    .slice(0, 5)
  if (singles.length >= 4) {
    ex.push({ k: 'match', pairs: singles.map((w) => [w.en, w.tr]) })
    keys.push(null)
  }
  return { lesson: { id: 'review', title: { tg: 'Такрор', ru: 'Повторение' }, ex }, keys }
}

export const wordOf = (key: string) => BY_KEY.get(key)

/** Two list words the course teaches under another form. */
const HSK_ALIAS: Record<string, string> = { 面条儿: '面条', 游: '游泳' }
/** Every word of an HSK level, in list order, with the course's card for it (meaning, picture). */
export const hskWords = (level: number): Word[] =>
  HSK_WORDS[level].flatMap((h) => {
    const w = BY_KEY.get(h) ?? BY_KEY.get(HSK_ALIAS[h] ?? '')
    return w ? [{ ...w, key: w.key, en: h }] : []
  })
