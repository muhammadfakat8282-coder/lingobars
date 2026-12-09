import { useEffect, useRef, useState } from 'react'
import { t } from '../i18n'
import { useStore } from '../store'
import { chat, cloudOn, resetPassword, signIn, signOut, signUp, useSession, type ChatMsg } from '../cloud'
import { Mascot } from '../components/Mascot'
import { Mic, Speaker } from '../components/Icons'
import { AI_CHAT_ON } from '../config'
import type { UiLang } from '../types'
import { canListen, listen, say } from '../speech'

/** Sign in / sign up with email and password. */
export function AuthBox({ lang: given }: { lang?: UiLang }) {
  const stored = useStore().ui
  const lang = given || stored!
  const [mode, setMode] = useState<'in' | 'up'>('up')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  if (!cloudOn) return <p className="hint">{t(lang, 'noCloud')}</p>

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    try {
      if (mode === 'up') {
        const { data, error } = await signUp(email.trim(), pw)
        if (error) throw error
        // With email confirmation on, there is no session until the link is clicked.
        if (!data.session) setMsg({ ok: true, text: t(lang, 'checkMail') })
      } else {
        const { error } = await signIn(email.trim(), pw)
        if (error) setMsg({ ok: false, text: /invalid/i.test(error.message) ? t(lang, 'badLogin') : error.message })
      }
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message || t(lang, 'netErr') })
    }
    setBusy(false)
  }
  const forgot = async () => {
    if (!email.trim()) return
    const { error } = await resetPassword(email.trim())
    setMsg(error ? { ok: false, text: error.message } : { ok: true, text: t(lang, 'resetSent') })
  }

  return (
    <form className="auth" onSubmit={submit}>
      <label>
        {t(lang, 'email')}
        <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        {t(lang, 'password')}
        <input type="password" autoComplete={mode === 'up' ? 'new-password' : 'current-password'} minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} />
      </label>
      {msg && <p className={`auth-msg ${msg.ok ? 'ok' : 'bad'}`} role="status">{msg.text}</p>}
      <button className="btn primary" disabled={busy}>
        {mode === 'up' ? t(lang, 'signUp') : t(lang, 'signIn')}
      </button>
      <button type="button" className="link" onClick={() => (setMode(mode === 'up' ? 'in' : 'up'), setMsg(null))}>
        {mode === 'up' ? t(lang, 'haveAcc') : t(lang, 'noAcc')}
      </button>
      {mode === 'in' && (
        <button type="button" className="link" onClick={forgot}>
          {t(lang, 'forgot')}
        </button>
      )}
    </form>
  )
}

export function AccountCard() {
  const lang = useStore().ui!
  const session = useSession()
  return (
    <section className="acc">
      <h3>{t(lang, 'account')}</h3>
      {session ? (
        <div className="acc-on">
          <p>
            {t(lang, 'signedAs')} <b>{session.user.email}</b>
          </p>
          <p className="hint left">☁️ {t(lang, 'synced')}</p>
          <button className="btn ghost" onClick={() => signOut()}>
            {t(lang, 'signOut')}
          </button>
        </div>
      ) : (
        <>
          <p className="hint left">{t(lang, 'accountTx')}</p>
          <AuthBox />
        </>
      )}
    </section>
  )
}

const SCENES = [
  ['free', 'sFree', '💬', 'Hi! I am Bars. What is your name?'],
  ['meet', 'sMeet', '🤝', 'Hello! Nice party, right? I am Bars. And you?'],
  ['cafe', 'sCafe', '☕', 'Good morning! Welcome to our café. What would you like?'],
  ['airport', 'sAirport', '✈️', 'Hello! Can I see your passport, please?'],
  ['shop', 'sShop', '👕', 'Hi there! Can I help you?'],
] as const

type Line = ChatMsg & { fix?: string; err?: boolean }

/** Splits Bars's reply into the answer and an optional correction. */
const parse = (raw: string): { text: string; fix?: string; flag?: string } => {
  const flag = raw.match(/\[\[(\w+)\]\]\s*$/)?.[1]
  const body = raw.replace(/\n?\[\[\w+\]\]\s*$/, '')
  const m = body.match(/<fix>([\s\S]*?)(<\/fix>|$)/)
  return { text: body.replace(/<fix>[\s\S]*$/, '').trim(), fix: m?.[1].trim(), flag }
}

