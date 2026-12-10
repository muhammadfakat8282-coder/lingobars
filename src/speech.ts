// Text-to-speech, speech recognition and small feedback sounds, all in the browser.

import { HAN, bare, isZh, spoken, syllable, toneOf } from './zh'

let voice: SpeechSynthesisVoice | null = null
let zhVoice: SpeechSynthesisVoice | null = null
const pickVoice = () => {
  const all = speechSynthesis.getVoices().map((v) => ({ v, lang: v.lang.replace('_', '-') }))
  const vs = all.filter((x) => x.lang.startsWith('en')).map((x) => x.v)
  const pref = ['en-US', 'en-GB']
  voice =
    vs.find((v) => pref.includes(v.lang) && /google|natural|samantha|daniel/i.test(v.name)) ||
    vs.find((v) => pref.includes(v.lang)) ||
    vs[0] ||
    null
  // Mandarin as spoken in mainland China; Cantonese (zh-HK) would read the characters differently.
  const zs = all.filter((x) => /^(zh-CN|zh-Hans|cmn)/i.test(x.lang) || (x.lang === 'zh' && !/hong|canton|粤/i.test(x.v.name))).map((x) => x.v)
  zhVoice = zs.find((v) => /google|natural|tingting|xiaoxiao|yunxi/i.test(v.name)) || zs[0] || null
}
if ('speechSynthesis' in window) {
  pickVoice()
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice)
}

export const say = (text: string, slow = false) => {
  if (!('speechSynthesis' in window)) return
  speechSynthesis.cancel()
  const zh = isZh(text)
  const u = new SpeechSynthesisUtterance(spoken(text))
  const v = zh ? zhVoice : voice
  u.lang = v?.lang || (zh ? 'zh-CN' : 'en-US')
  if (v) u.voice = v
  u.rate = slow ? (zh ? 0.55 : 0.6) : zh ? 0.85 : 0.95
  speechSynthesis.speak(u)
}

type Rec = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }> }) => void
  onerror: (e: { error: string }) => void
  onend: () => void
  start: () => void
  stop: () => void
}
const RecCtor = (window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec })
const Ctor = RecCtor.SpeechRecognition || RecCtor.webkitSpeechRecognition
export const canListen = !!Ctor

/** Listens once and resolves with every alternative the recogniser heard; `onPartial` shows the words live. */
export const listen = (onPartial?: (text: string) => void, lang = 'en-US'): { done: Promise<string[]>; stop: () => void } => {
  if (!Ctor) return { done: Promise.reject(new Error('unsupported')), stop: () => {} }
  const r = new Ctor()
  r.lang = lang
  r.interimResults = !!onPartial
  r.maxAlternatives = 5
  const done = new Promise<string[]>((res, rej) => {
    let got: string[] = []
    r.onresult = (e) => {
      const rs = Array.from({ length: e.results.length }, (_, i) => e.results[i])
      onPartial?.(rs.map((x) => x[0].transcript).join(' '))
      const fin = rs.filter((x) => x.isFinal !== false)
      const last = fin[fin.length - 1]
      if (last) got = Array.from({ length: last.length }, (_, i) => last[i].transcript)
    }
    r.onerror = (e) => rej(new Error(e.error))
    r.onend = () => res(got)
  })
  r.start()
  return { done, stop: () => r.stop() }
}

export const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9'\u3400-\u9fff ]+/g, ' ')
    .split(' ')
    .filter(Boolean)

const NUM: Record<string, string> = { '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten' }

/** Share of the target words the learner said, in order (0..1). */
export const speechScore = (target: string, heard: string) => {
  const t = words(target)
  const h = words(heard).map((w) => NUM[w] || w)
  // longest common subsequence: rewards the right words in the right order
  const dp = Array.from({ length: t.length + 1 }, () => new Array(h.length + 1).fill(0))
  for (let i = 1; i <= t.length; i++)
    for (let j = 1; j <= h.length; j++)
      dp[i][j] = t[i - 1] === h[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
  return t.length ? dp[t.length][h.length] / t.length : 0
}

let ac: AudioContext | null = null
const tone = (freqs: number[], dur = 0.12, type: OscillatorType = 'sine') => {
  try {
    ac ||= new AudioContext()
    let at = ac.currentTime
    for (const f of freqs) {
      const o = ac.createOscillator()
      const g = ac.createGain()
      o.type = type
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, at)
      g.gain.exponentialRampToValueAtTime(0.18, at + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
      o.connect(g).connect(ac.destination)
      o.start(at)
      o.stop(at + dur)
      at += dur * 0.8
    }
  } catch {
    /* no audio: fine */
  }
}
export const sfx = {
  ok: () => tone([660, 880, 1175]),
  bad: () => (tone([220, 180], 0.16, 'triangle'), navigator.vibrate?.(120)),
  done: () => tone([523, 659, 784, 1047], 0.16),
  tap: () => tone([440], 0.04),
}

// ---------------------------------------------------------------------------
// Pronunciation check, word by word.
// The browser recogniser only gives text, so a word counts as well said when the recogniser
// understood it. "close" means it heard a similar-sounding word: the sound needs work.

const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ')
const TENS = ' ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')
const numWords = (n: number): string => {
  if (n < 20) return ONES[n]
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '')
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numWords(n % 100) : '')
  if (n < 10000) return numWords(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + numWords(n % 1000) : '')
  return String(n)
}

