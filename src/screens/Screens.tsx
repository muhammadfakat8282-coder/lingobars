import { useEffect, useState } from 'react'
import type { CourseId, Lesson, UiLang } from '../types'
import { nMiss, nWords, t, tr } from '../i18n'
import { COURSES, LESSONS } from '../course'
import { reset, set, useStore } from '../store'
import { Mascot } from '../components/Mascot'
import { Book, Cards, Check, Clock, Fire, Gem, Lock, Star, Target } from '../components/Icons'
import { dueWords } from '../review'
import { canPracticeMisses, missOf } from '../mistakes'
import { usePremium } from '../premium'
import { setTheme, useTheme } from '../theme'
import { levelsOf } from '../jump'
import type { Outcome } from './Lesson'
import { AccountCard, AuthBox } from './Cloud'
import { PremiumCard } from './Premium'
import { StatsCard } from './Stats'
import { cloudOn, useSession } from '../cloud'
import { disableReminder, enableReminder, needsInstall, pushSupported } from '../reminder'

/** The flag of a course's language. */
export function Flag({ c, w = 30 }: { c: CourseId; w?: number }) {
  if (c === 'zh')
    return (
      <svg viewBox="0 0 30 20" width={w} height={(w * 2) / 3} aria-hidden="true">
        <rect width="30" height="20" rx="3" fill="#de2910" />
        <path fill="#ffde00" d="M6 2.6l1.06 3.26h3.42l-2.77 2.01 1.06 3.26L6 9.12l-2.77 2.01 1.06-3.26-2.77-2.01h3.42z" />
        <circle cx="12" cy="2.6" r=".9" fill="#ffde00" />
        <circle cx="14" cy="4.8" r=".9" fill="#ffde00" />
        <circle cx="14" cy="7.8" r=".9" fill="#ffde00" />
        <circle cx="12" cy="10" r=".9" fill="#ffde00" />
      </svg>
    )
  return (
    <svg viewBox="0 0 30 20" width={w} height={(w * 2) / 3} aria-hidden="true">
      <rect width="30" height="20" rx="3" fill="#24418f" />
      <path d="M0 0l30 20M30 0 0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0l30 20M30 0 0 20" stroke="#d63a3a" strokeWidth="1.6" />
      <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0v20M0 10h30" stroke="#d63a3a" strokeWidth="3.4" />
    </svg>
  )
}

const COURSE_IDS: CourseId[] = ['en', 'zh']

