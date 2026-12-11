// Bars, the conversation partner: a Supabase Edge Function (Deno) that talks to Claude.
// Secrets (set in Supabase → Edge Functions → Secrets): ANTHROPIC_API_KEY.
// Optional: BARS_MODEL (default claude-opus-5-5), BARS_DAILY_LIMIT (default 30 messages per learner per day),
// BARS_PREMIUM_LIMIT (default 100 a day for learners with Premium, from the premium table of migration 0005).
import Anthropic from 'npm:@anthropic-ai/sdk'
import { createClient } from 'npm:@supabase/supabase-js@2'

const MODEL = Deno.env.get('BARS_MODEL') || 'claude-opus-5-5'
const DAILY_LIMIT = Number(Deno.env.get('BARS_DAILY_LIMIT') || 30)
const PREMIUM_LIMIT = Number(Deno.env.get('BARS_PREMIUM_LIMIT') || 100)

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Expose-Headers': 'X-Chat-Remaining',
}

const SCENES: Record<string, string> = {
  free: 'A friendly free conversation. Ask the learner about themselves: name, family, city, hobbies.',
  cafe: 'You are a waiter in a café in London. The learner is a customer ordering food and drinks.',
  airport: 'You work at an airport check-in desk. The learner is a passenger flying to London.',
  meet: 'You meet the learner for the first time at a party. Introduce yourselves and get to know each other.',
  shop: 'You are a shop assistant in a clothes shop. The learner wants to buy something.',
}

const NATIVE = { tg: 'Tajik (Cyrillic script)', ru: 'Russian' } as const

const system = (ui: 'tg' | 'ru', scene: string) => `You are Bars, a friendly snow leopard who helps people practise English in the Lingobars app.
The learner is a beginner (CEFR A1–A2) whose native language is ${NATIVE[ui]}.

Scene: ${SCENES[scene] || SCENES.free}

How to reply:
- Write in simple English: one to three short sentences, everyday words, present tense where you can.
- Keep the conversation going: end with one simple question, unless the scene has clearly finished.
- Stay in the scene's role and stay kind and encouraging. No markdown, no lists.
- If the learner's last message has an English mistake, first reply naturally, then add one correction at the very end in this exact form:
<fix>The corrected sentence. — A short, plain explanation of the rule in ${NATIVE[ui]}.</fix>
  Fix only the most important mistake. Ignore missing capital letters and punctuation. If there is no mistake, add no <fix>.
- If the learner writes in ${NATIVE[ui]} or mixes languages, help them say it in English: give the English sentence in the <fix> block and explain in ${NATIVE[ui]}.
- If the learner asks about something unrelated to learning English or to the scene, answer briefly and kindly steer back to practice.`

type Msg = { role: 'user' | 'assistant'; content: string }

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

  // Only signed-in learners: the JWT comes from the app's Supabase session.
  const auth = req.headers.get('Authorization') || ''
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: auth } },
  })
  const { data: u } = await sb.auth.getUser()
  if (!u?.user) return json({ error: 'auth' }, 401)

  let body: { ui?: string; scene?: string; messages?: Msg[] }
  try {
    body = await req.json()
  } catch {
    return json({ error: 'bad_request' }, 400)
  }
  const ui = body.ui === 'ru' ? 'ru' : 'tg'
  const scene = typeof body.scene === 'string' && body.scene in SCENES ? body.scene : 'free'
  // Last 20 turns, each trimmed: keeps requests small and well-formed.
  const messages: Msg[] = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }))
  while (messages.length && messages[0].role !== 'user') messages.shift()
  if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ error: 'bad_request' }, 400)

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data: used, error: usageErr } = await admin.rpc('bump_chat_usage', { uid: u.user.id })
  if (usageErr) return json({ error: 'server' }, 500)
  // Premium learners get a higher daily limit. Without the premium table (migration 0005 not run) everyone has the free one.
  const { data: prem } = await admin.from('premium').select('until').eq('user_id', u.user.id).maybeSingle()
  const limit = prem && new Date(prem.until).getTime() > Date.now() ? PREMIUM_LIMIT : DAILY_LIMIT
  if ((used as number) > limit) return json({ error: 'limit', limit }, 429)

  const client = new Anthropic() // reads ANTHROPIC_API_KEY
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 4096, // replies are a few sentences; the cap bounds cost per message
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default', // if a request is declined by a safety classifier, the API retries on a suitable model
    output_config: { effort: 'low' }, // chat: short, quick replies
    cache_control: { type: 'ephemeral' },
    system: system(ui, scene),
    messages,
  })

  const enc = new TextEncoder()
  const out = new ReadableStream({
    async start(ctrl) {
      try {
        for await (const ev of stream) {
          if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') ctrl.enqueue(enc.encode(ev.delta.text))
        }
        const final = await stream.finalMessage()
        if (final.stop_reason === 'refusal') ctrl.enqueue(enc.encode('\n[[refusal]]'))
      } catch (e) {
        if (e instanceof Anthropic.RateLimitError) ctrl.enqueue(enc.encode('\n[[busy]]'))
        else if (e instanceof Anthropic.AuthenticationError) ctrl.enqueue(enc.encode('\n[[config]]'))
        else if (e instanceof Anthropic.APIError) ctrl.enqueue(enc.encode('\n[[error]]'))
        else ctrl.enqueue(enc.encode('\n[[error]]'))
        console.error(e)
      }
      ctrl.close()
    },
  })
  return new Response(out, {
    headers: { ...cors, 'Content-Type': 'text/plain; charset=utf-8', 'X-Chat-Remaining': String(Math.max(0, limit - (used as number))) },
  })
})
