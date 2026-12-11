import type { L } from './types'
import { learnt, VOCABS, type Word } from './review'
import { isZh } from './zh'
import type { State } from './store'

/**
 * Games: quick rounds over the words the learner has met. A new learner, with
 * few words yet, plays with the first words of the course.
 */
export type GameId = 'rain' | 'match' | 'listen'
export const GAMES: { id: GameId; icon: string; name: L; tx: L }[] = [
  {
    id: 'rain',
    icon: '🌧️',
    name: { tg: 'Борони калимаҳо', ru: 'Дождь из слов' },
    tx: { tg: 'Калима меафтад: то ба поён нарасидааст, маънояшро интихоб кунед. Ҳар қадар дуртар, ҳамон қадар тезтар.', ru: 'Слово падает: выберите его значение, пока оно не упало. Чем дальше, тем быстрее.' },
  },
  {
    id: 'match',
    icon: '⏱️',
    name: { tg: 'Ҷуфтҳо бо вақт', ru: 'Пары на время' },
    tx: { tg: '60 сония: ҳар қадар ки метавонед, калимаро бо маънояш ҷуфт кунед.', ru: '60 секунд: соедините как можно больше слов с их значениями.' },
  },
  {
    id: 'listen',
    icon: '🎧',
    name: { tg: 'Гӯш кун ва зан', ru: 'Слушай и жми' },
    tx: { tg: 'Калимаро мешунавед ва маънояшро интихоб мекунед. Се хато — бозӣ тамом.', ru: 'Слушайте слово и выбирайте значение. Три ошибки — конец игры.' },
  },
]

export const LIVES = 3
export const MATCH_SECONDS = 60
/** XP for a round: a little for playing, more for a good score, at most 20. */
export const gameXp = (score: number) => (score ? Math.min(20, 5 + Math.floor(score / 3)) : 0)

const sameTr = (a: L, b: L) => a.tg === b.tg || a.ru === b.ru
/** Short single words and phrases suit a game; arrows (grammar forms) do not. */
const fits = (w: Word) => !w.en.includes('→') && (isZh(w.en) ? w.en.replace(/\s/g, '').length <= 4 : w.en.length <= 18)

export const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

/** The words a game plays with: the learner's own, or the course's first ones while there are few. */
export const gameWords = (s: State): Word[] => {
  const own = learnt(s).filter(fits)
  const pool = own.length >= 12 ? own : [...own, ...VOCABS[s.course].filter(fits).slice(0, 40)]
  const out: Word[] = []
  for (const w of shuffle(pool)) if (!out.some((o) => o.key === w.key || sameTr(o.tr, w.tr))) out.push(w)
  return out
}

/** The right word and n-1 others with different meanings, shuffled. */
export const optionsFor = (w: Word, pool: Word[], n: number) => shuffle([w, ...shuffle(pool.filter((o) => o.key !== w.key && !sameTr(o.tr, w.tr))).slice(0, n - 1)])
