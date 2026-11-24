-- Run this SQL in your Supabase Dashboard -> SQL Editor

create table if not exists public.amalia_progress (
  profile_id text primary key,
  state_json jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.amalia_mission_logs (
  id bigint generated always as identity primary key,
  profile_id text not null default 'amalia',
  world_title text not null,
  level integer not null,
  score integer not null,
  total integer not null,
  stars integer not null,
  played_at timestamptz not null default now()
);

-- Enable Row Level Security (private family app policy using anon key)
alter table public.amalia_progress enable row level security;
alter table public.amalia_mission_logs enable row level security;

create policy "Allow amalia progress read/write"
  on public.amalia_progress
  for all
  using (profile_id = 'amalia')
  with check (profile_id = 'amalia');

create policy "Allow amalia mission logs insert/read"
  on public.amalia_mission_logs
  for all
  using (profile_id = 'amalia')
  with check (profile_id = 'amalia');
