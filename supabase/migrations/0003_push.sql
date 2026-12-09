-- Daily reminders (Web Push). Run once in Supabase → SQL Editor, after deploying the bars-push function.

-- Push subscriptions: one row per device. Only the bars-push function (service role) reads or writes them.
create table if not exists public.push_subs (
  endpoint text primary key,
  sub jsonb not null,
  remind_min int not null default 1140,   -- minutes past local midnight (19:00)
  tz text not null default 'UTC',
  ui text not null default 'tg',
  last_active date,                        -- local day the learner last practised
  last_sent date,                          -- local day the last reminder went out
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;

-- The VAPID key pair, made by the function on first use. No policies: only the service role can see it.
create table if not exists public.app_keys (
  id int primary key,
  pub text not null,
  priv jsonb not null
);
alter table public.app_keys enable row level security;

-- Every 15 minutes, ask the function to send the reminders that are due.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule(
  'bars-push-reminders',
  '*/15 * * * *',
  $$ select net.http_post(
       url := 'https://lemhjfaczqippwahfloh.supabase.co/functions/v1/bars-push',
       headers := '{"Content-Type": "application/json"}'::jsonb,
       body := '{"action": "send"}'::jsonb
     ) $$
);

-- Tables made through the SQL API get no default grants: the function's service role needs them.
grant all on table public.app_keys, public.push_subs to service_role;
revoke all on table public.app_keys, public.push_subs from anon, authenticated;
