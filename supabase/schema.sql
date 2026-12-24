-- TopicScope schema. Run in the Supabase SQL editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, brand_name text, competitors text[] default '{}',
  plan text not null default 'free' check (plan in ('free','essentials','business')),
  credits_used int not null default 0,
  credits_period_start date not null default date_trunc('month', now())::date,
  created_at timestamptz default now()
);
create table if not exists public.discovery_runs (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  seed text not null, results jsonb not null, created_at timestamptz default now());
create table if not exists public.tracked_prompts (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  prompt text not null, created_at timestamptz default now());
create table if not exists public.prompt_checks (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  prompt_id uuid not null references public.tracked_prompts(id) on delete cascade,
  engine text not null, answer text not null, brand_mentioned boolean not null, competitors_mentioned text[] default '{}',
  created_at timestamptz default now());
create table if not exists public.drafts (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  target_query text not null, brief jsonb, body text, created_at timestamptz default now());
create table if not exists public.monitored_pages (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  url text not null, target_query text, created_at timestamptz default now());
create table if not exists public.page_events (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  page_id uuid not null references public.monitored_pages(id) on delete cascade,
  kind text not null check (kind in ('check','update')), position int, mentioned boolean, note text,
  created_at timestamptz default now());
create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id), plan text not null,
  activated_by text not null, created_at timestamptz default now());

create index on public.discovery_runs(user_id, created_at desc);
create index on public.tracked_prompts(user_id);
create index on public.prompt_checks(prompt_id, created_at desc);
create index on public.drafts(user_id, created_at desc);
create index on public.monitored_pages(user_id);
create index on public.page_events(page_id, created_at);

do $$ declare t text; begin
  foreach t in array array['discovery_runs','tracked_prompts','prompt_checks','drafts','monitored_pages','page_events'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "own rows" on public.%I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

alter table public.profiles enable row level security;
alter table public.payment_events enable row level security;
create policy "read own profile" on public.profiles for select using (id = auth.uid());
-- Users may edit brand details only; plan and credits are server-controlled (service role).
create policy "update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from authenticated;
grant update (full_name, brand_name, competitors) on public.profiles to authenticated;
create policy "read own payments" on public.payment_events for select using (user_id = auth.uid());

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name') on conflict do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(), name text, email text not null, message text not null, created_at timestamptz default now());
alter table public.contact_messages enable row level security; -- no policies: inserted via service role only

-- Table privileges for the API roles. Safe to run more than once. Row-level security still applies.
grant usage on schema public to anon, authenticated, service_role;
grant all on public.profiles, public.discovery_runs, public.tracked_prompts, public.prompt_checks, public.drafts,
  public.monitored_pages, public.page_events, public.payment_events, public.contact_messages to service_role;
grant select, insert, update, delete on public.discovery_runs, public.tracked_prompts, public.prompt_checks,
  public.drafts, public.monitored_pages, public.page_events to authenticated;
grant select on public.profiles, public.payment_events to authenticated;
-- Users can never change their own plan or credits.
revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (full_name, brand_name, competitors) on public.profiles to authenticated;
-- Profiles for accounts created before the signup trigger existed.
insert into public.profiles (id, full_name) select id, raw_user_meta_data->>'full_name' from auth.users on conflict do nothing;
