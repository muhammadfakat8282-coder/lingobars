import type { CourseId, Ex, Lesson } from './types'
import { COURSES } from './course'

/**
 * Placement ("jump") test: the learner picks a level, answers questions from
 * the levels before it with only a few hearts, and on a pass every earlier
 * lesson counts as done.
 */
export const JUMP_SIZE = 15
export const JUMP_HEARTS = 3
const KINDS = new Set<Ex['k']>(['choose', 'pick', 'fill', 'build', 'listen', 'reply'])

/** The course's levels, in path order ('A1', … or 'HSK 1', …). */
export const levelsOf = (c: CourseId) => [...new Set(COURSES[c].units.map((u) => u.level))]

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

export type Jump = { level: string; lesson: Lesson; ids: string[]; words: string[] }

/** A test for reaching `level`: most questions from the level just before, the rest from older ones. */
export const makeJump = (c: CourseId, level: string): Jump => {
  const levels = levelsOf(c)
  const at = levels.indexOf(level)
  const before = COURSES[c].units.filter((u) => levels.indexOf(u.level) < at)
  const lessons = before.flatMap((u) => u.lessons)
  const exOf = (lv: string) => before.filter((u) => u.level === lv).flatMap((u) => u.lessons.flatMap((l) => l.ex)).filter((e) => KINDS.has(e.k))
  const last = shuffle(exOf(levels[at - 1]))
  const older = shuffle(levels.slice(0, at - 1).flatMap(exOf))
  const nOld = older.length ? Math.round(JUMP_SIZE * 0.35) : 0
  const ex = shuffle([...last.slice(0, JUMP_SIZE - nOld), ...older.slice(0, nOld)])
  return {
    level,
    lesson: { id: 'jump', title: { tg: level, ru: level }, ex },
    ids: lessons.filter((l) => !l.read).map((l) => l.id),
    words: lessons.flatMap((l) => l.ex.flatMap((e) => (e.k === 'new' ? [e.en.toLowerCase()] : []))),
  }
}