const CONTR: [RegExp, string][] = [
  [/^can't$/, 'can not'], [/^cannot$/, 'can not'], [/^won't$/, 'will not'], [/^let's$/, 'let us'], [/^i'm$/, 'i am'],
  [/n't$/, ' not'], [/'re$/, ' are'], [/'ll$/, ' will'], [/'ve$/, ' have'], [/'d$/, ' would'],
  [/^(it|that|what|there|here|he|she|who|where|how)'s$/, '$1 is'], [/'s$/, 's'], [/'/g, ''],
]

/** Words that sound the same: the recogniser cannot tell them apart, so neither do we. */
const HOMO: Record<string, string> = Object.fromEntries(
  'to:too,two|there:their|for:four|no:know|right:write|here:hear|see:sea|son:sun|one:won|by:buy,bye|eight:ate|meet:meat|week:weak|our:hour|where:wear|hole:whole|new:knew|flower:flour|male:mail|pair:pear|road:rode|peace:piece|tale:tail|wait:weight|ok:okay|mr:mister|mrs:missus|dr:doctor|blue:blew|red:read|grate:great|be:bee|i:eye|not:knot|so:sew|way:weigh|which:witch|would:wood'
    .split('|')
    .flatMap((g) => {
      const [k, rest] = g.split(':')
      return rest.split(',').map((v) => [v, k])
    }),
)

/** A spoken word as comparable tokens: "I'm" → i am, "20" → twenty, "full-time" → full time. */
const norm = (raw: string): string[] =>
  raw
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[-–—/]/g, ' ')
    .replace(/[^a-z0-9' ]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .flatMap((w) => (/^\d+$/.test(w) ? numWords(+w).split(' ') : CONTR.reduce((a, [re, to]) => a.replace(re, to), w).split(' ')))
    .filter(Boolean)
    .map((w) => HOMO[w] || w)

const lev = (a: string, b: string) => {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0]
    d[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = d[j]
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return d[b.length]
}
/** Rough sound shape: the letters our learners most often blur (th/t, w/v, doubled letters, vowels). */
const shape = (w: string) => {
  const k = w.replace(/th/g, 't').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/w/g, 'v').replace(/([a-z])\1+/g, '$1')
  return k[0] + k.slice(1).replace(/[aeiouy]/g, '')
}
const sim = (a: string, b: string) => {
  if (a === b) return 1
  if (Math.min(a.length, b.length) < 3) return 0
  if (shape(a) === shape(b)) return 0.6
  // th is said as t, s, z, f or d by most of our learners: "think" → "sink" is close, not wrong
  if (a.includes('th') && ['t', 's', 'z', 'f', 'd'].some((x) => a.replace(/th/g, x) === b)) return 0.6
  return 1 - lev(a, b) / Math.max(a.length, b.length) >= 0.7 ? 0.6 : 0
}

/** Best word-to-word alignment of what was said against the target (weighted LCS). */
const align = (t: string[], h: string[]) => {
  const f = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0))
  for (let i = 1; i <= t.length; i++)
    for (let j = 1; j <= h.length; j++) f[i][j] = Math.max(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1] + sim(t[i - 1], h[j - 1]))
  const got = t.map(() => ({ c: 0, said: '' }))
  for (let i = t.length, j = h.length; i > 0 && j > 0; ) {
    const s = sim(t[i - 1], h[j - 1])
    if (s > 0 && f[i][j] === f[i - 1][j - 1] + s) (got[i - 1] = { c: s, said: h[j - 1] }), i--, j--
    else if (f[i][j] === f[i - 1][j]) i--
    else j--
  }
  return got
}

export type WordMark = { text: string; state: 'ok' | 'close' | 'miss'; said?: string }
export type Assessment = { score: number; words: WordMark[]; heard: string }

/** Marks every word of the target: said well, said almost (sounded like another word), or not heard. */
export const assess = (target: string, alts: string[]): Assessment => {
  if (isZh(target)) return assessZh(target, alts)
  const shown = target.split(/\s+/).filter((w) => norm(w).length)
  const owner: number[] = []
  const toks = shown.flatMap((w, i) => norm(w).map((x) => (owner.push(i), x)))
  const runs = (alts.length ? alts : ['']).map((a) => ({ a, got: align(toks, norm(a)) }))
  const total = (g: { c: number }[]) => g.reduce((n, x) => n + x.c, 0)
  const best = runs.reduce((m, r) => (total(r.got) > total(m.got) ? r : m), runs[0])
  // A word the recogniser offered in any alternative was understood: take the best credit per word.
  const credit = toks.map((_, k) => Math.max(...runs.map((r) => r.got[k].c)))
  const words: WordMark[] = shown.map((text, i) => {
    const ks = toks.map((_, k) => k).filter((k) => owner[k] === i)
    const c = Math.min(...ks.map((k) => credit[k]))
    const said = ks.map((k) => best.got[k].said).filter(Boolean).join(' ')
    return { text, state: c === 1 ? 'ok' : c > 0 ? 'close' : 'miss', said: c < 1 && said ? said : undefined }
  })
  return { score: toks.length ? credit.reduce((a, b) => a + b, 0) / toks.length : 0, words, heard: best.a }
}