export function TopStats() {
  const s = useStore()
  const lang = s.ui!
  const goalXp = s.goal * 2
  const [menu, setMenu] = useState(false)
  return (
    <div className="stats">
      <span className="flag-wrap">
        <button className="flag" title={t(lang, 'course')} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <Flag c={s.course} />
          {s.course.toUpperCase()}
        </button>
        {menu && (
          <span className="flag-menu" role="menu">
            {COURSE_IDS.map((c) => (
              <button key={c} role="menuitemradio" aria-checked={s.course === c} onClick={() => (set({ course: c }), setMenu(false))}>
                <Flag c={c} />
                {tr(lang, COURSES[c].name)}
              </button>
            ))}
          </span>
        )}
      </span>
      <span className={`st fire ${s.lastDay && s.streak ? 'on' : ''}`} title={t(lang, 'streak')}>
        <Fire /> {s.streak}
      </span>
      <span className="st gem" title="XP">
        <Gem /> {s.xp}
      </span>
      <span className="st goal" title={t(lang, 'dailyGoal')}>
        <svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="none" stroke="var(--line)" strokeWidth="5" />
          <circle cx="18" cy="18" r="14" fill="none" stroke="var(--apricot)" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${Math.min(1, s.todayXp / goalXp) * 88} 88`} transform="rotate(-90 18 18)" />
        </svg>
        <small>
          {Math.min(s.todayXp, goalXp)}/{goalXp}
        </small>
      </span>
    </div>
  )
}

export function Path({ onStart, onReview, onExam, onJump, onMistakes }: { onStart: (l: Lesson) => void; onReview: () => void; onExam: () => void; onJump: (level: string) => void; onMistakes: () => void }) {
  const s = useStore()
  const premium = usePremium().active
  const nMis = missOf(s).length
  const lang = s.ui!
  const [open, setOpen] = useState<string | null>(null)
  // The path's current lesson: reading lessons are extras and never hold it back.
  const course = COURSES[s.course]
  const firstOpen = LESSONS[s.course].findIndex((l) => !l.read && !s.done[l.id])
  let n = 0
  const due = dueWords(s).length
  const [ask, setAsk] = useState<string | null>(null)
  const levels = levelsOf(s.course)
  // A level can be jumped to while the path has not reached its first lesson yet.
  const firstOf = (lv: string) => LESSONS[s.course].findIndex((l) => course.units.find((u) => u.lessons.includes(l))!.level === lv)
  const ahead = (lv: string) => firstOpen !== -1 && firstOf(lv) > firstOpen
  // Levels still ahead of the learner: the card at the top offers them, wherever the learner is.
  const later = levels.filter(ahead)
  return (
    <div className="path">
      {later.length > 0 && (
        <div className="jump-card">
          <b>{t(lang, 'jumpQ')}</b>
          <p>{t(lang, 'jumpQTx')}</p>
          <div className="jump-lvs">
            {later.map((lv) => (
              <button key={lv} className="btn sm" onClick={() => setAsk(lv)}>
                {lv}
              </button>
            ))}
          </div>
        </div>
      )}
      {ask && (
        <div className="modal" onClick={(e) => e.target === e.currentTarget && setAsk(null)}>
          <div className="modal-box">
            <Mascot mood="talk" size={100} />
            <h3>
              {t(lang, 'jumpT')} {ask}
            </h3>
            <p>{t(lang, 'jumpTx')}</p>
            <button className="btn primary" onClick={() => (onJump(ask), setAsk(null))}>
              {t(lang, 'jumpGo')}
            </button>
            <button className="btn ghost" onClick={() => setAsk(null)}>
              {t(lang, 'cancel')}
            </button>
          </div>
        </div>
      )}
      {due >= 4 && (
        <button className="rv-banner" onClick={onReview}>
          <Cards size={30} />
          <span>
            <b>{due}</b> {nWords(lang, due)} {t(lang, 'reviewBanner')}
          </span>
          <em>{t(lang, 'go')}</em>
        </button>
      )}
      {nMis >= 3 && canPracticeMisses(s, premium) && (
        <button className="rv-banner mis-banner" onClick={onMistakes}>
          <Target size={30} />
          <span>
            <b>{nMis}</b> {nMiss(lang, nMis)} {t(lang, 'missBanner')}
          </span>
          <em>{t(lang, 'go')}</em>
        </button>
      )}
      {s.done[LESSONS[s.course][0].id] && (
        <button className="rv-banner ex-banner" onClick={onExam}>
          <Star size={30} />
          <span>{t(lang, s.course === 'zh' ? 'examBanner' : 'examBannerEn')}</span>
          <em>{t(lang, 'go')}</em>
        </button>
      )}
      {course.units.map((u, ui) => (
        <section key={u.id} className="unit" style={{ '--u': u.color } as React.CSSProperties}>
          <div className="unit-head">
            <div>
              <small>
                {u.level} · {t(lang, 'unit')} {ui + 1}
              </small>
              <h2>{tr(lang, u.title)}</h2>
              <p>{tr(lang, u.desc)}</p>
              {ui > 0 && course.units[ui - 1].level !== u.level && ahead(u.level) && (
                <button className="lv-jump" onClick={() => setAsk(u.level)}>
                  ⏩ {t(lang, 'jumpBtn')}
                </button>
              )}
            </div>
            <Book size={30} />
          </div>
          <div className="nodes">
            {u.lessons.map((l, li) => {
              const idx = n++
              const done = !!s.done[l.id]
              const cur = idx === firstOpen
              // A reading lesson opens once the lesson before it is done.
              const readOpen = !!l.read && !done && li > 0 && !!s.done[u.lessons[li - 1].id]
              const locked = !done && !cur && !readOpen
              const x = [0, 52, 78, 52, 0, -52, -78, -52][li % 8]
              return (
                <div key={l.id} className={`node ${done ? 'done' : cur || readOpen ? 'cur' : 'locked'} ${l.read && !locked ? 'read' : ''}`} style={{ '--x': `${x}px` } as React.CSSProperties}>
                  {cur && open !== l.id && <span className="start-bub">{t(lang, 'start')}</span>}
                  <button onClick={() => setOpen(open === l.id ? null : l.id)} aria-label={tr(lang, l.title)} aria-expanded={open === l.id}>
                    {done ? <Check size={34} /> : locked ? <Lock size={30} /> : l.read ? <Book size={34} /> : <Star size={36} />}
                  </button>
                  {open === l.id && (
                    <div className="pop">
                      <b>{tr(lang, l.title)}</b>
                      <small>{l.read ? `${t(lang, 'reading')} · ${t(lang, 'extra')}` : `${t(lang, 'lesson')} ${li + 1} / ${u.lessons.filter((x) => !x.read).length}`}</small>
                      {locked ? (
                        <p>{t(lang, 'locked')}</p>
                      ) : (
                        <button className="btn primary sm" onClick={() => onStart(l)}>
                          {done ? t(lang, 'again') : t(lang, 'start')} +{10} XP
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
            {ui === 0 && (
              <div className="path-mascot">
                <Mascot size={110} mood={firstOpen > 2 || firstOpen === -1 ? 'happy' : 'idle'} />
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}

export function Results({ o, lang, onNext }: { o: Outcome; lang: UiLang; onNext: () => void }) {
  const mm = `${Math.floor(o.seconds / 60)}:${String(o.seconds % 60).padStart(2, '0')}`
  return (
    <div className="results">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * 0.12}s`, background: ['#12a4a0', '#ff9b3d', '#7a5af5', '#ffd23f', '#e5484d'][i % 5] }} />
        ))}
      </div>
      <Mascot mood="happy" size={170} className="hop" />
      <h1>{o.jump ? `${t(lang, 'jumpDone')}: ${o.jump}` : t(lang, o.story ? 'storyDone' : 'lessonDone')}</h1>
      <div className="cards">
        <div className="sc apricot">
          <small>XP</small>
          <b>
            <Gem size={22} /> +{o.xp}
          </b>
        </div>
        <div className="sc teal">
          <small>{t(lang, 'accuracy')}</small>
          <b>
            <Target size={22} /> {o.accuracy}%
          </b>
        </div>
        <div className="sc violet">
          <small>{t(lang, 'time')}</small>
          <b>
            <Clock size={22} /> {mm}
          </b>
        </div>
      </div>
      <button className="btn primary wide" onClick={onNext} autoFocus>
        {t(lang, 'next')}
      </button>
    </div>
  )
}

