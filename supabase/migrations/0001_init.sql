-- Safe to run more than once.
-- Lingobars: learner profiles (progress synced across devices) and AI chat usage limits.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  ui text check (ui in ('tg', 'ru')),
  goal int not null default 10,
  xp int not null default 0,
  done jsonb not null default '{}'::jsonb,
  words text[] not null default '{}',
  streak int not null default 0,
  best int not null default 0,
  last_day text not null default '',
  today_xp int not null default 0,
  today_day text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "own profile: read" on public.profiles;
create policy "own profile: read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile: insert" on public.profiles;
create policy "own profile: insert" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "own profile: update" on public.profiles;
create policy "own profile: update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- A profile row for every new account.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Messages each learner sent to Bars per day, so the AI bill stays bounded.
create table if not exists public.chat_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  count int not null default 0,
  primary key (user_id, day)
);

alter table public.chat_usage enable row level security;
drop policy if exists "own usage: read" on public.chat_usage;
create policy "own usage: read" on public.chat_usage for select using (auth.uid() = user_id);

-- Called by the bars-chat function (service role): adds one message, returns today's total.
create or replace function public.bump_chat_usage(uid uuid) returns int
language sql security definer set search_path = public as $$
  insert into public.chat_usage (user_id, day, count) values (uid, current_date, 1)
  on conflict (user_id, day) do update set count = chat_usage.count + 1
  returning count;
$$;
revoke all on function public.bump_chat_usage(uuid) from public, anon, authenticated;

-- Tables and functions made through the SQL API get no default grants: the bars-chat function's service role needs them.
grant all on table public.chat_usage to service_role;
grant execute on function public.bump_chat_usage(uuid) to service_role;