export type TipKey = 'tipTone' | 'tipTh' | 'tipW' | 'tipNg' | 'tipH' | 'tipR' | 'tipEe' | 'tipEnd' | 'tipSlow'
/** The sound a Tajik or Russian speaker most likely got wrong in this word. */
export const tipFor = (word: string): TipKey => {
  if (isZh(word)) return 'tipTone'
  const w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (w.includes('th')) return 'tipTh'
  if (/(^|[^aeo])w[aeiouy]/.test(w)) return 'tipW'
  if (w.endsWith('ng')) return 'tipNg'
  if (w.startsWith('h')) return 'tipH'
  if (/ee|ea|ie/.test(w)) return 'tipEe'
  if (/(ed|ts|st|nd|ks|ps|ds|ld|lt|nt|ft|pt|ct|sk)$/.test(w)) return 'tipEnd'
  if (w.includes('r')) return 'tipR'
  return 'tipSlow'
}

// ---------------------------------------------------------------------------
// Chinese: the recogniser writes characters, so compare character by character.
// The same syllable with another tone (妈 for 马) is "close": the tone needs work.
// Characters that sound exactly alike (他/她/它, 在/再) count as said.

const ZH_DIGIT = '零一二三四五六七八九'
const zhNum = (n: number): string => {
  if (n < 10) return ZH_DIGIT[n]
  if (n < 100) return (n >= 20 ? ZH_DIGIT[Math.floor(n / 10)] : '') + '十' + (n % 10 ? ZH_DIGIT[n % 10] : '')
  if (n < 1000) return ZH_DIGIT[Math.floor(n / 100)] + '百' + (n % 100 ? (n % 100 < 10 ? '零' : '') + (n % 100 < 20 && n % 100 >= 10 ? '一' : '') + zhNum(n % 100) : '')
  return String(n)
}
const zhChars = (s: string) => [...s.replace(/\d+/g, (d) => zhNum(+d)).replace(/两/g, '二')].filter((c) => HAN.test(c))
const zhSim = (a: string, b: string) => {
  if (a === b) return 1
  const pa = syllable(a)
  const pb = syllable(b)
  if (!pa || !pb || bare(pa) !== bare(pb)) return 0
  return toneOf(pa) === toneOf(pb) ? 1 : 0.6
}
const zhAlign = (t: string[], h: string[]) => {
  const f = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0))
  for (let i = 1; i <= t.length; i++)
    for (let j = 1; j <= h.length; j++) f[i][j] = Math.max(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1] + zhSim(t[i - 1], h[j - 1]))
  const got = t.map(() => ({ c: 0, said: '' }))
  for (let i = t.length, j = h.length; i > 0 && j > 0; ) {
    const s = zhSim(t[i - 1], h[j - 1])
    if (s > 0 && f[i][j] === f[i - 1][j - 1] + s) (got[i - 1] = { c: s, said: h[j - 1] }), i--, j--
    else if (f[i][j] === f[i - 1][j]) i--
    else j--
  }
  return got
}
const assessZh = (target: string, alts: string[]): Assessment => {
  // Target words are the course's space-separated words; 两 is heard as 二 by some recognisers.
  const shown = target.split(/\s+/).filter((w) => zhChars(w).length)
  const owner: number[] = []
  const toks = shown.flatMap((w, i) => zhChars(w).map((x) => (owner.push(i), x)))
  const runs = (alts.length ? alts : ['']).map((a) => ({ a, got: zhAlign(toks, zhChars(a)) }))
  const total = (g: { c: number }[]) => g.reduce((n, x) => n + x.c, 0)
  const best = runs.reduce((m, r) => (total(r.got) > total(m.got) ? r : m), runs[0])
  const credit = toks.map((_, k) => Math.max(...runs.map((r) => r.got[k].c)))
  const words: WordMark[] = shown.map((text, i) => {
    const ks = toks.map((_, k) => k).filter((k) => owner[k] === i)
    const c = Math.min(...ks.map((k) => credit[k]))
    const said = ks.map((k) => best.got[k].said).join('')
    return { text, state: c === 1 ? 'ok' : c > 0 ? 'close' : 'miss', said: c < 1 && said ? said : undefined }
  })
  return { score: toks.length ? credit.reduce((a, b) => a + b, 0) / toks.length : 0, words, heard: best.a }
}
