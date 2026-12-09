import type { Ex, L } from '../types'

/** Helpers for writing exercises with the right answer first; options are mixed in a fixed order per exercise. */

export const l = (tg: string, ru: string): L => ({ tg, ru })

const hash = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

/** The same order every time for the same options, so a lesson always looks the same. */
const mix = (opts: string[]) => {
  let h = hash(opts.join('|'))
  const idx = opts.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0
    const j = h % (i + 1)
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  return { opts: idx.map((i) => opts[i]), ans: idx.indexOf(0) }
}

/** Fill the gap: the first option is right. */
export const fill = (before: string, after: string, opts: string[], tr: L): Ex => ({ k: 'fill', before, after, ...mix(opts), tr })
/** Native sentence, choose the English: the first option is right. */
export const pick = (q: L, opts: string[]): Ex => ({ k: 'pick', q, ...mix(opts) })
/** Someone speaks; choose the reply: the first option is right. */
export const reply = (say: string, tr: L, opts: string[]): Ex => ({ k: 'reply', say, tr, ...mix(opts) })
