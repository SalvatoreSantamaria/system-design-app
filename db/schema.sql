-- Supabase schema for prompts and sessions (run in Supabase SQL editor)

create table if not exists prompts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  category text,
  difficulty text,
  tags text[],
  sample_solution jsonb,
  follow_up_questions jsonb,
  created_at timestamptz default now()
);

create table if not exists sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  prompt_id uuid references prompts(id) on delete set null,
  nodes jsonb,
  edges jsonb,
  notes text,
  status text default 'in_progress',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Simple seed: one example prompt
insert into prompts (title, description, category, difficulty, tags, sample_solution, follow_up_questions)
values (
  'Design a URL shortener',
  'Design a service that shortens long URLs and redirects users to the original URL.',
  'scalability',
  'medium',
  array['cache','read-heavy'],
  '{"nodes": [{"id": "1", "type":"client", "data": {"label":"Client"}, "position": {"x":0,"y":0}}, {"id":"2","type":"loadbalancer","data":{"label":"LB"}, "position":{"x":200,"y":0}}, {"id":"3","type":"api","data":{"label":"API"}, "position":{"x":400,"y":0}}, {"id":"4","type":"db","data":{"label":"DB"}, "position":{"x":600,"y":0}}], "edges": [{"id":"e1-2","source":"1","target":"2"},{"id":"e2-3","source":"2","target":"3"},{"id":"e3-4","source":"3","target":"4"}] }'::jsonb,
  '[["What are the functional requirements?"],["How would you store the mappings?"],["How would you scale reads?"]]'::jsonb
);

-- Enable Row Level Security and policies
-- Prompts: readable by anyone (SELECT allowed), but mutations are restricted
alter table prompts enable row level security;

drop policy if exists "prompts_public_select" on prompts;
create policy "prompts_public_select" on prompts
  for select to anon, authenticated
  using (true);

-- Do not create a general INSERT/UPDATE/DELETE policy for prompts; manage prompts via
-- the Supabase dashboard or with a server-side (service role) script.

-- Sessions: only the owning user (auth.uid()) may SELECT/INSERT/UPDATE/DELETE their sessions
alter table sessions enable row level security;

drop policy if exists "users_manage_sessions" on sessions;
create policy "users_manage_sessions" on sessions
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Table privileges for Supabase API roles
grant usage on schema public to anon, authenticated, service_role;
grant select on table public.prompts to anon, authenticated, service_role;
grant select, insert, update, delete on table public.sessions to authenticated, service_role;

-- Trigger to keep `updated_at` current on sessions
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_set_updated_at on sessions;
create trigger trg_set_updated_at before update on sessions
for each row execute procedure set_updated_at();

-- Notes on using this SQL:
-- 1) Run this entire file in the Supabase SQL editor to create tables, policies, trigger, and seed prompt(s).
-- 2) To seed more prompts programmatically, use the seed script `db/seed.js` with your SUPABASE_SERVICE_ROLE_KEY.
