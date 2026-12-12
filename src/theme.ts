import { useSyncExternalStore } from 'react'

// Day or night: 'auto' follows the phone's setting. Kept on this device only (index.html applies it before the first paint).
export type Theme = 'auto' | 'light' | 'dark'
const KEY = 'lingobars:theme'
const subs = new Set<() => void>()

const read = (): Theme => {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : 'auto'
  } catch {
    return 'auto'
  }
}

export const setTheme = (t: Theme) => {
  try {
    if (t === 'auto') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, t)
  } catch {
    /* private mode: the choice lasts until the page closes */
  }
  if (t === 'auto') document.documentElement.removeAttribute('data-theme')
  else document.documentElement.setAttribute('data-theme', t)
  subs.forEach((f) => f())
}

export const useTheme = () =>
  useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    read,
  )
