import { useEffect, useState } from 'react'
import type { Lesson as LessonT } from './types'
import { t } from './i18n'
import { finishLesson, useStore } from './store'
import { Lesson, type Outcome } from './screens/Lesson'
import { Onboarding, Path, Profile, Results, TopStats } from './screens/Screens'
import { Talk } from './screens/Cloud'
import './cloud'
import { Book, Chat, User } from './components/Icons'

type Tab = 'learn' | 'talk' | 'me'

export default function App() {
  const s = useStore()
  const [tab, setTab] = useState<Tab>('learn')
  const [lesson, setLesson] = useState<LessonT | null>(null)
  const [run, setRun] = useState(0)
  const [outcome, setOutcome] = useState<Outcome | null>(null)

  useEffect(() => {
    document.documentElement.lang = s.ui === 'ru' ? 'ru' : 'tg'
  }, [s.ui])

  if (!s.ui) return <Onboarding />
  const lang = s.ui

  if (outcome)
    return <Results o={outcome} lang={lang} onNext={() => (setOutcome(null), setLesson(null))} />

  if (lesson)
    return (
      <Lesson
        key={run}
        lesson={lesson}
        lang={lang}
        onExit={() => setLesson(null)}
        onRetry={() => setRun((r) => r + 1)}
        onDone={(o) => {
          finishLesson(lesson.id, o.xp, o.words)
          setOutcome(o)
        }}
      />
    )

  const TABS: [Tab, typeof Book, 'tabLearn' | 'tabTalk' | 'tabMe'][] = [
    ['learn', Book, 'tabLearn'],
    ['talk', Chat, 'tabTalk'],
    ['me', User, 'tabMe'],
  ]
  return (
    <div className="shell">
      <nav className="side" aria-label="Lingobars">
        <div className="logo">
          Lingo<span>bars</span>
        </div>
        {TABS.map(([id, I, k]) => (
          <button key={id} aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}>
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
          {tab === 'learn' && <Path onStart={(l) => (setRun((r) => r + 1), setLesson(l))} />}
          {tab === 'talk' && <Talk onAccount={() => setTab('me')} />}
          {tab === 'me' && <Profile />}
        </main>
      </div>
    </div>
  )
}
