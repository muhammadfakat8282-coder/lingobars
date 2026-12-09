// Text-to-speech, speech recognition and small feedback sounds, all in the browser.

let voice: SpeechSynthesisVoice | null = null
const pickVoice = () => {
  const vs = speechSynthesis.getVoices().filter((v) => v.lang.replace('_', '-').startsWith('en'))
  const pref = ['en-US', 'en-GB']
  voice =
    vs.find((v) => pref.includes(v.lang) && /google|natural|samantha|daniel/i.test(v.name)) ||
    vs.find((v) => pref.includes(v.lang)) ||
    vs[0] ||
    null
}
if ('speechSynthesis' in window) {
  pickVoice()
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice)
}

export const say = (text: string, slow = false) => {
  if (!('speechSynthesis' in window)) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = voice?.lang || 'en-US'
  if (voice) u.voice = voice
  u.rate = slow ? 0.6 : 0.95
  speechSynthesis.speak(u)
}

type Rec = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
  onerror: (e: { error: string }) => void
  onend: () => void
  start: () => void
  stop: () => void
}
const RecCtor = (window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec })
const Ctor = RecCtor.SpeechRecognition || RecCtor.webkitSpeechRecognition
export const canListen = !!Ctor

/** Listens once and resolves with every alternative the recogniser heard. */
export const listen = (): { done: Promise<string[]>; stop: () => void } => {
  if (!Ctor) return { done: Promise.reject(new Error('unsupported')), stop: () => {} }
  const r = new Ctor()
  r.lang = 'en-US'
  r.interimResults = false
  r.maxAlternatives = 5
  const done = new Promise<string[]>((res, rej) => {
    let got: string[] = []
    r.onresult = (e) => {
      const alts = e.results[0]
      got = Array.from({ length: alts.length }, (_, i) => alts[i].transcript)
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
    .replace(/[^a-z0-9' ]+/g, ' ')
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
