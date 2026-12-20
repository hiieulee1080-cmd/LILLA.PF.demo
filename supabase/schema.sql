-- LUMEA fragrance research schema
-- Run in the Supabase SQL editor after creating a project.
-- The publishable key is used in the application. NEVER expose a secret/service-role key.

create extension if not exists pgcrypto;

create table if not exists public.research_registrations (
  id uuid primary key default gen_random_uuid(),
  display_name text,
  email text,
  contact_phone text,
  city text,
  country text,
  fragrance_interests text[] not null default '{}',
  preferred_language text not null default 'vi' check (preferred_language in ('vi', 'en', 'ko')),
  notes text,
  consent_research boolean not null check (consent_research = true),
  consent_updates boolean not null default false,
  created_at timestamptz not null default now(),
  constraint research_interests_valid check (fragrance_interests <@ array['veil-of-winter-blossom', 'quiet-masculinity', 'osmanthus-skin']::text[]),
  constraint research_contact_required check (nullif(trim(email), '') is not null or nullif(trim(contact_phone), '') is not null)
);

-- Migration for an existing LUMEA database created with an earlier schema.
alter table public.research_registrations alter column email drop not null;
alter table public.research_registrations add column if not exists contact_phone text;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'research_contact_required') then
    alter table public.research_registrations add constraint research_contact_required
      check (nullif(trim(email), '') is not null or nullif(trim(contact_phone), '') is not null) not valid;
  end if;
end $$;

create table if not exists public.fragrance_evaluations (
  id uuid primary key default gen_random_uuid(),
  fragrance_slug text not null check (fragrance_slug in ('veil-of-winter-blossom', 'quiet-masculinity', 'osmanthus-skin')),
  first_impression text,
  pleasantness smallint check (pleasantness between 1 and 7),
  distinctiveness smallint check (distinctiveness between 1 and 7),
  balance smallint check (balance between 1 and 7),
  everyday_suitability smallint check (everyday_suitability between 1 and 7),
  freshness smallint check (freshness between 1 and 7),
  sweetness smallint check (sweetness between 1 and 7),
  intensity smallint check (intensity between 1 and 7),
  development_notes text,
  character_descriptors text[] not null default '{}',
  reexperience_intent text check (reexperience_intent in ('yes', 'maybe', 'no')),
  purchase_intent text check (purchase_intent in ('yes', 'maybe', 'no', 'unsure')),
  liked_most text,
  suggested_change text,
  comments text,
  consent_research boolean not null check (consent_research = true),
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consent_updates boolean not null check (consent_updates = true),
  created_at timestamptz not null default now()
);

create table if not exists public.research_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null check (event_name in (
    'homepage_visit', 'fragrance_card_click', 'fragrance_detail_view', 'comparison_tool_usage',
    'testing_page_visit', 'participation_form_started', 'participation_form_submitted',
    'evaluation_form_started', 'evaluation_form_submitted', 'newsletter_opt_in'
  )),
  fragrance_slug text check (fragrance_slug is null or fragrance_slug in ('veil-of-winter-blossom', 'quiet-masculinity', 'osmanthus-skin')),
  path text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.brand_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create index if not exists registrations_created_at_idx on public.research_registrations (created_at desc);
create index if not exists evaluations_created_at_idx on public.fragrance_evaluations (created_at desc);
create index if not exists evaluations_fragrance_idx on public.fragrance_evaluations (fragrance_slug, created_at desc);
create index if not exists events_created_at_idx on public.research_events (created_at desc);
create index if not exists events_name_idx on public.research_events (event_name, created_at desc);

alter table public.research_registrations enable row level security;
alter table public.fragrance_evaluations enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.research_events enable row level security;
alter table public.brand_admins enable row level security;

-- Anonymous visitors may only add records. They cannot read, update or delete any private data.
drop policy if exists "anon insert research registrations" on public.research_registrations;
create policy "anon insert research registrations" on public.research_registrations
  for insert to anon with check (consent_research = true);

drop policy if exists "anon insert fragrance evaluations" on public.fragrance_evaluations;
create policy "anon insert fragrance evaluations" on public.fragrance_evaluations
  for insert to anon with check (consent_research = true);

drop policy if exists "anon insert newsletter subscribers" on public.newsletter_subscribers;
create policy "anon insert newsletter subscribers" on public.newsletter_subscribers
  for insert to anon with check (consent_updates = true);

drop policy if exists "anon insert research events" on public.research_events;
create policy "anon insert research events" on public.research_events
  for insert to anon with check (true);

-- Authenticated access requires an explicit row in brand_admins.
drop policy if exists "admins read registrations" on public.research_registrations;
create policy "admins read registrations" on public.research_registrations
  for select to authenticated using (exists (select 1 from public.brand_admins b where b.user_id = auth.uid()));

drop policy if exists "admins read evaluations" on public.fragrance_evaluations;
create policy "admins read evaluations" on public.fragrance_evaluations
  for select to authenticated using (exists (select 1 from public.brand_admins b where b.user_id = auth.uid()));

drop policy if exists "admins read events" on public.research_events;
create policy "admins read events" on public.research_events
  for select to authenticated using (exists (select 1 from public.brand_admins b where b.user_id = auth.uid()));

drop policy if exists "admins read newsletter subscribers" on public.newsletter_subscribers;
create policy "admins read newsletter subscribers" on public.newsletter_subscribers
  for select to authenticated using (exists (select 1 from public.brand_admins b where b.user_id = auth.uid()));

drop policy if exists "admins can see own admin record" on public.brand_admins;
create policy "admins can see own admin record" on public.brand_admins
  for select to authenticated using (user_id = auth.uid());

-- After creating an Auth user in Supabase, grant administrator access manually:
-- insert into public.brand_admins (user_id) values ('<AUTH_USER_UUID>');
