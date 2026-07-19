create table if not exists public.source_registry (
  id text primary key,
  country text not null,
  topic text not null,
  url text not null unique,
  authority text not null check (authority in ('government', 'university', 'scholarship-owner', 'official-destination', 'community')),
  refresh_risk text not null check (refresh_risk in ('critical', 'high', 'standard', 'evergreen')),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.source_snapshots (
  id uuid primary key default gen_random_uuid(),
  source_id text not null references public.source_registry(id) on delete cascade,
  fetched_at timestamptz not null default now(),
  check_status text not null,
  content_hash text,
  previous_content_hash text,
  change_state text not null check (change_state in ('changed', 'unchanged', 'initial', 'check-failed')),
  title text,
  description text,
  snippet text,
  raw_location text,
  created_at timestamptz not null default now()
);

create index if not exists source_snapshots_source_id_fetched_at_idx
on public.source_snapshots (source_id, fetched_at desc);

create table if not exists public.fact_claims (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id text not null,
  field_key text not null,
  value_json jsonb not null,
  source_id text not null references public.source_registry(id),
  source_snapshot_id uuid references public.source_snapshots(id),
  authority text not null,
  effective_from date,
  effective_until date,
  last_successfully_verified_at timestamptz,
  next_review_at timestamptz not null,
  status text not null check (status in ('draft', 'review', 'published', 'stale', 'superseded', 'rejected')),
  reviewer_note text,
  approved_by uuid,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists fact_claims_entity_idx
on public.fact_claims (entity_type, entity_id, field_key, status);

create index if not exists fact_claims_review_idx
on public.fact_claims (status, next_review_at);

create table if not exists public.fact_versions (
  id uuid primary key default gen_random_uuid(),
  fact_claim_id uuid not null references public.fact_claims(id) on delete cascade,
  value_json jsonb not null,
  source_snapshot_id uuid references public.source_snapshots(id),
  change_reason text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.fact_review_tasks (
  id uuid primary key default gen_random_uuid(),
  source_id text references public.source_registry(id) on delete set null,
  fact_claim_id uuid references public.fact_claims(id) on delete set null,
  task_type text not null check (task_type in ('source-failed', 'source-changed', 'fact-due', 'fact-conflict', 'manual-check')),
  priority text not null check (priority in ('critical', 'high', 'standard', 'low')),
  status text not null default 'open' check (status in ('open', 'in-progress', 'resolved', 'dismissed')),
  detail text not null,
  assigned_to uuid,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists fact_review_tasks_queue_idx
on public.fact_review_tasks (status, priority, created_at desc);

create table if not exists public.community_signals (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('facebook', 'instagram', 'reddit', 'youtube', 'tiktok', 'other')),
  source_url text not null,
  country text,
  topic text not null,
  signal_type text not null check (signal_type in ('question', 'misinformation', 'sentiment', 'content-request', 'consultancy-claim')),
  summary text not null,
  evidence_json jsonb not null default '{}'::jsonb,
  contains_personal_data boolean not null default false,
  status text not null default 'review' check (status in ('review', 'approved', 'rejected', 'aggregated')),
  created_at timestamptz not null default now()
);

alter table public.source_registry enable row level security;
alter table public.source_snapshots enable row level security;
alter table public.fact_claims enable row level security;
alter table public.fact_versions enable row level security;
alter table public.fact_review_tasks enable row level security;
alter table public.community_signals enable row level security;

comment on table public.community_signals is
  'Research signals only. Community content must never be promoted directly into official factual guidance.';
