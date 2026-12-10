import type { Course, CourseId, Lesson } from '../types'
import { EN, ALL_LESSONS as EN_LESSONS } from './en'
import { ZH } from './zh'
import { ALL_TOPIC_LESSONS, ALL_ZH_TOPIC_LESSONS } from './topics'

export const COURSES: Record<CourseId, Course> = { en: EN, zh: ZH }
export const LESSONS: Record<CourseId, Lesson[]> = { en: EN_LESSONS, zh: ZH.units.flatMap((u) => u.lessons) }
/** Lessons that teach words: the path, then the topic lessons. */
export const WORD_LESSONS: Record<CourseId, Lesson[]> = { en: [...EN_LESSONS, ...ALL_TOPIC_LESSONS], zh: [...LESSONS.zh, ...ALL_ZH_TOPIC_LESSONS] }
