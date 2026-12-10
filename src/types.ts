export type UiLang = 'tg' | 'ru'
/** Courses: English and Mandarin Chinese. */
export type CourseId = 'en' | 'zh'

/** Text in each interface language. */
export type L = { tg: string; ru: string }

export type Ex =
  /** A new word or phrase: card with audio. */
  | { k: 'new'; en: string; tr: L; pic?: string; ex?: [string, L] }
  /** A grammar explanation in the learner's own language. */
  | { k: 'tip'; title: L; body: L; examples?: [string, L][] }
  /** Hear/see English, choose the meaning. `hide`: audio only (exam listening). */
  | { k: 'choose'; en: string; opts: L[]; ans: number; hide?: true }
  /** See the meaning, choose the English. */
  | { k: 'pick'; q: L; opts: string[]; ans: number }
  /** Translate into English with a word bank. */
  | { k: 'build'; q: L; ans: string; extra: string[]; alt?: string[] }
  /** Hear English, assemble what was heard. */
  | { k: 'listen'; ans: string; extra: string[]; tr: L }
  /** Say the phrase aloud. */
  | { k: 'speak'; en: string; tr: L }
  /** Match English to meanings. */
  | { k: 'match'; pairs: [string, L][] }
  /** Fill the gap (grammar). */
  | { k: 'fill'; before: string; after: string; opts: string[]; ans: number; tr: L }
  /** Someone speaks to you: choose the fitting reply (a conversation step). */
  | { k: 'reply'; say: string; tr: L; opts: string[]; ans: number; hide?: true }
  /** Read a short text (or dialogue), then answer questions about it. */
  | { k: 'read'; title: string; text: string; tr: L; qs: { q: string; qtr: L; opts: string[]; ans: number }[] }

/** `read`: an optional reading lesson at the end of a unit; it does not block the path. */
export type Lesson = { id: string; title: L; ex: Ex[]; read?: true }
export type Unit = { id: string; title: L; desc: L; level: string; color: string; lessons: Lesson[] }
export type Course = { id: CourseId; name: L; units: Unit[] }

/** What the lesson needs from an exercise when the learner presses Check. */
export type Result = { ok: boolean; solution?: string; noPenalty?: boolean; skip?: boolean }
