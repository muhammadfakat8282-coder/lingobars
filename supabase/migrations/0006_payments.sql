-- Payments through Alif (WebCheckout). Safe to run more than once. Needs 0005_premium.sql first.
-- The alif-pay function (service role) writes every row; a learner can only read their own.
create table if not exists public.payments (
  order_id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null check (plan in ('month', 'year')),
  amount numeric(10, 2) not null,
  gate text not null,
  status text not null default 'pending',   -- pending | ok | failed | canceled
  transaction_id text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists payments_user on public.payments (user_id, created_at desc);
alter table public.payments enable row level security;
drop policy if exists "own payments: read" on public.payments;
create policy "own payments: read" on public.payments for select using (auth.uid() = user_id);
grant select on public.payments to authenticated;

-- Premium for a user id (the email version, grant_premium, is for giving it by hand).
create or replace function public.grant_premium_to(p_user uuid, p_days int, p_source text) returns timestamptz
language sql security definer set search_path = public as $$
  insert into public.premium (user_id, until, source) values (p_user, now() + make_interval(days => p_days), p_source)
  on conflict (user_id) do update
    set until = greatest(premium.until, now()) + make_interval(days => p_days), source = p_source, updated_at = now()
  returning until;
$$;
revoke all on function public.grant_premium_to(uuid, int, text) from public, anon, authenticated;

-- A confirmed payment: marks the order paid and adds its days, once. A repeated callback changes nothing.
create or replace function public.payment_ok(p_order text, p_txn text) returns timestamptz
language plpgsql security definer set search_path = public as $$
declare
  p public.payments;
begin
  update public.payments set status = 'ok', transaction_id = p_txn, paid_at = now()
    where order_id = p_order and status = 'pending'
    returning * into p;
  if not found then return null; end if;
  return public.grant_premium_to(p.user_id, case p.plan when 'year' then 365 else 30 end, 'alif');
end $$;
revoke all on function public.payment_ok(text, text) from public, anon, authenticated;

-- Tables and functions made through the SQL API get no default grants: the service role (Edge Functions) needs them.
grant all on table public.payments to service_role;
grant execute on function public.grant_premium_to(uuid, int, text) to service_role;
grant execute on function public.payment_ok(text, text) to service_role;
