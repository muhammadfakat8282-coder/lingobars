-- Review memory: word -> { b: box, due: day }. Safe to run more than once.
alter table public.profiles add column if not exists srs jsonb not null default '{}'::jsonb;
