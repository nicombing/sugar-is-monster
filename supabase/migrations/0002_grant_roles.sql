-- Sugar Is Monster Mission Control — Explicit Role Grants (Supabase Postgres 17 + sb_secret/sb_publishable keys)
-- Run once in Supabase SQL Editor: https://supabase.com/dashboard/project/nuewpmjxmqxurxecwjvc/sql/new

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