export function Talk({ onAccount }: { onAccount: () => void }) {
  const lang = useStore().ui!
  const session = useSession()
  const [scene, setScene] = useState<(typeof SCENES)[number] | null>(null)
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [left, setLeft] = useState<number | null>(null)
  const [rec, setRec] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' }), [lines])

  if (!AI_CHAT_ON || !cloudOn || !session)
    return (
      <div className="talk">
        <Mascot size={150} mood="talk" />
        <h2>{t(lang, 'talkT')}</h2>
        <p>{t(lang, 'talkTx').replace(/^[^:]+:\s*/, '')}</p>
        {AI_CHAT_ON && cloudOn ? (
          <button className="btn primary wide" onClick={onAccount}>
            {t(lang, 'needAcc')}
          </button>
        ) : (
          <span className="pill">{t(lang, 'soon')}</span>
        )}
      </div>
    )

  if (!scene)
    return (
      <div className="talk">
        <div className="bubble-row">
          <Mascot size={100} mood="talk" />
          <div className="bubble">{t(lang, 'pickScene')}</div>
        </div>
        <div className="scenes">
          {SCENES.map((s) => (
            <button
              key={s[0]}
              className="opt scene"
              onClick={() => {
                setScene(s)
                setLines([{ role: 'assistant', content: s[3] }])
                say(s[3])
              }}
            >
              <span className="sc-ic">{s[2]}</span>
              {t(lang, s[1])}
            </button>
          ))}
        </div>
      </div>
    )

  const send = async (txt = input) => {
    const msg = txt.trim()
    if (!msg || busy) return
    setInput('')
    const hist: Line[] = [...lines, { role: 'user', content: msg }]
    setLines([...hist, { role: 'assistant', content: '' }])
    setBusy(true)
    try {
      // Bars's opening line is part of the history the model sees.
      const { text, remaining } = await chat(lang, scene[0], hist.filter((l) => !l.err).map(({ role, content }) => ({ role, content })), (raw) => {
        const p = parse(raw)
        setLines([...hist, { role: 'assistant', content: p.text, fix: p.fix }])
      })
      const p = parse(text)
      if (p.flag || !p.text) setLines([...hist, { role: 'assistant', content: t(lang, 'chatErr'), err: true }])
      else say(p.text)
      if (!Number.isNaN(remaining)) setLeft(remaining)
    } catch (e) {
      const m = (e as Error).message
      setLines([...hist, { role: 'assistant', content: m === 'limit' ? t(lang, 'limitHit') : t(lang, 'chatErr'), err: true }])
      if (m === 'limit') setLeft(0)
    }
    setBusy(false)
  }

  const speak = async () => {
    if (rec) return
    setRec(true)
    try {
      const alts = await listen().done
      if (alts[0]) send(alts[0])
    } catch {
      /* mic refused or nothing heard */
    }
    setRec(false)
  }

  return (
    <div className="chat">
      <div className="chat-head">
        <span>
          {scene[2]} {t(lang, scene[1])}
        </span>
        <button className="btn ghost sm" onClick={() => (setScene(null), setLines([]))}>
          {t(lang, 'newChat')}
        </button>
      </div>
      <div className="chat-log" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={`line ${l.role}`}>
            {l.role === 'assistant' && <Mascot size={40} mood={l.err ? 'sad' : 'talk'} />}
            <div className={`msg ${l.role === 'user' ? 'me' : 'bot'} ${l.err ? 'err' : ''}`}>
              {l.content || <span className="dots"><i /><i /><i /></span>}
              {l.role === 'assistant' && l.content && !l.err && (
                <button className="say sm" onClick={() => say(l.content)} aria-label="Play">
                  <Speaker size={16} />
                </button>
              )}
              {l.fix && (
                <div className="fixbox">
                  <b>✏️ {t(lang, 'fix')}</b>
                  {l.fix}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>
      <form className="chat-in" onSubmit={(e) => (e.preventDefault(), send())}>
        {canListen && (
          <button type="button" className={`icon-btn mic-sm ${rec ? 'rec' : ''}`} onClick={speak} disabled={busy || left === 0} aria-label={t(lang, 'tapToSpeak')}>
            <Mic size={22} />
          </button>
        )}
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t(lang, 'typeHere')} maxLength={500} disabled={left === 0} lang="en" autoComplete="off" />
        <button className="btn primary sm" disabled={busy || !input.trim() || left === 0}>
          {t(lang, 'send')}
        </button>
      </form>
      <p className="chat-note">
        {left !== null && `${left} ${t(lang, 'left')} · `}
        {t(lang, 'aiNote')}
      </p>
    </div>
  )
}
