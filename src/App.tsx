import { useEffect, useRef, useState } from 'react'
import type { Lesson as LessonT } from './types'
import { t } from './i18n'
import { finishExam, finishLesson, finishReview, getState, placeAt, useStore } from './store'
import { makeReview, pickWords, type Word } from './review'
import { markActive } from './reminder'
import { Words } from './screens/Words'
import { Lesson, type Outcome } from './screens/Lesson'
import { Onboarding, Path, Profile, Results, TopStats } from './screens/Screens'
import { ExamHub, ExamResult, ExamRun } from './screens/Exam'
import { makeExam, scoreExam, scoreKey, sourceOf, type Answer, type Exam } from './exam'
import { JUMP_HEARTS, makeJump, type Jump } from './jump'
import { Stories, StoryReader } from './screens/Stories'
import { PAYWALL_ON } from './config'
import { Premium } from './screens/Premium'
import { Stats } from './screens/Stats'
import { refreshPremium, usePremiumOpen } from './premium'
import { addMisses, finishMisses, lessonRef, makeMisses, refOfEx, wordRef } from './mistakes'
import type { Story } from './course/stories'
import './cloud'
import { Book, Cards, Pad, Scroll, User } from './components/Icons'
import { GameRun, Games } from './screens/Games'
import type { GameId } from './games'

type Tab = 'learn' | 'words' | 'stories' | 'games' | 'me'

