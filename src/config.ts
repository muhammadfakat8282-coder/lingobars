// Supabase project: both values are public by design (row-level security protects the data).
// Leave empty to run the app without accounts: progress then stays on the device.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// The AI chat with Bars needs the bars-chat function and an Anthropic key: off until both are set up.
export const AI_CHAT_ON = false

// Premium. While PAYWALL_ON is false nothing is locked: everyone gets every feature, and the
// Premium page only shows what is coming. Turn it on once a way to pay is ready.
export const PAYWALL_ON = false
// Paying with Alif (the alif-pay function): on once Alif has given the terminal and its secrets are set.
export const ALIF_ON = false
// Shown on the Premium page. The amount actually charged is set in supabase/functions/alif-pay: change both.
export const PREMIUM_PRICE = { month: 25, year: 199 }
