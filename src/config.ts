// Supabase project: both values are public by design (row-level security protects the data).
// Leave empty to run the app without accounts: progress then stays on the device.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// The AI chat with Bars needs the bars-chat function and an Anthropic key: off until both are set up.
export const AI_CHAT_ON = false
