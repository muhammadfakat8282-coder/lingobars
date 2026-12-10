// Chinese text: pinyin over the characters, and the tone changes of 一 and 不.
// Course sentences are written with a space between words ("我 是 学生。"): word tiles come
// from those spaces and pinyin is looked up per word; on screen the spaces are not shown.
import { PY } from './course/zh_py'

export const HAN = /[㐀-鿿]/
export const isZh = (s: string) => HAN.test(s)

/** Pinyin of single characters, taken from the words they appear in (first reading wins).
 *  The 儿 of 哪儿 is written "r": it joins the syllable before it (nǎr). */
const CHAR: Record<string, string> = {}
for (const [w, p] of Object.entries(PY)) {
  const ps = p.split(' ')
  ;[...w].forEach((c, i) => (CHAR[c] ??= ps[i]))
}

export type Seg = { ch: string; py?: string }

const TONE: Record<string, number> = {}
'āēīōūǖ'.split('').forEach((c) => (TONE[c] = 1))
'áéíóúǘ'.split('').forEach((c) => (TONE[c] = 2))
'ǎěǐǒǔǚ'.split('').forEach((c) => (TONE[c] = 3))
'àèìòùǜ'.split('').forEach((c) => (TONE[c] = 4))
/** 1–4, or 0 for the neutral tone. */
export const toneOf = (py: string) => {
  for (const c of py) if (TONE[c]) return TONE[c]
  return 0
}
/** The syllable without its tone mark: "hǎo" → "hao". */
export const bare = (py: string) => py.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v')

/** Characters of a sentence with their pinyin; other characters (punctuation, digits) as they are. */
export const annotate = (s: string): Seg[] => {
  const out: Seg[] = []
  for (const tok of s.split(/\s+/).filter(Boolean)) {
    const han = [...tok].filter((c) => HAN.test(c)).join('')
    const known = PY[han]?.split(' ')
    let k = 0
    for (const ch of tok) {
      if (HAN.test(ch)) out.push({ ch, py: known?.[k++] ?? CHAR[ch] })
      else out.push({ ch })
    }
  }
  // Tone changes, as textbooks print them: 不 before a 4th tone is bú; 一 is yí before a 4th tone and
  // yì before the others, but stays yī in numbers, dates and ordinals (十一, 一月, 第一).
  const han = out.filter((x) => x.py)
  han.forEach((x, i) => {
    const next = han[i + 1]
    const prev = han[i - 1]
    if (x.ch === '不' && x.py === 'bù' && next && toneOf(next.py!) === 4) x.py = 'bú'
    if (x.ch === '一' && x.py === 'yī' && next) {
      if (prev && '第十百千零'.includes(prev.ch)) return
      if ('月号日年点零一二三四五六七八九十百千万'.includes(next.ch)) return
      x.py = toneOf(next.py!) === 4 ? 'yí' : 'yì'
    }
  })
  return out
}

/** A sentence for the speech engine: no spaces between Chinese words. */
export const spoken = (s: string) => (isZh(s) ? s.replace(/\s+/g, '') : s)

/** Chinese text as one line of pinyin: "nǐ hǎo". */
export const pinyinLine = (s: string) =>
  annotate(s)
    .map((x) => x.py ?? '')
    .filter(Boolean)
    .join(' ')
    .replace(/ r\b/g, 'r')

/** The toneless syllable of a character the course knows (for telling a tone slip from a wrong word). */
export const syllable = (ch: string) => CHAR[ch]