export default function App() {
  const s = useStore()
  const premOpen = usePremiumOpen()
  const [tab, setTab] = useState<Tab>('learn')
  const [lesson, setLesson] = useState<LessonT | null>(null)
  const [run, setRun] = useState(0)
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [story, setStory] = useState<Story | null>(null)
  const [game, setGame] = useState<GameId | null>(null)
  const [stats, setStats] = useState(false)
  // HSK practice tests (Chinese course): the level list, a running test, its result.
  const [hub, setHub] = useState(false)
  const [exam, setExam] = useState<Exam | null>(null)
  const [examEnd, setExamEnd] = useState<{ answers: (Answer | undefined)[]; timeUp: boolean; xp: number } | null>(null)
  // The Premium page, opened from the profile or from a test that needs Premium to retake.
  // ?premium=1 (the link in our emails) opens the Premium page. Back from Alif's payment form (?paid=…):
  // open it too and check a few times until the payment lands.
  const [prem, setPrem] = useState(() => {
    const q = new URLSearchParams(location.search)
    if (q.has('premium')) history.replaceState(null, '', location.pathname)
    return PAYWALL_ON && (q.has('paid') || q.has('premium'))
  })
  const [checking, setChecking] = useState<'wait' | 'late' | undefined>(() => (new URLSearchParams(location.search).has('paid') ? 'wait' : undefined))
  useEffect(() => {
    if (checking !== 'wait') return
    history.replaceState(null, '', location.pathname)
    let n = 0
    const id = setInterval(() => {
      refreshPremium()
      if (++n >= 20) (clearInterval(id), setChecking('late'))
    }, 3000)
    return () => clearInterval(id)
  }, [checking])
  // During a review: which word each exercise tests, and how each word went (first answer counts).
  const review = useRef<{ keys: (string | null)[]; results: Record<string, boolean> } | null>(null)

  // The words of the last practice chosen from a list, so Retry practises the same words.
  const chosen = useRef<Word[] | null>(null)
  // During a mistakes practice: which mistake each exercise is, and how each went (first answer counts).
  const misses = useRef<{ refs: (string | null)[]; results: Record<string, boolean> } | null>(null)
  const startMisses = () => {
    setJump(null)
    review.current = null
    const { lesson, refs } = makeMisses()
    if (!lesson.ex.length) return
    misses.current = { refs, results: {} }
    setRun((r) => r + 1)
    setLesson(lesson)
  }
  const startReview = (words?: Word[]) => {
    setJump(null)
    misses.current = null
    const st = getState()
    chosen.current = words ?? null
    const { lesson, keys } = makeReview(words ?? pickWords(st), st.words, st.course)
    review.current = { keys, results: {} }
    setRun((r) => r + 1)
    setLesson(lesson)
  }
  // A placement test in progress: the level it leads to and what a pass unlocks.
  const [jump, setJump] = useState<Jump | null>(null)
  const startJump = (level: string) => {
    review.current = null
    misses.current = null
    const j = makeJump(getState().course, level)
    setJump(j)
    setRun((r) => r + 1)
    setLesson(j.lesson)
  }
  const startLesson = (l: LessonT) => {
    setJump(null)
    review.current = null
    misses.current = null
    setRun((r) => r + 1)
    setLesson(l)
  }

  useEffect(() => {
    document.documentElement.lang = s.ui === 'ru' ? 'ru' : 'tg'
  }, [s.ui])

  if (!s.ui) return <Onboarding />
  const lang = s.ui

  if (outcome)
    return <Results o={outcome} lang={lang} onNext={() => (setOutcome(null), setLesson(null), setStory(null))} />

  if (exam && examEnd)
    return (
      <ExamResult
        exam={exam}
        lang={lang}
        {...examEnd}
        onRetry={() => (setExamEnd(null), setExam(makeExam(exam.course, exam.level)))}
        onBack={() => (setExamEnd(null), setExam(null))}
        onPremium={() => (setExamEnd(null), setExam(null), setPrem(true))}
      />
    )

  if (exam)
    return (
      <ExamRun
        key={exam.items.map((i) => i.ex.k).join() + exam.level + run}
        exam={exam}
        lang={lang}
        onExit={() => setExam(null)}
        onDone={(answers, timeUp) => {
          const sc = scoreExam(exam, answers)
          const xp = 10 + (sc.pass ? 10 : 0)
          finishExam(scoreKey(exam.level), sc.total, xp)
          addMisses(
            exam.items.map((it, i) => {
              if (answers[i]?.ok !== false) return null
              const src = sourceOf(it.ex)
              return src.word ? wordRef(src.word) : refOfEx(src.ex)
            }),
          )
          markActive()
          setExamEnd({ answers, timeUp, xp })
        }}
      />
    )

  if (game) return <GameRun id={game} lang={lang} onExit={() => setGame(null)} />

  if (story)
    return (
      <StoryReader
        key={story.id}
        story={story}
        lang={lang}
        onExit={() => setStory(null)}
        onDone={(o) => {
          finishLesson(story.id, o.xp, o.words)
          markActive()
          setOutcome(o)
        }}
      />
    )

  if (lesson)
    return (
      <Lesson
        key={run}
        lesson={lesson}
        lang={lang}
        onExit={() => setLesson(null)}
        hearts={jump ? JUMP_HEARTS : PAYWALL_ON && premOpen ? Infinity : undefined}
        onPremium={jump || !PAYWALL_ON ? undefined : () => (setLesson(null), setPrem(true))}
        once={!!jump}
        onRetry={() => (jump ? startJump(jump.level) : misses.current ? startMisses() : review.current ? startReview(chosen.current ?? undefined) : setRun((r) => r + 1))}
        onAnswer={(src, ok) => {
          if (misses.current) {
            const r = misses.current.refs[src]
            if (r && misses.current.results[r] !== false) misses.current.results[r] = ok
            return
          }
          if (review.current) {
            const k = review.current.keys[src]
            if (k && review.current.results[k] !== false) review.current.results[k] = ok
            if (k && !ok) addMisses([wordRef(k)])
            return
          }
          if (!ok) addMisses([jump ? refOfEx(lesson.ex[src]) : lessonRef(lesson.id, src)])
        }}
        onDone={(o) => {
          if (jump) {
            placeAt(jump.ids, jump.words, 20)
            o = { ...o, xp: 20, words: [], jump: jump.level }
            setJump(null)
          } else if (misses.current) {
            const res = misses.current.results
            finishMisses(res)
            // Words fixed here move up in their review boxes too.
            const words = Object.fromEntries(Object.entries(res).flatMap(([r, ok]) => (r.startsWith('W:') ? [[r.slice(2), ok]] : [])))
            finishReview(o.xp, words)
            misses.current = null
          } else if (review.current) finishReview(o.xp, review.current.results)
          else finishLesson(lesson.id, o.xp, o.words)
          markActive()
          setOutcome(o)
        }}
      />
    )

  type TabDef = [Tab, typeof Book, 'tabLearn' | 'tabWords' | 'tabStories' | 'tabGames' | 'tabMe']
  const ALL_TABS: TabDef[] = [
    ['learn', Book, 'tabLearn'],
    ['words', Cards, 'tabWords'],
    ['stories', Scroll, 'tabStories'],
    ['games', Pad, 'tabGames'],
    ['me', User, 'tabMe'],
  ]
  const TABS = ALL_TABS
  const view: Tab = tab
  return (
    <div className="shell">
      <nav className="side" aria-label="Lingobars">
        <div className="logo">
          Lingo<span>bars</span>
        </div>
        {TABS.map(([id, I, k]) => (
          <button key={id} aria-current={view === id ? 'page' : undefined} onClick={() => (setTab(id), setHub(false), setPrem(false), setStats(false))}>
            <I size={26} />
            <span>{t(lang, k)}</span>
          </button>
        ))}
      </nav>
      <div className="main">
        <header className="top">
          <TopStats />
        </header>
        <main className="content">
          {prem && <Premium checking={checking} onBack={() => (setPrem(false), setChecking(undefined))} />}
          {!prem && view === 'learn' && (hub ? <ExamHub onStart={(lv) => (setRun((r) => r + 1), setExam(makeExam(s.course, lv)))} onBack={() => setHub(false)} onPremium={() => setPrem(true)} /> : <Path onStart={startLesson} onReview={() => startReview()} onExam={() => setHub(true)} onJump={startJump} onMistakes={startMisses} />)}
          {!prem && view === 'words' && <Words onPractice={() => startReview()} onStart={startLesson} onPracticeWords={startReview} onMistakes={startMisses} onPremium={() => setPrem(true)} />}
          {!prem && view === 'games' && <Games onPlay={setGame} />}
          {!prem && view === 'stories' && <Stories onOpen={setStory} onPremium={() => setPrem(true)} />}
          {!prem && view === 'me' && (stats ? <Stats onBack={() => setStats(false)} onPremium={() => setPrem(true)} onPractice={startReview} /> : <Profile onPremium={() => setPrem(true)} onStats={() => setStats(true)} />)}
        </main>
      </div>
    </div>
  )
}
