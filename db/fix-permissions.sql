-- Fix: grant table access to Supabase API roles (anon + authenticated)
-- Run this in Supabase SQL Editor if you see "permission denied for table prompts"

grant usage on schema public to anon, authenticated;

grant select on table public.prompts to anon, authenticated;

grant select, insert, update, delete on table public.sessions to authenticated;

-- Ensure RLS policies exist (safe to re-run)
alter table public.prompts enable row level security;
alter table public.sessions enable row level security;

drop policy if exists "prompts_public_select" on public.prompts;
create policy "prompts_public_select" on public.prompts
  for select to anon, authenticated
  using (true);

drop policy if exists "users_manage_sessions" on public.sessions;
create policy "users_manage_sessions" on public.sessions
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
