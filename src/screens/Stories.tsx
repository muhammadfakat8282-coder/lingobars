import { useEffect, useRef, useState } from 'react'
import type { UiLang } from '../types'
import { t, tr } from '../i18n'
import { say, sfx } from '../speech'
import { useStore } from '../store'
import { isQuiz, STORIES, type Story } from '../course/stories'
import { ZH_STORIES } from '../course/zh_stories'
import { Tx } from '../components/Tx'
import { Check, Close, Gem, Speaker } from '../components/Icons'
import { usePremiumOpen } from '../premium'
import { STORIES_PREMIUM } from '../config'
import { Mascot } from '../components/Mascot'
import type { Outcome } from './Lesson'

/** The picture at the top of a story: Bars in front of the story's colours and things. */
function Cover({ story, lang, small }: { story: Story; lang: UiLang; small?: boolean }) {
  return (
    <div className={`st-cover ${small ? 'small' : ''}`} style={{ background: `linear-gradient(135deg, ${story.colors[0]}, ${story.colors[1]})` }}>
      <Mascot size={small ? 64 : 112} mood="happy" className="st-bars" />
      <span className="st-props" aria-hidden="true">
        {story.props.split(' ').map((g, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.4}s` }}>
            {g}
          </span>
        ))}
      </span>
      {!small && <h2>{tr(lang, story.title)}</h2>}
    </div>
  )
}

/** The list of stories, grouped by level. */
export function Stories({ onOpen, onPremium }: { onOpen: (s: Story) => void; onPremium: () => void }) {
  const s = useStore()
  const premOpen = usePremiumOpen()
  const lang = s.ui!
  const list = s.course === 'zh' ? ZH_STORIES : STORIES
  const levels = [...new Set(list.map((x) => x.level))]
  return (
    <div className="stories">
      <h2 className="w-h">{t(lang, 'storiesT')}</h2>
      <p className="w-sub">{t(lang, 'storiesTx')}</p>
      {levels.map((lv) => (
        <section key={lv} className="tp-level">
          <h3>{lv}</h3>
          <div className="st-grid">
            {list.filter((x) => x.level === lv).map((x, i) => {
              // With STORIES_PREMIUM: the first story of each level is free, the rest need Premium (stories already read stay open).
              const locked = STORIES_PREMIUM && i > 0 && !premOpen && !s.done[x.id]
              return (
                <button key={x.id} className={`st-card ${s.done[x.id] ? 'done' : ''} ${locked ? 'locked' : ''}`} onClick={() => (locked ? onPremium() : onOpen(x))}>
                  <Cover story={x} lang={lang} small />
                  <b>{tr(lang, x.title)}</b>
                  {locked ? (
                    <small className="st-prem">
                      <Gem size={16} /> Premium
                    </small>
                  ) : s.done[x.id] ? (
                    <small className="st-done">
                      <Check size={16} /> {t(lang, 'storyRead')}
                    </small>
                  ) : (
                    <small>+15 XP</small>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

/** Reading a story: one line at a time, each read aloud, with questions on the way. */
export function StoryReader({ story, lang, onExit, onDone }: { story: Story; lang: UiLang; onExit: () => void; onDone: (o: Outcome) => void }) {
  const [shown, setShown] = useState(1)
  const [showTr, setShowTr] = useState(true)
  const [wrong, setWrong] = useState<Record<number, number[]>>({})
  const [solved, setSolved] = useState<Record<number, boolean>>({})
  const start = useRef(Date.now())
  const end = useRef<HTMLDivElement>(null)
  const steps = story.steps
  const cur = steps[shown - 1]
  const blocked = isQuiz(cur) && !solved[shown - 1]
  const last = shown >= steps.length

  useEffect(() => {
    if (!isQuiz(cur)) say(cur.en)
    end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }, [shown, cur])

  const next = () => {
    if (blocked) return
    if (!last) return setShown((n) => n + 1)
    sfx.done()
    const quizzes = steps.flatMap((x, i) => (isQuiz(x) ? [i] : []))
    const firstTry = quizzes.filter((i) => !wrong[i]?.length).length
    onDone({
      xp: 10 + (firstTry === quizzes.length ? 5 : 0),
      accuracy: quizzes.length ? Math.round((firstTry / quizzes.length) * 100) : 100,
      seconds: Math.round((Date.now() - start.current) / 1000),
      words: [],
      story: true,
    })
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        next()
      }
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  })

  const answer = (i: number, o: number) => {
    const q = steps[i]
    if (!isQuiz(q) || solved[i]) return
    if (o === q.ans) {
      sfx.ok()
      setSolved((s) => ({ ...s, [i]: true }))
    } else {
      sfx.bad()
      setWrong((w) => ({ ...w, [i]: [...(w[i] ?? []), o] }))
    }
  }

  return (
    <div className="lesson story">
      <header className="lx-top">
        <button className="icon-btn" onClick={onExit} aria-label={t(lang, 'quit')}>
          <Close size={26} />
        </button>
        <div className="bar" role="progressbar" aria-valuenow={Math.round((shown / steps.length) * 100)} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ width: `${(shown / steps.length) * 100}%` }} />
        </div>
        <button className={`rd-tr ${showTr ? 'on' : ''}`} onClick={() => setShowTr((v) => !v)} aria-pressed={showTr}>
          {t(lang, 'showTr')}
        </button>
      </header>

      <main className="lx-body st-body">
        <Cover story={story} lang={lang} />
        {steps.slice(0, shown).map((x, i) =>
          isQuiz(x) ? (
            <div key={i} className={`st-quiz ${solved[i] ? 'ok' : ''}`}>
              <b>
                <Tx s={x.q} />
              </b>
              {showTr && <small>{tr(lang, x.qtr)}</small>}
              <div className="rd-opts">
                {x.opts.map((o, oi) => {
                  const st = solved[i] && oi === x.ans ? 'ok' : wrong[i]?.includes(oi) ? 'bad' : ''
                  return (
                    <button key={oi} className={`chip ${st}`} disabled={solved[i] || wrong[i]?.includes(oi)} onClick={() => answer(i, oi)}>
                      <Tx s={o} />
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <button key={i} className={`st-line ${x.who ? 'said' : ''} ${i === shown - 1 ? 'new' : ''}`} onClick={() => say(x.en)}>
              {x.who && <span className="st-who">{tr(lang, x.who)}</span>}
              <span className="st-en">
                <Tx s={x.en} /> <Speaker size={18} className="st-spk" />
              </span>
              {showTr && <span className="st-tr">{tr(lang, x.tr)}</span>}
            </button>
          ),
        )}
        <div ref={end} />
      </main>

      <footer className="lx-foot">
        <div className="lx-foot-in">
          {blocked && <span className="st-hint">{t(lang, 'storyQ')}</span>}
          <button className="btn primary" disabled={blocked} onClick={next}>
            {last ? t(lang, 'storyEnd') : t(lang, 'next')}
          </button>
        </div>
      </footer>
    </div>
  )
}
