import { useState } from 'react'
import { t, type Key } from '../i18n'
import { useStore } from '../store'
import { useSession } from '../cloud'
import { startPay, usePremium, type Gate, type Plan } from '../premium'
import { ALIF_ON, EXAMS_PREMIUM, IN_STORE, PAYWALL_ON, PREMIUM_PRICE, STATS_PREMIUM, STORIES_PREMIUM } from '../config'
import { Mascot } from '../components/Mascot'
import { Check, Gem } from '../components/Icons'

/** A cell: included (true), not included (null), a number, or a word. */
type Cell = true | null | number | Key
type Row = { k: Key; free: Cell; prem: Cell; soon?: boolean }

const GATES: [Gate, string][] = [
  ['korti_milli', 'Корти миллӣ'],
  ['wallet', 'Alif Mobi'],
  ['visa', 'Visa'],
  ['mastercard', 'Mastercard'],
]

/** What Premium gives, its price and the way to buy it. `checking`: back from Alif, waiting for the payment to land. */
export function Premium({ onBack, checking }: { onBack: () => void; checking?: 'wait' | 'late' }) {
  const lang = useStore().ui!
  const session = useSession()
  const p = usePremium()
  const [plan, setPlan] = useState<Plan>('year')
  const [gate, setGate] = useState<Gate>('korti_milli')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)
  const pay = () => {
    setBusy(true)
    setErr(false)
    startPay(plan, gate).catch(() => (setBusy(false), setErr(true)))
  }
  const rows: Row[] = [
    { k: STORIES_PREMIUM ? 'premF1' : 'premF1s', free: true, prem: true },
    ...(STORIES_PREMIUM ? [{ k: 'premF7' as const, free: 'premFirstStory' as const, prem: 'premAll' as const }] : []),
    ...(EXAMS_PREMIUM ? [{ k: 'premF2' as const, free: 'premOnce' as const, prem: 'premUnlimited' as const }] : []),
    { k: 'premF4', free: 'premDaily', prem: 'premUnlimited' },
    { k: 'premF6', free: 5, prem: 'premUnlimited' },
    ...(STATS_PREMIUM ? [{ k: 'premF8' as const, free: null, prem: true as const }] : []),
  ]
  const cell = (v: Cell) => (v === true ? <Check size={20} className="c-teal" /> : v === null ? '—' : typeof v === 'number' ? v : t(lang, v))
  return (
    <div className="prem">
      <button className="btn ghost sm back" onClick={onBack}>
        ← {t(lang, 'back')}
      </button>
      <div className="prem-head">
        <Mascot size={96} mood="happy" />
        <div>
          <h2>
            Lingobars <span>Premium</span>
          </h2>
          <p>{t(lang, 'premTx')}</p>
        </div>
      </div>
      {p.active && p.until && (
        <p className="prem-on">
          <Gem size={20} /> {t(lang, 'premActive')} {p.until.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'tg-TJ')}
        </p>
      )}
      {checking && !p.active && <p className="prem-note">{t(lang, checking === 'wait' ? 'payChecking' : 'payLate')}</p>}
      {!checking && !ALIF_ON && !PAYWALL_ON && !p.active && <p className="prem-note">{t(lang, 'premSoon')}</p>}
      <table className="prem-tbl">
        <thead>
          <tr>
            <th />
            <th>{t(lang, 'premFree')}</th>
            <th>Premium</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.k}>
              <td>
                {t(lang, r.k)}
                {r.soon && <em className="soon">{t(lang, 'soonTag')}</em>}
              </td>
              <td>{cell(r.free)}</td>
              <td>{cell(r.prem)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!p.active && (
        <>
          <div className="prem-plans">
            <button className="plan" aria-pressed={ALIF_ON && plan === 'month'} disabled={!ALIF_ON} onClick={() => setPlan('month')}>
              <b>{PREMIUM_PRICE.month}</b>
              <small>{t(lang, 'perMonth')}</small>
            </button>
            <button className="plan best" aria-pressed={ALIF_ON && plan === 'year'} disabled={!ALIF_ON} onClick={() => setPlan('year')}>
              <em>{t(lang, 'yearSave')}</em>
              <b>{PREMIUM_PRICE.year}</b>
              <small>{t(lang, 'perYear')}</small>
            </button>
          </div>
          {ALIF_ON && (
            <>
              <h3 className="pay-h">{t(lang, 'payWith')}</h3>
              <div className="pay-gates">
                {GATES.map(([g, name]) => (
                  <button key={g} aria-pressed={gate === g} onClick={() => setGate(g)}>
                    {name}
                  </button>
                ))}
              </div>
            </>
          )}
          {!session && <p className="hint">{t(lang, 'premNeedAcc')}</p>}
          {err && <p className="warn">{t(lang, 'payError')}</p>}
          {ALIF_ON ? (
            <button className="btn primary" disabled={!session || busy} onClick={pay}>
              {t(lang, 'premPayNow')} · {PREMIUM_PRICE[plan]} {t(lang, 'somoni')}
            </button>
          ) : (
            <button className="btn primary" disabled>
              {t(lang, 'premPay')}
            </button>
          )}
        </>
      )}
    </div>
  )
}

/** The Premium entry on the profile. */
export function PremiumCard({ onOpen }: { onOpen: () => void }) {
  const lang = useStore().ui!
  const p = usePremium()
  if (IN_STORE || !PAYWALL_ON) return null
  return (
    <button className="prem-card" onClick={onOpen}>
      <Gem size={28} />
      <span>
        <b>Lingobars Premium</b>
        <small>{p.active && p.until ? `${t(lang, 'premActive')} ${p.until.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'tg-TJ')}` : t(lang, 'premCard')}</small>
      </span>
      <i aria-hidden="true">›</i>
    </button>
  )
}
