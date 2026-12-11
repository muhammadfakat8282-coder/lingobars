-- Emails to learners (welcome, and a Premium reminder a few days later), sent by the bars-mail function through Resend.
-- Run after the bars-mail function is deployed and RESEND_API_KEY is set. Safe to run more than once.

-- Which email each learner got (one of each kind), and who asked for no more emails. Service role only.
create table if not exists public.mail_log (
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null,
  sent_at timestamptz not null default now(),
  primary key (user_id, kind)
);
create table if not exists public.mail_optout (
  user_id uuid primary key references auth.users (id) on delete cascade,
  at timestamptz not null default now()
);
alter table public.mail_log enable row level security;
alter table public.mail_optout enable row level security;
grant all on table public.mail_log, public.mail_optout to service_role;
revoke all on table public.mail_log, public.mail_optout from anon, authenticated;

-- Learners due an email of this kind: confirmed address, account between `after` and `after + 3 days` old
-- (so nobody gets a late, stale one), not opted out, not sent this kind yet, no Premium.
create or replace function public.mail_due(p_kind text, p_after interval, p_limit int default 50)
returns table (user_id uuid, email text, ui text)
language sql security definer set search_path = public as $$
  select u.id, u.email::text, coalesce(p.ui, 'tg')
  from auth.users u left join public.profiles p on p.id = u.id
  where u.email is not null and u.email_confirmed_at is not null
    and u.created_at <= now() - p_after and u.created_at > now() - p_after - interval '3 days'
    and not exists (select 1 from public.mail_optout o where o.user_id = u.id)
    and not exists (select 1 from public.mail_log l where l.user_id = u.id and l.kind = p_kind)
    and not exists (select 1 from public.premium m where m.user_id = u.id and m.until > now())
  order by u.created_at
  limit p_limit;
$$;
revoke all on function public.mail_due(text, interval, int) from public, anon, authenticated;
grant execute on function public.mail_due(text, interval, int) to service_role;

-- Every 15 minutes, ask the function to send what is due.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule(
  'bars-mail',
  '*/15 * * * *',
  $$ select net.http_post(
       url := 'https://lemhjfaczqippwahfloh.supabase.co/functions/v1/bars-mail',
       headers := '{"Content-Type": "application/json"}'::jsonb,
       body := '{"action": "send"}'::jsonb
     ) $$
);
