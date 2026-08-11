-- StudyJatra's fresh Hostever PostgreSQL schema.
-- This replaces the optional Supabase persistence path for new launches.

create table if not exists "user" (
  id text primary key,
  name text not null,
  email text not null unique,
  "emailVerified" boolean not null default false,
  image text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);

create table if not exists "session" (
  id text primary key,
  "expiresAt" timestamptz not null,
  token text not null unique,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  "ipAddress" text,
  "userAgent" text,
  "userId" text not null references "user" (id) on delete cascade
);

create index if not exists session_user_id_idx on "session" ("userId");
create index if not exists session_expires_at_idx on "session" ("expiresAt");

create table if not exists account (
  id text primary key,
  "accountId" text not null,
  "providerId" text not null,
  "userId" text not null references "user" (id) on delete cascade,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  scope text,
  password text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  unique ("providerId", "accountId")
);

create index if not exists account_user_id_idx on account ("userId");

create table if not exists verification (
  id text primary key,
  identifier text not null,
  value text not null,
  "expiresAt" timestamptz not null,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);

create index if not exists verification_identifier_idx on verification (identifier);
create index if not exists verification_expires_at_idx on verification ("expiresAt");

create table if not exists reports (
  id text primary key,
  reason text not null,
  details text not null,
  status text not null default 'pending' check (status in ('pending', 'reviewing', 'resolved', 'dismissed')),
  fingerprint_key text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by text
);

create index if not exists reports_status_created_at_idx on reports (status, created_at desc);

create table if not exists advisor_usage (
  fingerprint_key text not null,
  day text not null,
  count integer not null default 0 check (count >= 0),
  updated_at timestamptz not null default now(),
  primary key (fingerprint_key, day)
);

create table if not exists report_usage (
  fingerprint_key text not null,
  day text not null,
  count integer not null default 0 check (count >= 0),
  updated_at timestamptz not null default now(),
  primary key (fingerprint_key, day)
);

create table if not exists advisor_requests (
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

create table if not exists report_moderation_events (
  id bigint generated always as identity primary key,
  report_id text not null references reports (id) on delete cascade,
  from_status text not null check (from_status in ('pending', 'reviewing', 'resolved', 'dismissed')),
  to_status text not null check (to_status in ('pending', 'reviewing', 'resolved', 'dismissed')),
  reviewer text not null,
  created_at timestamptz not null default now()
);

create index if not exists report_moderation_events_report_created_idx
  on report_moderation_events (report_id, created_at desc);

create table if not exists saved_country_shortlists (
  user_id text not null references "user" (id) on delete cascade,
  slug text not null,
  status text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, slug)
);

create table if not exists saved_university_shortlists (
  user_id text not null references "user" (id) on delete cascade,
  slug text not null,
  status text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, slug)
);

create index if not exists saved_country_shortlists_updated_idx
  on saved_country_shortlists (user_id, updated_at desc);
create index if not exists saved_university_shortlists_updated_idx
  on saved_university_shortlists (user_id, updated_at desc);
