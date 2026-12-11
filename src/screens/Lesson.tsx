import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Ex, Lesson as LessonT, Result, UiLang } from '../types'
import { t } from '../i18n'
import { sfx } from '../speech'
import { VIEWS } from '../exercises/views'
import { Check, Close, Heart } from '../components/Icons'
import { Mascot } from '../components/Mascot'
import { Tx } from '../components/Tx'

const HEARTS = 5
const PASSIVE = new Set<Ex['k']>(['new', 'tip'])
const SELF_DONE = new Set<Ex['k']>(['match', 'speak'])

export type Outcome = { xp: number; accuracy: number; seconds: number; words: string[]; story?: true; jump?: string }

type Item = { uid: number; src: number; ex: Ex }


/** `hearts`: how many mistakes end the lesson (Infinity: never). `once`: a wrong answer does not come back (tests). */
export function Lesson({ lesson, lang, onExit, onRetry, onDone, onAnswer, hearts: maxHearts = HEARTS, once = false, onPremium }: { lesson: LessonT; lang: UiLang; onExit: () => void; onRetry: () => void; onDone: (o: Outcome) => void; onAnswer?: (src: number, ok: boolean) => void; hearts?: number; once?: boolean; onPremium?: () => void }) {
  const uid = useRef(0)
  const [queue, setQueue] = useState<Item[]>(() => lesson.ex.map((ex, src) => ({ uid: uid.current++, src, ex })))
  const [pos, setPos] = useState(0)
  const [hearts, setHearts] = useState(maxHearts)
  const [fb, setFb] = useState<null | { ok: boolean; solution?: string; praise: string }>(null)
  const [check, setCheckState] = useState<null | (() => Result)>(null)
  const [cleared, setCleared] = useState<Set<number>>(new Set())
  const [quitAsk, setQuitAsk] = useState(false)
  const [combo, setCombo] = useState(0)
  const stats = useRef({ right: 0, wrong: 0, start: Date.now() })

  const item = queue[pos]
  const kind = item?.ex.k
  const passive = kind ? PASSIVE.has(kind) : false
  const setCheck = useCallback((f: (() => Result) | null) => setCheckState(() => f), [])

  const praise = useMemo(() => [t(lang, 'correct'), t(lang, 'correct2'), t(lang, 'correct3')], [lang])

  const apply = useCallback(
    (r: Result) => {
      if (!item) return
      if (r.skip) {
        setCleared((c) => new Set(c).add(item.src))
        return advance()
      }
      onAnswer?.(item.src, r.ok)
      if (r.ok) {
        sfx.ok()
        stats.current.right++
        setCombo((c) => c + 1)
        setCleared((c) => new Set(c).add(item.src))
      } else {
        sfx.bad()
        if (!r.noPenalty) {
          stats.current.wrong++
          setHearts((h) => h - 1)
        }
        setCombo(0)
        // The same exercise comes back at the end, so it is learnt, not skipped.
        if (r.noPenalty || once) setCleared((c) => new Set(c).add(item.src))
        else setQueue((q) => [...q, { uid: uid.current++, src: item.src, ex: item.ex }])
      }
      setFb({ ok: r.ok, solution: r.solution, praise: praise[Math.floor(Math.random() * praise.length)] })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item, praise],
  )

  const advance = () => {
    setFb(null)
    setCheckState(null)
    if (hearts <= 0) return
    const next = pos + 1
    if (next >= queue.length) {
      sfx.done()
      const { right, wrong, start } = stats.current
      const accuracy = right + wrong ? Math.round((right / (right + wrong)) * 100) : 100
      onDone({
        xp: 10 + (wrong === 0 ? 5 : 0),
        accuracy,
        seconds: Math.round((Date.now() - start) / 1000),
        words: lesson.ex.flatMap((e) => (e.k === 'new' ? [e.en.toLowerCase()] : [])),
      })
    } else setPos(next)
  }

  const primary = () => {
    if (fb) return advance()
    if (passive) {
      setCleared((c) => new Set(c).add(item.src))
      return advance()
    }
    if (check) apply(check())
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !quitAsk) {
        e.preventDefault()
        primary()
      }
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  })

  const progress = cleared.size / lesson.ex.length
  const View = item ? VIEWS[item.ex.k] : null
  const canPress = !!fb || passive || (!!check && !SELF_DONE.has(kind!))

  return (
    <div className="lesson">
      <header className="lx-top">
        <button className="icon-btn" onClick={() => setQuitAsk(true)} aria-label={t(lang, 'quit')}>
          <Close size={26} />
        </button>
        <div className="bar" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ width: `${Math.max(progress * 100, 3)}%` }} />
          {combo >= 3 && <span className="combo">×{combo}</span>}
        </div>
        <span className={`hearts ${fb && !fb.ok ? 'hit' : ''}`}>
          <Heart size={26} /> {Number.isFinite(hearts) ? hearts : '∞'}
        </span>
      </header>

      <main className="lx-body" key={item?.uid}>
        {View && <View ex={item.ex} lang={lang} locked={!!fb} setCheck={setCheck} finish={apply} />}
      </main>

      <footer className={`lx-foot ${fb ? (fb.ok ? 'ok' : 'no') : ''}`}>
        <div className="lx-foot-in">
          {fb && (
            <div className="fb" role="status">
              <span className="fb-ic">{fb.ok ? <Check size={30} /> : <Close size={28} />}</span>
              <div>
                <b>{fb.ok ? fb.praise : t(lang, 'wrong')}</b>
                {!fb.ok && fb.solution && (
                  <span className="sol">
                    <Tx s={fb.solution} />
                  </span>
                )}
              </div>
            </div>
          )}
          {(!SELF_DONE.has(kind!) || fb) && (
            <button className={`btn primary ${fb && !fb.ok ? 'danger' : ''}`} disabled={!canPress} onClick={primary}>
              {fb || passive ? (kind === 'tip' && !fb ? t(lang, 'gotIt') : t(lang, 'next')) : t(lang, 'check')}
            </button>
          )}
        </div>
      </footer>

      {hearts <= 0 && !fb && (
        <div className="modal">
          <div className="modal-box">
            <Mascot mood="sad" size={110} />
            <h3>{t(lang, 'noHearts')}</h3>
            <p>{t(lang, 'noHeartsTx')}</p>
            <button className="btn primary" onClick={onRetry}>
              {t(lang, 'retry')}
            </button>
            {onPremium && (
              <button className="btn ghost" onClick={onPremium}>
                💎 {t(lang, 'heartsPrem')}
              </button>
            )}
            <button className="btn ghost" onClick={onExit}>
              {t(lang, 'quit')}
            </button>
          </div>
        </div>
      )}
      {quitAsk && (
        <div className="modal" onClick={(e) => e.target === e.currentTarget && setQuitAsk(false)}>
          <div className="modal-box">
            <Mascot mood="sad" size={110} />
            <h3>{t(lang, 'quitQ')}</h3>
            <p>{t(lang, 'quitTx')}</p>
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