export function Profile({ onPremium, onStats }: { onPremium: () => void; onStats: () => void }) {
  const s = useStore()
  const lang = s.ui!
  const course = COURSES[s.course]
  const all = LESSONS[s.course]
  const lessons = all.filter((x) => s.done[x.id]).length
  const level = (course.units.find((u) => u.lessons.some((x) => !x.read && !s.done[x.id])) ?? course.units[course.units.length - 1]).level
  const theme = useTheme()
  return (
    <div className="profile">
      <div className="prof-head">
        <Mascot size={96} mood="happy" />
        <div>
          <h2>Lingobars</h2>
          <p>
            {tr(lang, course.name)} · {t(lang, 'level')} {level}
          </p>
        </div>
      </div>
      <div className="grid4">
        <div className="tile-stat">
          <Fire className="c-fire" />
          <b>{s.streak}</b>
          <small>{t(lang, 'streak')}</small>
        </div>
        <div className="tile-stat">
          <Gem className="c-gem" />
          <b>{s.xp}</b>
          <small>{t(lang, 'totalXp')}</small>
        </div>
        <div className="tile-stat">
          <Book className="c-teal" />
          <b>
            {lessons}/{all.length}
          </b>
          <small>{t(lang, 'lessonsDone')}</small>
        </div>
        <div className="tile-stat">
          <Star className="c-violet" />
          <b>{s.words.length}</b>
          <small>{t(lang, 'wordsLearned')}</small>
        </div>
      </div>
      <StatsCard onOpen={onStats} />
      <PremiumCard onOpen={onPremium} />
      <AccountCard />
      <ReminderCard />
      {s.course === 'zh' && (
        <label className="py-row">
          <span>{t(lang, 'pinyin')}</span>
          <button className={`switch ${s.py ? 'on' : ''}`} role="switch" aria-checked={s.py} onClick={() => set({ py: !s.py })}>
            <i />
          </button>
        </label>
      )}
      <h3>{t(lang, 'uiLang')}</h3>
      <div className="seg">
        {(['tg', 'ru'] as const).map((l) => (
          <button key={l} aria-pressed={lang === l} onClick={() => set({ ui: l })}>
            {l === 'tg' ? 'Тоҷикӣ' : 'Русский'}
          </button>
        ))}
      </div>
      <h3>{t(lang, 'theme')}</h3>
      <div className="seg">
        {(['light', 'dark', 'auto'] as const).map((th) => (
          <button key={th} aria-pressed={theme === th} onClick={() => setTheme(th)}>
            {th === 'light' ? '☀️ ' + t(lang, 'thLight') : th === 'dark' ? '🌙 ' + t(lang, 'thDark') : t(lang, 'thAuto')}
          </button>
        ))}
      </div>
      <h3>{t(lang, 'dailyGoal')}</h3>
      <div className="seg">
        {[5, 10, 15, 20].map((g) => (
          <button key={g} aria-pressed={s.goal === g} onClick={() => set({ goal: g })}>
            {g} {lang === 'tg' ? 'дақ.' : 'мин'}
          </button>
        ))}
      </div>
      <button className="btn ghost danger-t" onClick={() => confirm(t(lang, 'resetQ')) && reset()}>
        {t(lang, 'reset')}
      </button>
    </div>
  )
}

