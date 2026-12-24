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
