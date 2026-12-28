export type PlatformKey = "web" | "youtube" | "instagram" | "tiktok";

export type ConnectionStatus = "live" | "connected" | "stale" | "error" | "disconnected";

export type TimeRange = "24h" | "7d" | "30d" | "90d";

export type WebEventName =
  | "page_view"
  | "hero_unmask"
  | "cek_gula_run"
  | "whatsapp_share"
  | "outbound_social"
  | "transcript_open";

export interface WebEventRecord {
  id: string;
  event_name: WebEventName;
  route: string;
  monster_slug: string | null;
  meta_json: Record<string, string | number | boolean | null>;
  session_hash: string;
  created_at: string;
}

export interface PlatformConnectionView {
  platform: PlatformKey;
  label: string;
  account_handle: string;
  profile_url: string;
  status: ConnectionStatus;
  freshness_label: string;
  last_synced_at: string | null;
  last_error: string | null;
  quota_used_today: number;
  quota_daily_limit: number;
  env_ready: boolean;
}

export interface PlatformPulseCard {
  platform: PlatformKey;
  label: string;
  handle: string;
  profileUrl: string;
  status: ConnectionStatus;
  freshnessLabel: string;
  primaryMetricLabel: string;
  primaryMetricValue: number;
  primaryMetricDeltaPct: number;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  tertiaryMetricLabel: string;
  tertiaryMetricValue: string;
  lastSyncedAt: string | null;
  isPreviewMetric: boolean;
}

export interface VelocityPoint {
  bucket: string;
  youtube: number;
  instagram: number;
  tiktok: number;
  web: number;
  anomalyLabel?: string;
}

export interface MonsterAttributionRow {
  slug: string;
  number: string;
  monsterName: string;
  drinkName: string;
  youtubeViews: number;
  instagramReach: number;
  tiktokViews: number;
  webDossierViews: number;
  whatsappShares: number;
  totalImpact: number;
  avgWatchThroughPct: number;
}

export interface CommentInboxItem {
  id: string;
  platform: PlatformKey;
  author_name: string;
  body: string;
  detected_monster_vote: string | null;
  sentiment_tag: "positive" | "question" | "vote" | "neutral";
  published_at: string;
  is_reviewed: boolean;
}

export interface MonsterVoteTally {
  topic: string;
  votes: number;
  platforms: PlatformKey[];
}

export interface AlertEventItem {
  id: string;
  severity: "info" | "spike" | "warning" | "error";
  platform: PlatformKey;
  title: string;
  detail: string;
  created_at: string;
  acknowledged_at: string | null;
}

export interface DashboardOverviewPayload {
  generatedAt: string;
  range: TimeRange;
  mode: "live" | "preview";
  supabaseConfigured: boolean;
  kpis: {
    combinedViews: number;
    combinedViewsDeltaPct: number;
    totalSharesAndViralActions: number;
    whatsappShares: number;
    totalAudience: number;
    audienceDelta: number;
    webToSocialActions: number;
    cekGulaRuns: number;
  };
  platforms: PlatformPulseCard[];
  connections: PlatformConnectionView[];
  velocitySeries: VelocityPoint[];
  monsterAttribution: MonsterAttributionRow[];
  recentWebEvents: WebEventRecord[];
  comments: CommentInboxItem[];
  voteTallies: MonsterVoteTally[];
  alerts: AlertEventItem[];
}