/** Daily reminder: a switch and a time; the server sends a push if the learner has not practised by then. */
function ReminderCard() {
  const s = useStore()
  const lang = s.ui!
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<'remindDenied' | 'remindError' | null>(null)
  const ok = pushSupported()
  const ios = needsInstall()
  const on = s.remind.on && ok

  const turnOn = async (time: string) => {
    setBusy(true)
    setMsg(null)
    const r = await enableReminder(time)
    setBusy(false)
    if (r === 'denied') setMsg('remindDenied')
    if (r === 'error') setMsg('remindError')
  }

  return (
    <div className="rm-card">
      <div className="rm-head">
        <Clock size={28} className="c-teal" />
        <div className="rm-tx">
          <b>{t(lang, 'remind')}</b>
          <small>{t(lang, 'remindTx')}</small>
        </div>
        <button
          className={`switch ${on ? 'on' : ''}`}
          role="switch"
          aria-checked={on}
          aria-label={t(lang, 'remind')}
          disabled={busy || !ok || ios}
          onClick={() => (on ? disableReminder() : turnOn(s.remind.time))}
        >
          <i />
        </button>
      </div>
      {ok && !ios && (
        <label className="rm-time">
          <span>{t(lang, 'remindTime')}</span>
          <input
            type="time"
            value={s.remind.time}
            disabled={busy}
            onChange={(e) => {
              const time = e.target.value || '19:00'
              set({ remind: { on: s.remind.on, time } })
              if (on) turnOn(time)
            }}
          />
          <em>{on ? t(lang, 'remindOn') : t(lang, 'remindOff')}</em>
        </label>
      )}
      {!ok && <p className="rm-note">{t(lang, 'remindNo')}</p>}
      {ok && ios && <p className="rm-note">{t(lang, 'remindIos')}</p>}
      {msg && <p className="rm-note warn">{t(lang, msg)}</p>}
    </div>
  )
}

