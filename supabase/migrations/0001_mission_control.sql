-- Sugar Is Monster Mission Control — Supabase Postgres Schema (v1.0)
-- Run in Supabase SQL Editor or via `supabase db push`

create extension if not exists "pgcrypto";

-- 1. Platform OAuth/API Connections (tokens encrypted server-side via AES-256-GCM)
create table if not exists public.platform_connections (
  platform text primary key check (platform in ('youtube', 'instagram', 'tiktok', 'web')),
  account_handle text not null,
  profile_url text not null,
  status text not null default 'disconnected' check (status in ('live', 'connected', 'stale', 'error', 'disconnected')),
  encrypted_tokens text,
  token_expires_at timestamptz,
  last_synced_at timestamptz,
  last_error text,
  quota_used_today integer not null default 0,
  quota_daily_limit integer not null default 10000,
  updated_at timestamptz not null default now()
);

-- Seed default 4 platforms from brand-guidelines.md & Social Media workflow
insert into public.platform_connections (platform, account_handle, profile_url, status, quota_daily_limit)
values
  ('web', 'sugarismonster.my.id', 'https://sugarismonster.my.id', 'live', 100000),
  ('youtube', '@sugarismonster', 'https://www.youtube.com/@sugarismonster', 'disconnected', 10000),
  ('instagram', '@sugarismonster', 'https://www.instagram.com/sugarismonster', 'disconnected', 4800),
  ('tiktok', '@sugarismonster', 'https://www.tiktok.com/@sugarismonster', 'disconnected', 2400)
on conflict (platform) do nothing;

-- 2. Time-Series Platform Snapshots
create table if not exists public.platform_snapshots (
  id uuid primary key default gen_random_uuid(),
  platform text not null references public.platform_connections(platform) on delete cascade,
  captured_at timestamptz not null default now(),
  followers integer not null default 0,
  total_views bigint not null default 0,
  total_likes bigint not null default 0,
  total_comments bigint not null default 0,
  total_shares bigint not null default 0,
  watch_through_pct numeric(5,2),
  active_visitors_5m integer not null default 0
);

create index if not exists idx_platform_snapshots_lookup
  on public.platform_snapshots (platform, captured_at desc);

-- 3. Cross-Platform Content & Monster Attribution Metrics
create table if not exists public.content_metrics (
  id uuid primary key default gen_random_uuid(),
  platform text not null references public.platform_connections(platform) on delete cascade,
  external_id text not null,
  monster_slug text, -- maps to 'es-teh-jumbo' | 'boba-milk-tea' | 'kopi-susu-gula-aren' | 'es-krim-minuman-kekinian'
  title text not null,
  content_type text not null default 'short', -- 'short' | 'reel' | 'carousel' | 'tiktok' | 'dossier'
  published_at timestamptz not null default now(),
  views bigint not null default 0,
  likes integer not null default 0,
  comments integer not null default 0,
  shares integer not null default 0,
  saves integer not null default 0,
  avg_view_pct numeric(5,2),
  permalink text,
  updated_at timestamptz not null default now(),
  unique (platform, external_id)
);

create index if not exists idx_content_metrics_monster
  on public.content_metrics (monster_slug, platform);

-- 4. First-Party Cookieless Website Telemetry (Zero PII — safe for Indonesian families & kids)
create table if not exists public.web_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null check (
    event_name in ('page_view', 'hero_unmask', 'cek_gula_run', 'whatsapp_share', 'outbound_social', 'transcript_open')
  ),
  route text not null,
  monster_slug text,
  meta_json jsonb not null default '{}'::jsonb,
  session_hash text not null, -- daily rotating anonymous hash (never IP/PII)
  created_at timestamptz not null default now()
);

create index if not exists idx_web_events_created_at
  on public.web_events (created_at desc);

create index if not exists idx_web_events_name_created
  on public.web_events (event_name, created_at desc);

-- 5. Unified Comment & "Vote Next Monster" Inbox
create table if not exists public.comment_inbox (
  id uuid primary key default gen_random_uuid(),
  platform text not null references public.platform_connections(platform) on delete cascade,
  external_comment_id text not null,
  content_external_id text,
  author_name text not null,
  body text not null,
  detected_monster_vote text, -- auto-tagged e.g. 'Boba Milk Tea', 'Susu Kemasan', 'Kopi Susu', etc.
  sentiment_tag text not null default 'neutral' check (sentiment_tag in ('positive', 'question', 'vote', 'neutral')),
  published_at timestamptz not null default now(),
  is_reviewed boolean not null default false,
  unique (platform, external_comment_id)
);

create index if not exists idx_comment_inbox_published
  on public.comment_inbox (published_at desc);

-- 6. Real-Time Anomaly & System Alerts
create table if not exists public.alert_events (
  id uuid primary key default gen_random_uuid(),
  severity text not null check (severity in ('info', 'spike', 'warning', 'error')),
  platform text not null references public.platform_connections(platform) on delete cascade,
  title text not null,
  detail text not null,
  created_at timestamptz not null default now(),
  acknowledged_at timestamptz
);

create index if not exists idx_alert_events_created
  on public.alert_events (created_at desc);

-- ============================================================================
-- ROW-LEVEL SECURITY (Owner-Only Access for /dashboard)
-- ============================================================================
alter table public.platform_connections enable row level security;
alter table public.platform_snapshots enable row level security;
alter table public.content_metrics enable row level security;
alter table public.web_events enable row level security;
alter table public.comment_inbox enable row level security;
alter table public.alert_events enable row level security;

-- Authenticated owner can read/manage dashboard tables (service_role bypasses RLS for server API/cron writes)
create policy "Authenticated read platform_connections" on public.platform_connections
  for select to authenticated using (true);

create policy "Authenticated read platform_snapshots" on public.platform_snapshots
  for select to authenticated using (true);

create policy "Authenticated read content_metrics" on public.content_metrics
  for select to authenticated using (true);

create policy "Authenticated read web_events" on public.web_events
  for select to authenticated using (true);

create policy "Authenticated manage comment_inbox" on public.comment_inbox
  for all to authenticated using (true) with check (true);

create policy "Authenticated manage alert_events" on public.alert_events
  for all to authenticated using (true) with check (true);

-- Explicit role grants (required on Supabase Postgres 17 with sb_secret / sb_publishable keys)
grant usage on schema public to anon, authenticated, service_role;
grant all privileges on table
  public.platform_connections,
  public.platform_snapshots,
  public.content_metrics,
  public.web_events,
  public.comment_inbox,
  public.alert_events
to service_role;
grant all privileges on all sequences in schema public to service_role;
grant select on table
  public.platform_connections,
  public.platform_snapshots,
  public.content_metrics,
  public.web_events
to authenticated;
grant select, insert, update, delete on table
  public.comment_inbox,
  public.alert_events
to authenticated;

-- Enable Supabase Realtime publications for instant WebSocket updates
alter publication supabase_realtime add table public.web_events;
alter publication supabase_realtime add table public.platform_snapshots;
alter publication supabase_realtime add table public.comment_inbox;
alter publication supabase_realtime add table public.alert_events;
alter publication supabase_realtime add table public.platform_connections;
