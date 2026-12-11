-- Premium: who has it and until when. Safe to run more than once.
-- A learner can only read their own row. Only the service role (a payment webhook later,
-- or you in Supabase → SQL Editor) can write it, so nobody can give themselves Premium.
create table if not exists public.premium (
  user_id uuid primary key references auth.users (id) on delete cascade,
  until timestamptz not null,
  source text not null default 'manual',   -- manual | gift | school | web | apple | google
  updated_at timestamptz not null default now()
);
alter table public.premium enable row level security;
drop policy if exists "own premium: read" on public.premium;
create policy "own premium: read" on public.premium for select using (auth.uid() = user_id);
-- Newer Supabase projects do not grant table access by default: signed-in learners may read (RLS limits it to their own row).
grant select on public.premium to authenticated;

-- Give someone Premium by email, from SQL Editor (adds days to what is left):
--   select public.grant_premium('learner@example.com', 30);
--   select public.grant_premium('learner@example.com', 365, 'school');
create or replace function public.grant_premium(p_email text, p_days int, p_source text default 'manual') returns timestamptz
language plpgsql security definer set search_path = public as $$
declare
  uid uuid;
  result timestamptz;
begin
  select id into uid from auth.users where lower(email) = lower(p_email);
  if uid is null then raise exception 'no account with email %', p_email; end if;
  insert into public.premium (user_id, until, source) values (uid, now() + make_interval(days => p_days), p_source)
  on conflict (user_id) do update
    set until = greatest(premium.until, now()) + make_interval(days => p_days), source = p_source, updated_at = now()
  returning until into result;
  return result;
end $$;
revoke all on function public.grant_premium(text, int, text) from public, anon, authenticated;

-- Tables and functions made through the SQL API get no default grants: the service role (Edge Functions) needs them.
grant all on table public.premium to service_role;
grant execute on function public.grant_premium(text, int, text) to service_role;
