import { useMemo, useState } from 'react'
import { nMiss, nWords, t, tr } from '../i18n'
import { cardOf, MAX_BOX, useStore } from '../store'
import { dueWords, hskWords, learnt, type Word } from '../review'
import { TOPICS, TOPIC_LESSONS, ZH_TOPICS, ZH_TOPIC_LESSONS } from '../course/topics'
import type { Lesson } from '../types'
import { say } from '../speech'
import { Mascot } from '../components/Mascot'
import { Gem, Speaker } from '../components/Icons'
import { canPracticeMisses, missOf } from '../mistakes'
import { usePremium } from '../premium'
import { Tx } from '../components/Tx'
import { pinyinLine } from '../zh'

type Filter = 'all' | 'weak' | 'known'

/** How well a word is remembered, as 0–4 filled bars. */
const level = (b: number) => Math.round((Math.min(b, MAX_BOX) / MAX_BOX) * 4)

export function Words({ onPractice, onStart, onPracticeWords, onMistakes, onPremium }: { onPractice: () => void; onStart: (l: Lesson) => void; onPracticeWords: (ws: Word[]) => void; onMistakes: () => void; onPremium: () => void }) {
  const s = useStore()
  const lang = s.ui!
  const [q, setQ] = useState('')
  const [f, setF] = useState<Filter>('all')
  const all = useMemo(() => learnt(s), [s])
  const due = useMemo(() => dueWords(s).length, [s])
  const topics = s.course === 'zh' ? ZH_TOPICS : TOPICS
  const lessonsOf = s.course === 'zh' ? ZH_TOPIC_LESSONS : TOPIC_LESSONS

  const list = all.filter((w) => {
    const b = cardOf(s, w.key).b
    if (f === 'weak' && b > 1) return false
    if (f === 'known' && b < 4) return false
    const needle = q.trim().toLowerCase()
    const py = s.course === 'zh' ? pinyinLine(w.en).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '') : ''
    return !needle || w.en.toLowerCase().includes(needle) || tr(lang, w.tr).toLowerCase().includes(needle) || (!!py && py.includes(needle.replace(/ /g, '')))
  })

  return (
    <div className="words">
      <div className="rv-card">
        <Mascot size={88} mood={due ? 'talk' : 'happy'} />
        <div className="rv-tx">
          <h2>{t(lang, 'review')}</h2>
          <p>{all.length ? (due ? t(lang, 'reviewTx') : t(lang, 'allFresh')) : t(lang, 'wordsEmpty')}</p>
          <div className="rv-nums">
            <span>
              <b>{all.length}</b> {nWords(lang, all.length)}
            </span>
            {due > 0 && (
              <span className="due">
                <b>{due}</b> {nWords(lang, due)} {t(lang, 'dueNow')}
              </span>
            )}
          </div>
          <button className="btn primary" disabled={all.length < 4} onClick={onPractice}>
            {t(lang, 'practice')}
          </button>
          {all.length > 0 && all.length < 4 && <small className="muted">{t(lang, 'needMore')}</small>}
        </div>
      </div>

      <MissCard onMistakes={onMistakes} onPremium={onPremium} />

      {s.course === 'zh' && <HskLists onPractice={onPracticeWords} />}

      <h2 className="w-h">{t(lang, 'topics')}</h2>
      <p className="w-sub">{t(lang, 'topicsTx')}</p>
      {[...new Set(topics.map((tp) => tp.level))].map((lv) => (
        <section key={lv} className="tp-level">
          <h3>{lv}</h3>
          <div className="tp-grid">
            {topics.filter((tp) => tp.level === lv).map((tp) => {
              const ls = lessonsOf[tp.id]
              const done = ls.filter((x) => s.done[x.id]).length
              // The next new lesson; once all are done, any lesson again for practice.
              const next = () => ls.find((x) => !s.done[x.id]) ?? ls[Math.floor(Math.random() * ls.length)]
              return (
                <button key={tp.id} className={`tp ${done === ls.length ? 'full' : ''}`} style={{ '--u': tp.color } as React.CSSProperties} onClick={() => onStart(next())}>
                  <span className="tp-pic">{tp.pic}</span>
                  <b>{tr(lang, tp.title)}</b>
                  <small>
                    {tp.words.length} {nWords(lang, tp.words.length)} · {done}/{ls.length}
                  </small>
                  <span className="tp-bar" aria-hidden="true">
                    <i style={{ width: `${(done / ls.length) * 100}%` }} />
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      ))}

      {all.length > 0 && (
        <>
          <h2 className="w-h">{t(lang, 'myWords')}</h2>
          <div className="w-tools">
            <input className="w-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(lang, 'search')} aria-label={t(lang, 'search')} />
            <div className="seg" role="tablist">
              {(['all', 'weak', 'known'] as Filter[]).map((k) => (
                <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)}>
                  {t(lang, k === 'all' ? 'fAll' : k === 'weak' ? 'fWeak' : 'fKnown')}
                </button>
              ))}
            </div>
          </div>
          <ul className="w-list">
            {list.map((w) => {
              const lv = level(cardOf(s, w.key).b)
              return (
                <li key={w.key}>
                  <span className="w-pic">{w.pic || '•'}</span>
                  <span className="w-main">
                    <b>
                      <Tx s={w.en} />
                    </b>
                    <small>{tr(lang, w.tr)}</small>
                  </span>
                  <span className={`w-meter l${lv}`} aria-label={`${lv}/4`}>
                    {[1, 2, 3, 4].map((i) => (
                      <i key={i} className={i <= lv ? 'on' : ''} />
                    ))}
                  </span>
                  <button className="say" onClick={() => say(w.en)} aria-label="Play">
                    <Speaker size={22} />
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </div>
  )
}

const PAGE = 60
const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

/** The full word list of each HSK level: what is learnt, what is still ahead. */
function HskLists({ onPractice }: { onPractice: (ws: Word[]) => void }) {
  const s = useStore()
  const lang = s.ui!
  const [lv, setLv] = useState(1)
  const [q, setQ] = useState('')
  const [n, setN] = useState(PAGE)
  const words = useMemo(() => hskWords(lv), [lv])
  const met = useMemo(() => new Set(s.words), [s.words])
  const known = words.filter((w) => met.has(w.key)).length
  const needle = q.trim().toLowerCase()
  const list = needle
    ? words.filter((w) => w.en.includes(needle) || tr(lang, w.tr).toLowerCase().includes(needle) || pinyinLine(w.en).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '').includes(needle.replace(/ /g, '')))
    : words
  // Practice: the weakest words already met first, then new ones of the level.
  const practice = () => {
    const seen = words.filter((w) => met.has(w.key)).sort((a, b) => cardOf(s, a.key).b - cardOf(s, b.key).b)
    const pick = [...shuffle(seen.slice(0, 16)).slice(0, 8)]
    for (const w of shuffle(words.filter((w) => !met.has(w.key)))) if (pick.length < 8) pick.push(w)
    onPractice(pick)
  }
  return (
    <section className="hsk-lists">
      <h2 className="w-h">{t(lang, 'hskLists')}</h2>
      <p className="w-sub">{t(lang, 'hskListsTx')}</p>
      <div className="seg" role="tablist">
        {[1, 2, 3, 4, 5, 6].map((k) => (
          <button key={k} role="tab" aria-selected={lv === k} onClick={() => (setLv(k), setN(PAGE), setQ(''))}>
            HSK {k}
          </button>
        ))}
      </div>
      <div className="hsk-sum">
        <span>
          <b>{known}</b> / {words.length} {t(lang, 'learntOf')}
        </span>
        <span className="tp-bar" aria-hidden="true">
          <i style={{ width: `${(known / words.length) * 100}%` }} />
        </span>
        <button className="btn primary sm" onClick={practice}>
          {t(lang, 'practiceLevel')}
        </button>
      </div>
      <input className="w-search" type="search" value={q} onChange={(e) => (setQ(e.target.value), setN(PAGE))} placeholder={t(lang, 'search')} aria-label={t(lang, 'search')} />
      <ul className="w-list hsk-list">
        {list.slice(0, n).map((w) => {
          const on = met.has(w.key)
          const lvl = on ? level(cardOf(s, w.key).b) : 0
          return (
            <li key={w.en} className={on ? '' : 'new'}>
              <span className="w-pic">{w.pic || '•'}</span>
              <span className="w-main">
                <b>
                  <Tx s={w.en} />
                </b>
                <small>{tr(lang, w.tr)}</small>
              </span>
              {on && (
                <span className={`w-meter l${lvl}`} aria-label={`${lvl}/4`}>
                  {[1, 2, 3, 4].map((i) => (
                    <i key={i} className={i <= lvl ? 'on' : ''} />
                  ))}
                </span>
              )}
              <button className="say" onClick={() => say(w.en)} aria-label="Play">
                <Speaker size={22} />
              </button>
            </li>
          )
        })}
      </ul>
      {list.length > n && (
        <button className="btn ghost" onClick={() => setN(n + PAGE * 2)}>
          {t(lang, 'showMore')} ({list.length - n})
        </button>
      )}
    </section>
  )
}

/** "My mistakes": how many are waiting, and the way to practise them. */
function MissCard({ onMistakes, onPremium }: { onMistakes: () => void; onPremium: () => void }) {
  const s = useStore()
  const lang = s.ui!
  const premium = usePremium().active
  const n = missOf(s).length
  const can = canPracticeMisses(s, premium)
  return (
    <div className="mis-card">
      <div className="rv-tx">
        <h2>{t(lang, 'missT')}</h2>
        <p>{n ? t(lang, 'missTx') : t(lang, 'missEmpty')}</p>
        {n > 0 && (
          <div className="rv-nums">
            <span className="due">
              <b>{n}</b> {nMiss(lang, n)}
            </span>
          </div>
        )}
        {n > 0 &&
          (can ? (
            <button className="btn primary" onClick={onMistakes}>
              {t(lang, 'missFix')}
            </button>
          ) : (
            <>
              <small className="muted">{t(lang, 'missTomorrow')}</small>
              <button className="btn primary" onClick={onPremium}>
                <Gem size={18} /> {t(lang, 'missPrem')}
              </button>
            </>
          ))}
      </div>
    </div>
  )
}
