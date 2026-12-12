import { useState } from 'react'
import { nWords, t, tr } from '../i18n'
import { cardOf, dayNum, useStore } from '../store'
import { learnt, type Word } from '../review'
import { COURSES } from '../course'
import { levelsOf } from '../jump'
import { scoreKey, maxScore } from '../exam'
import { missOf } from '../mistakes'
import { usePremiumOpen } from '../premium'
import { STATS_PREMIUM } from '../config'
import { Tx } from '../components/Tx'
import { Gem } from '../components/Icons'

const WEEKDAY = { tg: ['Яш', 'Дш', 'Сш', 'Чш', 'Пш', 'Ҷм', 'Шб'], ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'] }

/** Progress in detail: XP of the last 7 days, how well the words are remembered, each level. Premium. */
export function Stats({ onBack, onPremium, onPractice }: { onBack: () => void; onPremium: () => void; onPractice: (ws: Word[]) => void }) {
  const s = useStore()
  const lang = s.ui!
  const open = usePremiumOpen() || !STATS_PREMIUM
  const today = dayNum()
  const xpOn = (d: number) => s.hist?.[d] ?? 0
  const days = Array.from({ length: 7 }, (_, i) => today - 6 + i)
  const week = days.reduce((a, d) => a + xpOn(d), 0)
  const prev = days.reduce((a, d) => a + xpOn(d - 7), 0)
  const top = Math.max(10, ...days.map(xpOn))
  const [hover, setHover] = useState(6)

  const words = learnt(s)
  const box = (w: Word) => cardOf(s, w.key).b
  const mem = [
    { k: 'stNew' as const, n: words.filter((w) => box(w) <= 1).length, c: 'm1' },
    { k: 'stMid' as const, n: words.filter((w) => box(w) >= 2 && box(w) <= 3).length, c: 'm2' },
    { k: 'stStrong' as const, n: words.filter((w) => box(w) >= 4).length, c: 'm3' },
  ]
  const weak = words
    .filter((w) => box(w) <= 1)
    .sort((a, b) => box(a) - box(b) || cardOf(s, a.key).due - cardOf(s, b.key).due)
    .slice(0, 8)

  const course = COURSES[s.course]
  const levels = levelsOf(s.course).map((lv) => {
    const ls = course.units.filter((u) => u.level === lv).flatMap((u) => u.lessons.filter((l) => !l.read))
    const done = ls.filter((l) => s.done[l.id]).length
    return { lv, pct: Math.round((100 * done) / ls.length), exam: s.exams?.[scoreKey(lv)] }
  })
  const date = (d: number) => WEEKDAY[lang][new Date(d * 864e5).getUTCDay()]

  return (
    <div className="stat-page">
      <button className="btn ghost sm back" onClick={onBack}>
        ← {t(lang, 'back')}
      </button>
      <h2 className="w-h">{t(lang, 'statsT')}</h2>
      {!open && (
        <div className="st-lock">
          <Gem size={28} />
          <p>{t(lang, 'stLocked')}</p>
          <button className="btn primary" onClick={onPremium}>
            Premium
          </button>
        </div>
      )}
      <div className={open ? '' : 'st-blur'} aria-hidden={!open}>
        <section className="st-box">
          <div className="st-row">
            <h3>{t(lang, 'stWeek')}</h3>
            <span className="st-sum">
              <b>{week}</b> XP
              {prev > 0 && (
                <small className={week >= prev ? 'up' : 'down'}>
                  {week >= prev ? '▲' : '▼'} {Math.abs(Math.round(((week - prev) / prev) * 100))}% · {t(lang, 'stPrev')}
                </small>
              )}
            </span>
          </div>
          <div className="xp-chart" role="img" aria-label={days.map((d) => `${date(d)} ${xpOn(d)} XP`).join(', ')}>
            {days.map((d, i) => (
              <button key={d} className={`xp-col ${hover === i ? 'on' : ''}`} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setHover(i)} tabIndex={open ? 0 : -1}>
                <span className="xp-val">{hover === i ? xpOn(d) : ''}</span>
                <span className="xp-bar" style={{ height: `${(xpOn(d) / top) * 100}%` }} />
                <small>{date(d)}</small>
              </button>
            ))}
          </div>
          <p className="st-note">
            {t(lang, 'stGoal')}: {s.goal * 2} XP
          </p>
        </section>

        <section className="st-box">
          <h3>{t(lang, 'stMem')}</h3>
          {words.length ? (
            <>
              <div className="mem-bar">
                {mem.map((m) => m.n > 0 && <span key={m.k} className={m.c} style={{ flexGrow: m.n }} title={`${t(lang, m.k)}: ${m.n}`} />)}
              </div>
              <ul className="mem-legend">
                {mem.map((m) => (
                  <li key={m.k}>
                    <i className={m.c} /> {t(lang, m.k)} <b>{m.n}</b>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="st-note">{t(lang, 'wordsEmpty')}</p>
          )}
          {weak.length > 0 && (
            <>
              <h4>{t(lang, 'stWeak')}</h4>
              <div className="weak-list">
                {weak.map((w) => (
                  <span key={w.key} className="weak">
                    <Tx s={w.en} /> <small>{tr(lang, w.tr)}</small>
                  </span>
                ))}
              </div>
              <button className="btn primary sm" disabled={!open} onClick={() => onPractice(weak)}>
                {t(lang, 'practice')} · {weak.length} {nWords(lang, weak.length)}
              </button>
            </>
          )}
          {missOf(s).length > 0 && (
            <p className="st-note">
              {t(lang, 'missT')}: <b>{missOf(s).length}</b>
            </p>
          )}
        </section>

        <section className="st-box">
          <h3>{t(lang, 'stLevels')}</h3>
          <ul className="lv-list">
            {levels.map((l) => (
              <li key={l.lv}>
                <span className="lv-name">{l.lv}</span>
                <span className="lv-track">
                  <span style={{ width: `${l.pct}%` }} />
                </span>
                <b>{l.pct}%</b>
                {l.exam !== undefined && (
                  <small className="lv-exam">
                    🏆 {l.exam}/{maxScore(l.lv)}
                  </small>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

/** The way to the stats from the profile. */
export function StatsCard({ onOpen }: { onOpen: () => void }) {
  const s = useStore()
  const lang = s.ui!
  const open = usePremiumOpen() || !STATS_PREMIUM
  return (
    <button className="prem-card stats-card" onClick={onOpen}>
      <span aria-hidden="true" className="sc-ic">
        📊
      </span>
      <span>
        <b>{t(lang, 'statsT')}</b>
        <small>{t(lang, 'statsCard')}</small>
      </span>
      {open ? <i aria-hidden="true">›</i> : <Gem size={22} />}
    </button>
  )
}