export function Onboarding() {
  // From the landing page (?lang=tg|ru) the language is already chosen.
  const [lang, setLang] = useState<UiLang | null>(() => {
    const q = new URLSearchParams(location.search).get('lang')
    return q === 'tg' || q === 'ru' ? q : null
  })
  useEffect(() => {
    if (new URLSearchParams(location.search).has('lang')) history.replaceState(null, '', location.pathname)
  }, [])
  const [goal, setGoal] = useState(10)
  const [step, setStep] = useState<'course' | 'goal' | 'acc'>('course')
  const session = useSession()
  // Signed in (or came back from the email link): onboarding is done.
  useEffect(() => {
    if (lang && session) set({ ui: lang, goal })
  }, [session, lang, goal])
  if (!lang)
    return (
      <div className="onb">
        <Mascot size={170} mood="happy" className="hop" />
        <h1 className="logo">
          Lingo<span>bars</span>
        </h1>
        <p className="onb-tag">
          {t('tg', 'tagline')}
          <br />
          {t('ru', 'tagline')}
        </p>
        <div className="onb-q">
          {t('tg', 'chooseLang')} / {t('ru', 'chooseLang')}
        </div>
        <div className="lang-pick">
          <button className="opt big" onClick={() => setLang('tg')}>
            <span className="lp-flag tj" aria-hidden="true" />
            Тоҷикӣ
          </button>
          <button className="opt big" onClick={() => setLang('ru')}>
            <span className="lp-flag ru" aria-hidden="true" />
            Русский
          </button>
        </div>
      </div>
    )
  if (step === 'course')
    return (
      <div className="onb">
        <div className="bubble-row">
          <Mascot size={110} mood="talk" />
          <div className="bubble">{t(lang, 'chooseCourse')}</div>
        </div>
        <div className="lang-pick">
          {COURSE_IDS.map((c) => (
            <button key={c} className="opt big" onClick={() => (set({ course: c }), setStep('goal'))}>
              <Flag c={c} w={54} />
              {tr(lang, COURSES[c].name)}
            </button>
          ))}
        </div>
        <p className="hint">{t(lang, 'courseNote')}</p>
      </div>
    )
  if (step === 'acc')
    return (
      <div className="onb">
        <div className="bubble-row">
          <Mascot size={110} mood="happy" />
          <div className="bubble">{t(lang, 'accQ')}</div>
        </div>
        <p className="hint left">{t(lang, 'accountTx')}</p>
        <div className="onb-auth">
          <AuthBox lang={lang} />
        </div>
        <button className="btn ghost" onClick={() => set({ ui: lang, goal })}>
          {t(lang, 'skipAcc')}
        </button>
      </div>
    )
  const G = [
    [5, 'g5'],
    [10, 'g10'],
    [15, 'g15'],
    [20, 'g20'],
  ] as const
  return (
    <div className="onb">
      <div className="bubble-row">
        <Mascot size={110} mood="talk" />
        <div className="bubble">{t(lang, 'goalTitle')}</div>
      </div>
      <div className="goal-list">
        {G.map(([m, k]) => (
          <button key={m} className={`opt goal-opt ${goal === m ? 'sel' : ''}`} onClick={() => setGoal(m)}>
            <b>{t(lang, k)}</b>
            <span>
              {m} {t(lang, 'min')}
            </span>
          </button>
        ))}
      </div>
      <p className="hint">{t(lang, 'goalNote')}</p>
      <button className="btn primary wide" onClick={() => (cloudOn ? setStep('acc') : set({ ui: lang, goal }))}>
        {t(lang, 'next')}
      </button>
    </div>
  )
}
