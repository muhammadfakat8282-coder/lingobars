// Deletes the signed-in learner's account and all their data (Google Play requires in-app account deletion).
// A Supabase Edge Function (Deno) with "Verify JWT" on. No secrets: SUPABASE_URL, SUPABASE_ANON_KEY and
// SUPABASE_SERVICE_ROLE_KEY are set by Supabase. Every table that holds a learner's data references auth.users
// with "on delete cascade", so deleting the user removes the rest.
//
// POST /bars-delete  (Authorization: Bearer <the learner's access token>) → { deleted: true }
import { createClient } from 'npm:@supabase/supabase-js@2'

const URL = Deno.env.get('SUPABASE_URL')!
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors })
  if (req.method !== 'POST') return json({ error: 'method' }, 405)
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return json({ error: 'auth' }, 401)
  const anon = createClient(URL, Deno.env.get('SUPABASE_ANON_KEY')!)
  const { data, error } = await anon.auth.getUser(token)
  if (error || !data.user) return json({ error: 'auth' }, 401)
  const admin = createClient(URL, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
  const { error: e } = await admin.auth.admin.deleteUser(data.user.id)
  if (e) return json({ error: 'failed' }, 500)
  return json({ deleted: true })
})
