-- Course choice, pinyin setting and HSK practice-test scores. Safe to run more than once.
alter table public.profiles add column if not exists prefs jsonb not null default '{}'::jsonb;
