// Supabase project: both values are public by design (row-level security protects the data).
// Leave empty to run the app without accounts: progress then stays on the device.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// The Android app from Google Play (a TWA) marks itself on first launch (the gate script in scripts/landing.ts).
// Play allows only its own billing for digital goods, so the store app shows no Premium or prices and locks nothing.
export const IN_STORE = typeof localStorage !== 'undefined' && localStorage.getItem('lingobars:store') === '1'

// Premium. While PAYWALL_ON is false nothing is locked and everyone gets every feature.
// On: free learners take each test once, practise mistakes once a day and have 5 hearts a lesson.
// Off for now: everything is free and Premium is shown nowhere.
export const PAYWALL_ON = false && !IN_STORE
// Test retakes and the progress stats need Premium: off for now, both are free.
export const EXAMS_PREMIUM = false
export const STATS_PREMIUM = false
// Stories beyond the first of each level need Premium: off for now, every story is free.
export const STORIES_PREMIUM = false
// Paying with Alif (the alif-pay function): on once Alif has given the terminal and its secrets are set.
export const ALIF_ON = false
// Shown on the Premium page. The amount actually charged is set in supabase/functions/alif-pay: change both.
export const PREMIUM_PRICE = { month: 25, year: 199 }
