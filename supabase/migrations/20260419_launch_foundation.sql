create table if not exists public.reports (
  id text primary key,
  reason text not null,
  details text not null,
  status text not null default 'pending',
  fingerprint_key text,
  created_at timestamptz not null default now()
);

create table if not exists public.advisor_usage (
  fingerprint_key text not null,
  day text not null,
  count integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (fingerprint_key, day)
);

create table if not exists public.advisor_requests (
  id text primary key,
  question text not null,
  profile_json jsonb not null default '{}'::jsonb,
  answer text not null,
  confidence text,
  citations_json jsonb not null default '[]'::jsonb,
  mode text not null,
  fingerprint_key text,
  created_at timestamptz not null default now()
);

create table if not exists public.saved_country_shortlists (
  user_id uuid not null,
  slug text not null,
  status text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, slug)
);

create table if not exists public.saved_university_shortlists (
  user_id uuid not null,
  slug text not null,
  status text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, slug)
);

alter table public.saved_country_shortlists enable row level security;
alter table public.saved_university_shortlists enable row level security;

create policy "Users can read their own saved countries"
on public.saved_country_shortlists
for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their own saved countries"
on public.saved_country_shortlists
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their own saved countries"
on public.saved_country_shortlists
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own saved countries"
on public.saved_country_shortlists
for delete
to authenticated
using (auth.uid() = user_id);

create policy "Users can read their own saved universities"
on public.saved_university_shortlists
for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their own saved universities"
on public.saved_university_shortlists
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their own saved universities"
on public.saved_university_shortlists
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own saved universities"
on public.saved_university_shortlists
for delete
to authenticated
using (auth.uid() = user_id);
