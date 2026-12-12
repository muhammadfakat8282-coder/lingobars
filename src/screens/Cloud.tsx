import { useState } from 'react'
import { t } from '../i18n'
import { useStore } from '../store'
import { cloudOn, deleteAccount, resetPassword, signIn, signOut, signUp, useSession } from '../cloud'
import type { UiLang } from '../types'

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
          <button className="link danger" onClick={async () => confirm(t(lang, 'delAsk')) && !(await deleteAccount()) && alert(t(lang, 'delFail'))}>
            {t(lang, 'delAcc')}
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
