import { useCallback, useEffect, useRef, useState } from 'react'
import type { Result, UiLang } from '../types'
import { t, tr } from '../i18n'
import { sfx } from '../speech'
import { useStore } from '../store'
import { canTakeExam } from '../premium'
import { COURSES } from '../course'
import { SECTION_NAME, examLevels, maxScore, passScore, planOf, promptOf, scoreExam, scoreKey, secLabel, sectionsOf, type Answer, type Exam as ExamT } from '../exam'
import { VIEWS } from '../exercises/views'
import { Close, Gem } from '../components/Icons'
import { Mascot } from '../components/Mascot'
import { Tx } from '../components/Tx'

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** The course's levels: format, best score, start. */
export function ExamHub({ onStart, onBack, onPremium }: { onStart: (level: string) => void; onBack: () => void; onPremium: () => void }) {
  const s = useStore()
  const lang = s.ui!
  return (
    <div className="exam-hub">
      <button className="btn ghost sm back" onClick={onBack}>
        ← {t(lang, 'back')}
      </button>
      <div className="rv-card">
        <Mascot size={86} mood="happy" />
        <div className="rv-tx">
          <h2>{t(lang, s.course === 'zh' ? 'examT' : 'examTEn')}</h2>
          <p>{t(lang, 'examTx')}</p>
        </div>
      </div>
      <div className="exam-levels">
        {examLevels(s.course).map((lv) => {
          const p = planOf(lv)
          const n = p.listen + p.read + p.write
          const best = s.exams?.[scoreKey(lv)]
          const max = maxScore(lv)
          const first = COURSES[s.course].units.find((u) => u.level === lv)?.lessons[0]
          const started = !!first && !!s.done[first.id]
          return (
            <section key={lv} className={`exam-lv ${best !== undefined && best >= passScore(lv) ? 'passed' : ''}`}>
              <header>
                <b>{lv}</b>
                {best !== undefined && (
                  <span className="best">
                    {t(lang, 'bestScore')}: <b>{best}</b>/{max}
                  </span>
                )}
              </header>
              <p className="secs">{sectionsOf(lv).map((sec) => secLabel(sec, s.course, lang)).join(' · ')}</p>
              <p className="meta">
                {n} {t(lang, 'questions')} · {p.minutes} {t(lang, 'minutes')} · {t(lang, 'passMark')}: {passScore(lv)}/{max}
              </p>
              {canTakeExam(s, lv) ? (
                <>
                  {!started && <p className="warn">{t(lang, 'notYet')}</p>}
                  <button className="btn primary sm" onClick={() => onStart(lv)}>
                    {t(lang, 'examStart')}
                  </button>
                </>
              ) : (
                <>
                  <p className="warn">{t(lang, 'examLocked')}</p>
                  <button className="btn primary sm" onClick={onPremium}>
                    {t(lang, 'examRetakePrem')}
                  </button>
                </>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}

/** A running test: no feedback, a clock, skip allowed. */
export function ExamRun({ exam, lang, onExit, onDone }: { exam: ExamT; lang: UiLang; onExit: () => void; onDone: (answers: (Answer | undefined)[], timeUp: boolean) => void }) {
  const [pos, setPos] = useState(0)
  const [left, setLeft] = useState(exam.minutes * 60)
  const [check, setCheckState] = useState<null | (() => Result)>(null)
  const [quitAsk, setQuitAsk] = useState(false)
  const answers = useRef<(Answer | undefined)[]>([])
  const done = useRef(false)
  const setCheck = useCallback((f: (() => Result) | null) => setCheckState(() => f), [])

  const end = useCallback(
    (timeUp: boolean) => {
      if (done.current) return
      done.current = true
      sfx.done()
      onDone(answers.current, timeUp)
    },
    [onDone],
  )

  useEffect(() => {
    const id = setInterval(() => setLeft((x) => x - 1), 1000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    if (left <= 0) end(true)
  }, [left, end])

  const item = exam.items[pos]
  const record = (a: Answer | undefined) => {
    answers.current[pos] = a
    setCheckState(null)
    sfx.tap()
    if (pos + 1 >= exam.items.length) end(false)
    else setPos(pos + 1)
  }
  const next = () => {
    if (!check) return
    const r = check()
    record({ ok: r.ok, solution: r.solution })
  }
  const skip = () => record(undefined)

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !quitAsk) {
        e.preventDefault()
        next()
      }
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  })

  const View = VIEWS[item.ex.k]
  const secIdx = exam.items.filter((it) => it.sec === item.sec)
  const inSec = exam.items.slice(0, pos + 1).filter((it) => it.sec === item.sec).length
  const last = pos + 1 >= exam.items.length
  return (
    <div className="lesson exam">
      <header className="lx-top">
        <button className="icon-btn" onClick={() => setQuitAsk(true)} aria-label={t(lang, 'quit')}>
          <Close size={26} />
        </button>
        <div className="bar" role="progressbar" aria-valuenow={pos} aria-valuemin={0} aria-valuemax={exam.items.length}>
          <i style={{ width: `${Math.max((pos / exam.items.length) * 100, 3)}%` }} />
        </div>
        <span className={`clock ${left <= 60 ? 'low' : ''}`} aria-label={t(lang, 'time')}>
          {mmss(Math.max(left, 0))}
        </span>
      </header>
      <div className="exam-sec">
        <b>{exam.level}</b> · {secLabel(item.sec, exam.course, lang)} · {inSec}/{secIdx.length}
      </div>

      <main className="lx-body" key={pos}>
        <View ex={item.ex} lang={lang} locked={false} setCheck={setCheck} finish={(r: Result) => record({ ok: r.ok, solution: r.solution })} />
      </main>

      <footer className="lx-foot">
        <div className="lx-foot-in">
          <button className="btn ghost skip" onClick={skip}>
            {t(lang, 'skip')}
          </button>
          <button className="btn primary" disabled={!check} onClick={next}>
            {last ? t(lang, 'finish') : t(lang, 'next')}
          </button>
        </div>
      </footer>

      {quitAsk && (
        <div className="modal" onClick={(e) => e.target === e.currentTarget && setQuitAsk(false)}>
          <div className="modal-box">
            <Mascot mood="sad" size={110} />
            <h3>{t(lang, 'examQuitQ')}</h3>
            <p>{t(lang, 'examQuitTx')}</p>
            <button className="btn primary" onClick={() => setQuitAsk(false)}>
              {t(lang, 'stay')}
            </button>
            <button className="btn ghost danger-t" onClick={onExit}>
              {t(lang, 'quit')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/** Score by section, pass or not, and every mistake with its right answer. */
export function ExamResult({ exam, answers, timeUp, xp, lang, onRetry, onBack, onPremium }: { exam: ExamT; answers: (Answer | undefined)[]; timeUp: boolean; xp: number; lang: UiLang; onRetry: () => void; onBack: () => void; onPremium: () => void }) {
  const s = useStore()
  const sc = scoreExam(exam, answers)
  const again = canTakeExam(s, exam.level)
  const wrong = exam.items.map((it, i) => ({ it, a: answers[i] })).filter((x) => !x.a?.ok)
  return (
    <div className="results exam-res">
      <Mascot mood={sc.pass ? 'happy' : 'sad'} size={140} className={sc.pass ? 'hop' : ''} />
      <h1>{t(lang, sc.pass ? 'examPass' : 'examFail')}</h1>
      {timeUp && <p className="warn">{t(lang, 'timeUp')}</p>}
      <p className="ex-total">
        <b>{sc.total}</b> / {sc.max} <small>{t(lang, 'score')}</small>
      </p>
      <p className="muted">
        {t(lang, 'passMark')}: {passScore(exam.level)} · {t(lang, sc.pass ? 'examPassTx' : 'examFailTx')}
      </p>
      <div className="ex-secs">
        {sc.bySec.map((b) => (
          <div key={b.sec} className="ex-secrow">
            <span>{secLabel(b.sec, exam.course, lang)}</span>
            <div className="bar">
              <i style={{ width: `${Math.max(b.score, 2)}%` }} />
            </div>
            <b>{b.score}</b>
            <small>
              {b.right}/{b.of}
            </small>
          </div>
        ))}
      </div>
      <p className="xp-line">
        <Gem size={20} /> +{xp} XP
      </p>
      <section className="ex-mist">
        <h3>{t(lang, 'mistakes')}</h3>
        {wrong.length === 0 ? (
          <p>{t(lang, 'noMistakes')}</p>
        ) : (
          <ul>
            {wrong.map(({ it, a }, i) => (
              <li key={i}>
                <small>{SECTION_NAME[it.sec][exam.course]}</small>
                <span className="q">
                  <Tx s={promptOf(it.ex, lang)} />
                </span>
                <span className="a">{a?.solution ? <Tx s={a.solution} /> : solutionOf(it.ex, lang)}</span>
                {!a && <em>{t(lang, 'skipped')}</em>}
              </li>
            ))}
          </ul>
        )}
      </section>
      <div className="ex-btns">
        <button className="btn primary" onClick={again ? onRetry : onPremium}>
          {t(lang, again ? 'retry' : 'examRetakePrem')}
        </button>
        <button className="btn ghost" onClick={onBack}>
          {t(lang, 'back')}
        </button>
      </div>
    </div>
  )
}

/** The right answer of a skipped question. */
const solutionOf = (ex: ExamT['items'][number]['ex'], lang: UiLang) => {
  switch (ex.k) {
    case 'choose':
      return tr(lang, ex.opts[ex.ans])
    case 'reply':
    case 'pick':
      return <Tx s={ex.opts[ex.ans]} />
    case 'fill':
      return <Tx s={`${ex.before} ${ex.opts[ex.ans]} ${ex.after}`} />
    case 'listen':
    case 'build':
      return <Tx s={ex.ans} />
    default:
      return null
  }
}
