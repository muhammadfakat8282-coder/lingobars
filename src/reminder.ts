import { SUPABASE_URL } from './config'
import { dayKey, getState, set } from './store'

/** Daily reminder through Web Push; the bars-push Edge Function sends it at the chosen local time. */
const FN = SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/bars-push` : ''

export const pushSupported = () => !!FN && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window

/** iPhone and iPad allow notifications only for an app added to the Home Screen. */
export const needsInstall = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && !matchMedia('(display-mode: standalone)').matches

const localDay = () => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())

const call = (body: object) =>
  fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => {
    if (!r.ok) throw new Error(`push ${r.status}`)
    return r.json()
  })

const toKey = (b64: string) => Uint8Array.from(atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4)), (c) => c.charCodeAt(0))

export type EnableResult = 'ok' | 'denied' | 'error'

/** Asks permission, subscribes this device and saves the time. */
export const enableReminder = async (time: string): Promise<EnableResult> => {
  try {
    if ((await Notification.requestPermission()) !== 'granted') return 'denied'
    const { key } = await call({ action: 'key' })
    const reg = await navigator.serviceWorker.ready
    const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toKey(key) }))
    const s = getState()
    await call({
      action: 'subscribe',
      sub: sub.toJSON(),
      time,
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      ui: s.ui,
      active: s.lastDay === dayKey() ? localDay() : undefined,
    })
    set({ remind: { on: true, time } })
    return 'ok'
  } catch {
    return 'error'
  }
}

export const disableReminder = async () => {
  set({ remind: { ...getState().remind, on: false } })
  try {
    const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription()
    if (sub) {
      await call({ action: 'unsubscribe', endpoint: sub.endpoint }).catch(() => {})
      await sub.unsubscribe()
    }
  } catch {
    /* already gone */
  }
}

/** Practised today: no reminder today. Quiet if anything fails. */
export const markActive = async () => {
  if (!getState().remind.on || !pushSupported()) return
  try {
    const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription()
    if (sub) await call({ action: 'active', endpoint: sub.endpoint, day: localDay() })
  } catch {
    /* offline: the reminder may still come, which is harmless */
  }
}
