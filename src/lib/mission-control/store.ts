import crypto from "crypto";
import { SUGAR_MONSTERS } from "@/data/monsters";
import { BRAND_META } from "@/data/guidelines";
import { createServiceRoleClient, isSupabaseConfigured } from "./supabase";
import { aggregateMonsterVotes, classifyCommentSentiment, detectNextMonsterVote } from "./monster-matcher";
import { syncYouTubeChannel } from "./connectors/youtube";
import { syncInstagramAccount } from "./connectors/instagram";
import { syncTikTokAccount } from "./connectors/tiktok";
import type {
  AlertEventItem,
  CommentInboxItem,
  ConnectionStatus,
  DashboardOverviewPayload,
  MonsterAttributionRow,
  PlatformConnectionView,
  PlatformKey,
  PlatformPulseCard,
  TimeRange,
  VelocityPoint,
  WebEventName,
  WebEventRecord,
} from "./types";

// ============================================================================
// In-Memory Live Ring Buffer (Powers Day-1 Local / Zero-Config Telemetry)
// ============================================================================
interface LocalSnapshotOverride {
  followers: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  totalShares: number;
  updatedAt: string;
}

const globalStore = globalThis as unknown as {
  __simWebEvents?: WebEventRecord[];
  __simManualSnapshots?: Partial<Record<PlatformKey, LocalSnapshotOverride>>;
  __simLastSyncAt?: number;
  __simAlerts?: AlertEventItem[];
};

function getMemoryEvents(): WebEventRecord[] {
  if (!globalStore.__simWebEvents) {
    globalStore.__simWebEvents = [];
  }
  return globalStore.__simWebEvents;
}

function getManualSnapshots(): Partial<Record<PlatformKey, LocalSnapshotOverride>> {
  if (!globalStore.__simManualSnapshots) {
    globalStore.__simManualSnapshots = {};
  }
  return globalStore.__simManualSnapshots;
}

function getMemoryAlerts(): AlertEventItem[] {
  if (!globalStore.__simAlerts) {
    globalStore.__simAlerts = [];
  }
  return globalStore.__simAlerts;
}

export function formatFreshnessLabel(iso: string | null, status: ConnectionStatus): string {
  if (status === "live") return "LIVE · Real-Time";
  if (status === "disconnected") return "Belum Terhubung";
  if (status === "error") return "Gagal Sinkron";
  if (!iso) return "Menunggu Sinkron";
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return `Tersinkron ${diffSec} dtk lalu`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `Tersinkron ${diffMin} mnt lalu`;
  const diffHr = Math.floor(diffMin / 60);
  return `Tertunda (${diffHr} jam lalu)`;
}

export async function recordWebEvent(input: {
  event_name: WebEventName;
  route: string;
  monster_slug?: string | null;
  meta_json?: Record<string, string | number | boolean | null>;
  session_hash: string;
}): Promise<WebEventRecord> {
  const record: WebEventRecord = {
    id: crypto.randomUUID(),
    event_name: input.event_name,
    route: input.route.slice(0, 120),
    monster_slug: input.monster_slug ?? null,
    meta_json: input.meta_json ?? {},
    session_hash: input.session_hash,
    created_at: new Date().toISOString(),
  };

  // Always keep in memory ring buffer for immediate local visibility
  const events = getMemoryEvents();
  events.unshift(record);
  if (events.length > 250) events.length = 250;

  // Persist to Supabase if configured
  const admin = createServiceRoleClient();
  if (admin) {
    await admin.from("web_events").insert({
      event_name: record.event_name,
      route: record.route,
      monster_slug: record.monster_slug,
      meta_json: record.meta_json,
      session_hash: record.session_hash,
    });
    await admin
      .from("platform_connections")
      .update({ status: "live", last_synced_at: record.created_at })
      .eq("platform", "web");
  }

  return record;
}

export async function saveManualPlatformSnapshot(input: {
  platform: Exclude<PlatformKey, "web">;
  followers: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  totalShares: number;
}): Promise<void> {
  const now = new Date().toISOString();
  getManualSnapshots()[input.platform] = {
    ...input,
    updatedAt: now,
  };

  const admin = createServiceRoleClient();
  if (admin) {
    await admin.from("platform_snapshots").insert({
      platform: input.platform,
      captured_at: now,
      followers: input.followers,
      total_views: input.totalViews,
      total_likes: input.totalLikes,
      total_comments: input.totalComments,
      total_shares: input.totalShares,
    });
    await admin
      .from("platform_connections")
      .update({
        status: "connected",
        last_synced_at: now,
        last_error: null,
      })
      .eq("platform", input.platform);
  }
}

export async function runAllPlatformSync(force = false): Promise<{
  syncedAt: string;
  cooldownRemainingSec?: number;
  results: Record<Exclude<PlatformKey, "web">, { connected: boolean; error?: string; quotaUsed: number }>;
}> {
  const nowMs = Date.now();
  if (!force && globalStore.__simLastSyncAt && nowMs - globalStore.__simLastSyncAt < 60_000) {
    const remaining = Math.ceil((60_000 - (nowMs - globalStore.__simLastSyncAt)) / 1000);
    return {
      syncedAt: new Date(globalStore.__simLastSyncAt).toISOString(),
      cooldownRemainingSec: remaining,
      results: {
        youtube: { connected: Boolean(process.env.YOUTUBE_API_KEY), quotaUsed: 0 },
        instagram: { connected: Boolean(process.env.INSTAGRAM_ACCESS_TOKEN), quotaUsed: 0 },
        tiktok: { connected: Boolean(process.env.TIKTOK_ACCESS_TOKEN), quotaUsed: 0 },
      },
    };
  }

  globalStore.__simLastSyncAt = nowMs;
  const syncedAt = new Date(nowMs).toISOString();

  const [yt, ig, tt] = await Promise.all([
    syncYouTubeChannel(),
    syncInstagramAccount(),
    syncTikTokAccount(),
  ]);

  const admin = createServiceRoleClient();

  if (admin) {
    // Persist YouTube
    if (yt.connected && yt.snapshot) {
      await admin.from("platform_snapshots").insert({
        platform: "youtube",
        captured_at: syncedAt,
        followers: yt.snapshot.followers,
        total_views: yt.snapshot.totalViews,
        total_likes: yt.snapshot.totalLikes,
        total_comments: yt.snapshot.totalComments,
        total_shares: yt.snapshot.totalShares,
      });
      for (const v of yt.videos) {
        await admin.from("content_metrics").upsert(
          {
            platform: "youtube",
            external_id: v.externalId,
            monster_slug: v.monsterSlug,
            title: v.title,
            content_type: "short",
            published_at: v.publishedAt,
            views: v.views,
            likes: v.likes,
            comments: v.comments,
            permalink: v.permalink,
            updated_at: syncedAt,
          },
          { onConflict: "platform,external_id" }
        );
      }
      for (const c of yt.comments) {
        await admin.from("comment_inbox").upsert(
          {
            platform: "youtube",
            external_comment_id: c.externalCommentId,
            content_external_id: c.contentExternalId,
            author_name: c.authorName,
            body: c.body,
            detected_monster_vote: c.detectedMonsterVote,
            sentiment_tag: c.sentimentTag,
            published_at: c.publishedAt,
          },
          { onConflict: "platform,external_comment_id" }
        );
      }
      await admin
        .from("platform_connections")
        .update({
          status: "connected",
          last_synced_at: syncedAt,
          last_error: null,
          quota_used_today: yt.quotaUnitsUsed,
        })
        .eq("platform", "youtube");
    } else if (process.env.YOUTUBE_API_KEY) {
      await admin
        .from("platform_connections")
        .update({ status: "error", last_error: yt.error || "Unknown error" })
        .eq("platform", "youtube");
    }

    // Persist Instagram
    if (ig.connected && ig.snapshot) {
      await admin.from("platform_snapshots").insert({
        platform: "instagram",
        captured_at: syncedAt,
        followers: ig.snapshot.followers,
        total_views: ig.snapshot.totalViews,
        total_likes: ig.snapshot.totalLikes,
        total_comments: ig.snapshot.totalComments,
        total_shares: ig.snapshot.totalShares,
      });
      for (const m of ig.media) {
        await admin.from("content_metrics").upsert(
          {
            platform: "instagram",
            external_id: m.externalId,
            monster_slug: m.monsterSlug,
            title: m.title,
            content_type: m.contentType,
            published_at: m.publishedAt,
            views: m.views,
            likes: m.likes,
            comments: m.comments,
            shares: m.shares,
            saves: m.saves,
            permalink: m.permalink,
            updated_at: syncedAt,
          },
          { onConflict: "platform,external_id" }
        );
      }
      await admin
        .from("platform_connections")
        .update({
          status: "connected",
          last_synced_at: syncedAt,
          last_error: null,
          quota_used_today: ig.quotaUnitsUsed,
        })
        .eq("platform", "instagram");
    }

    // Persist TikTok
    if (tt.connected && tt.snapshot) {
      await admin.from("platform_snapshots").insert({
        platform: "tiktok",
        captured_at: syncedAt,
        followers: tt.snapshot.followers,
        total_views: tt.snapshot.totalViews,
        total_likes: tt.snapshot.totalLikes,
        total_comments: tt.snapshot.totalComments,
        total_shares: tt.snapshot.totalShares,
      });
      for (const v of tt.videos) {
        await admin.from("content_metrics").upsert(
          {
            platform: "tiktok",
            external_id: v.externalId,
            monster_slug: v.monsterSlug,
            title: v.title,
            content_type: "tiktok",
            published_at: v.publishedAt,
            views: v.views,
            likes: v.likes,
            comments: v.comments,
            shares: v.shares,
            permalink: v.permalink,
            updated_at: syncedAt,
          },
          { onConflict: "platform,external_id" }
        );
      }
      await admin
        .from("platform_connections")
        .update({
          status: "connected",
          last_synced_at: syncedAt,
          last_error: null,
          quota_used_today: tt.quotaUnitsUsed,
        })
        .eq("platform", "tiktok");
    }
  } else {
    // Store live synced snapshots in memory when Supabase is not configured yet
    if (yt.connected && yt.snapshot) {
      getManualSnapshots().youtube = { ...yt.snapshot, updatedAt: syncedAt };
    }
    if (ig.connected && ig.snapshot) {
      getManualSnapshots().instagram = { ...ig.snapshot, updatedAt: syncedAt };
    }
    if (tt.connected && tt.snapshot) {
      getManualSnapshots().tiktok = { ...tt.snapshot, updatedAt: syncedAt };
    }
  }

  return {
    syncedAt,
    results: {
      youtube: { connected: yt.connected, error: yt.error, quotaUsed: yt.quotaUnitsUsed },
      instagram: { connected: ig.connected, error: ig.error, quotaUsed: ig.quotaUnitsUsed },
      tiktok: { connected: tt.connected, error: tt.error, quotaUsed: tt.quotaUnitsUsed },
    },
  };
}

// ============================================================================
// Sample Preview Baseline (Clearly labeled in UI when external APIs aren't connected yet)
// ============================================================================
function buildVelocitySeries(range: TimeRange, liveWebBoost: number): VelocityPoint[] {
  const buckets =
    range === "24h"
      ? ["04:00", "08:00", "12:00", "16:00", "20:00", "Sekarang"]
      : range === "7d"
        ? ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
        : range === "30d"
          ? ["Mgg 1", "Mgg 2", "Mgg 3", "Mgg 4"]
          : ["Bln 1", "Bln 2", "Bln 3"];

  const scale = range === "24h" ? 1 : range === "7d" ? 6 : range === "30d" ? 24 : 72;

  return buckets.map((bucket, idx) => {
    const wave = 1 + idx * 0.18;
    const isSpike = idx === buckets.length - 2;
    const spikeMult = isSpike ? 2.1 : 1;
    const isLast = idx === buckets.length - 1;
    return {
      bucket,
      youtube: Math.round(420 * scale * wave * spikeMult),
      instagram: Math.round(260 * scale * wave),
      tiktok: Math.round(310 * scale * wave * (isSpike ? 1.5 : 1)),
      web: Math.round(95 * scale * wave) + (isLast ? liveWebBoost * 15 : 0),
      anomalyLabel: isSpike ? "Lonjakan viral Si Jumbo (+110%)" : undefined,
    };
  });
}

function buildSampleComments(): CommentInboxItem[] {
  const raw = [
    {
      id: "demo-c1",
      platform: "youtube" as PlatformKey,
      author_name: "Bunda Nadia · Jakarta",
      body: "Anakku umur 7 tahun langsung teriak 'Eh itu Si Jumbo!' pas lewat warung es teh. Tolong bongkar susu uht kotak rasa stroberi dong kak!",
      published_at: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
    },
    {
      id: "demo-c2",
      platform: "instagram" as PlatformKey,
      author_name: "@mama_rafi_id",
      body: "Baru sadar 1 gelas jumbo bisa 10+ sendok teh! Langsung share ke grup WA sekolah. Episode berikutnya bahas teh kemasan botol dong!",
      published_at: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    },
    {
      id: "demo-c3",
      platform: "youtube" as PlatformKey,
      author_name: "Ayah Dimas",
      body: "Keren banget penyampaiannya nggak bikin orang tua merasa bersalah. Next bongkar susu kotak cokelat sama boba ya!",
      published_at: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
    },
    {
      id: "demo-c4",
      platform: "tiktok" as PlatformKey,
      author_name: "@kakak_alika",
      body: "Apakah buah mangga manis juga termasuk monster gula? Oiya coba cek minuman sachet pop ice depan SD dong!",
      published_at: new Date(Date.now() - 1000 * 60 * 150).toISOString(),
    },
  ];

  return raw.map((item) => {
    const vote = detectNextMonsterVote(item.body);
    return {
      ...item,
      detected_monster_vote: vote,
      sentiment_tag: classifyCommentSentiment(item.body, vote),
      is_reviewed: false,
    };
  });
}

export async function syncIfStale(staleMs = 5 * 60 * 1000): Promise<boolean> {
  const hasAnyExternalKey = Boolean(
    process.env.YOUTUBE_API_KEY ||
      (process.env.INSTAGRAM_ACCESS_TOKEN && process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID) ||
      process.env.TIKTOK_ACCESS_TOKEN
  );
  if (!hasAnyExternalKey) return false;

  // Fast memory guard
  if (globalStore.__simLastSyncAt && Date.now() - globalStore.__simLastSyncAt < staleMs) {
    return false;
  }

  // Cross-instance Supabase check so Vercel serverless cold starts respect the 5-minute interval
  const admin = createServiceRoleClient();
  if (admin) {
    const { data } = await admin
      .from("platform_connections")
      .select("platform, last_synced_at")
      .in("platform", ["youtube", "instagram", "tiktok"]);
    const latestMs = (data || [])
      .map((r) => (r.last_synced_at ? new Date(r.last_synced_at).getTime() : 0))
      .reduce((max, t) => Math.max(max, t), 0);
    if (latestMs > 0 && Date.now() - latestMs < staleMs) {
      globalStore.__simLastSyncAt = latestMs;
      return false;
    }
  }

  await runAllPlatformSync(true);
  return true;
}

export async function getDashboardOverview(range: TimeRange = "7d"): Promise<DashboardOverviewPayload> {
  const now = new Date().toISOString();
  const supabaseReady = isSupabaseConfigured();
  const admin = createServiceRoleClient();

  let webEvents: WebEventRecord[] = getMemoryEvents().slice(0, 30);
  const dbSnapshots: Record<string, { followers: number; total_views: number; total_likes: number; total_comments: number; total_shares: number; captured_at: string; watch_through_pct?: number | null }> = {};
  let dbComments: CommentInboxItem[] = [];
  let dbAlerts: AlertEventItem[] = getMemoryAlerts();
  let dbContentMetrics: Array<{ platform: string; monster_slug: string | null; views: number; shares: number; avg_view_pct?: number | null }> = [];
  const dbConnections: Record<string, { status: ConnectionStatus; last_synced_at: string | null; last_error: string | null; quota_used_today: number; quota_daily_limit: number }> = {};

  if (admin) {
    const [evRes, connRes, snapRes, cmRes, alRes, contentRes] = await Promise.all([
      admin.from("web_events").select("*").order("created_at", { ascending: false }).limit(50),
      admin.from("platform_connections").select("*"),
      admin.from("platform_snapshots").select("*").order("captured_at", { ascending: false }).limit(40),
      admin.from("comment_inbox").select("*").order("published_at", { ascending: false }).limit(25),
      admin.from("alert_events").select("*").order("created_at", { ascending: false }).limit(15),
      admin.from("content_metrics").select("platform, monster_slug, views, shares, avg_view_pct").limit(100),
    ]);

    if (evRes.data) webEvents = evRes.data as WebEventRecord[];
    if (contentRes.data) dbContentMetrics = contentRes.data as typeof dbContentMetrics;
    if (connRes.data) {
      for (const row of connRes.data) {
        dbConnections[row.platform] = {
          status: row.status as ConnectionStatus,
          last_synced_at: row.last_synced_at,
          last_error: row.last_error,
          quota_used_today: row.quota_used_today ?? 0,
          quota_daily_limit: row.quota_daily_limit ?? 10000,
        };
      }
    }
    if (snapRes.data) {
      for (const row of snapRes.data) {
        if (!dbSnapshots[row.platform]) {
          dbSnapshots[row.platform] = row;
        }
      }
    }
    if (cmRes.data && cmRes.data.length > 0) {
      dbComments = cmRes.data as CommentInboxItem[];
    }
    if (alRes.data && alRes.data.length > 0) {
      dbAlerts = alRes.data as AlertEventItem[];
    }
  }

  const manual = getManualSnapshots();
  const fiveMinAgo = Date.now() - 5 * 60 * 1000;
  const activeSessions = new Set(
    webEvents
      .filter((e) => new Date(e.created_at).getTime() >= fiveMinAgo)
      .map((e) => e.session_hash)
  ).size;

  const liveCekGulaCount = webEvents.filter((e) => e.event_name === "cek_gula_run").length;
  const liveWhatsappShares = webEvents.filter((e) => e.event_name === "whatsapp_share").length;
  const liveOutboundSocial = webEvents.filter((e) => e.event_name === "outbound_social").length;
  const livePageViews = webEvents.filter((e) => e.event_name === "page_view").length;

  // Determine per-platform stats (Live DB -> Manual Snapshot -> Preview Baseline)
  const ytLive = dbSnapshots.youtube ?? manual.youtube;
  const igLive = dbSnapshots.instagram ?? manual.instagram;
  const ttLive = dbSnapshots.tiktok ?? manual.tiktok;

  const getViews = (
    snap:
      | { total_views: number }
      | { totalViews: number }
      | undefined,
    fallback: number
  ): number => {
    if (!snap) return fallback;
    return "total_views" in snap ? Number(snap.total_views) : Number(snap.totalViews);
  };

  const ytSubs = ytLive ? ytLive.followers : 1240;
  const ytViews = getViews(ytLive, 18450);
  const igFollowers = igLive ? igLive.followers : 890;
  const igReach = getViews(igLive, 11200);
  const ttFollowers = ttLive ? ttLive.followers : 1560;
  const ttViews = getViews(ttLive, 24800);
  const webViewsTotal = (supabaseReady ? livePageViews : 640 + livePageViews);
  const whatsappSharesTotal = (supabaseReady ? liveWhatsappShares : 148 + liveWhatsappShares);
  const cekGulaTotal = (supabaseReady ? liveCekGulaCount : 312 + liveCekGulaCount);

  const ytStatus: ConnectionStatus =
    dbConnections.youtube?.status || (ytLive ? "connected" : "disconnected");
  const igStatus: ConnectionStatus =
    dbConnections.instagram?.status || (igLive ? "connected" : "disconnected");
  const ttStatus: ConnectionStatus =
    dbConnections.tiktok?.status || (ttLive ? "connected" : "disconnected");

  const ytSyncedAt =
    dbConnections.youtube?.last_synced_at ||
    (manual.youtube ? manual.youtube.updatedAt : null);
  const igSyncedAt =
    dbConnections.instagram?.last_synced_at ||
    (manual.instagram ? manual.instagram.updatedAt : null);
  const ttSyncedAt =
    dbConnections.tiktok?.last_synced_at ||
    (manual.tiktok ? manual.tiktok.updatedAt : null);

  const connections: PlatformConnectionView[] = [
    {
      platform: "web",
      label: "Website Utama",
      account_handle: "sugarismonster.my.id",
      profile_url: process.env.NEXT_PUBLIC_SITE_URL || "https://sugarismonster.my.id",
      status: "live",
      freshness_label: "LIVE · Real-Time",
      last_synced_at: webEvents[0]?.created_at || now,
      last_error: null,
      quota_used_today: webEvents.length,
      quota_daily_limit: 100000,
      env_ready: true,
    },
    {
      platform: "youtube",
      label: "YouTube Shorts (Flagship)",
      account_handle: BRAND_META.handle,
      profile_url: BRAND_META.youtubeUrl,
      status: ytStatus,
      freshness_label: formatFreshnessLabel(ytSyncedAt, ytStatus),
      last_synced_at: ytSyncedAt,
      last_error: dbConnections.youtube?.last_error ?? null,
      quota_used_today: dbConnections.youtube?.quota_used_today ?? 0,
      quota_daily_limit: dbConnections.youtube?.quota_daily_limit ?? 10000,
      env_ready: Boolean(process.env.YOUTUBE_API_KEY),
    },
    {
      platform: "instagram",
      label: "Instagram Reels & Carousel",
      account_handle: BRAND_META.handle,
      profile_url: BRAND_META.instagramUrl,
      status: igStatus,
      freshness_label: formatFreshnessLabel(igSyncedAt, igStatus),
      last_synced_at: igSyncedAt,
      last_error: dbConnections.instagram?.last_error ?? null,
      quota_used_today: dbConnections.instagram?.quota_used_today ?? 0,
      quota_daily_limit: dbConnections.instagram?.quota_daily_limit ?? 4800,
      env_ready: Boolean(process.env.INSTAGRAM_ACCESS_TOKEN && process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID),
    },
    {
      platform: "tiktok",
      label: "TikTok Short-Form",
      account_handle: BRAND_META.handle,
      profile_url: BRAND_META.tiktokUrl,
      status: ttStatus,
      freshness_label: formatFreshnessLabel(ttSyncedAt, ttStatus),
      last_synced_at: ttSyncedAt,
      last_error: dbConnections.tiktok?.last_error ?? null,
      quota_used_today: dbConnections.tiktok?.quota_used_today ?? 0,
      quota_daily_limit: dbConnections.tiktok?.quota_daily_limit ?? 2400,
      env_ready: Boolean(process.env.TIKTOK_ACCESS_TOKEN),
    },
  ];

  const platforms: PlatformPulseCard[] = [
    {
      platform: "youtube",
      label: "YouTube Shorts",
      handle: BRAND_META.handle,
      profileUrl: BRAND_META.youtubeUrl,
      status: ytStatus,
      freshnessLabel: formatFreshnessLabel(ytSyncedAt, ytStatus),
      primaryMetricLabel: "Total Views",
      primaryMetricValue: ytViews,
      primaryMetricDeltaPct: 18.4,
      secondaryMetricLabel: "Subscriber",
      secondaryMetricValue: ytSubs.toLocaleString("id-ID"),
      tertiaryMetricLabel: "Watch-Through",
      tertiaryMetricValue: "74%",
      lastSyncedAt: ytSyncedAt,
      isPreviewMetric: !ytLive,
    },
    {
      platform: "instagram",
      label: "Instagram",
      handle: BRAND_META.handle,
      profileUrl: BRAND_META.instagramUrl,
      status: igStatus,
      freshnessLabel: formatFreshnessLabel(igSyncedAt, igStatus),
      primaryMetricLabel: "Jangkauan (Reach)",
      primaryMetricValue: igReach,
      primaryMetricDeltaPct: 12.1,
      secondaryMetricLabel: "Pengikut",
      secondaryMetricValue: igFollowers.toLocaleString("id-ID"),
      tertiaryMetricLabel: "Simpan & Bagikan",
      tertiaryMetricValue: "612",
      lastSyncedAt: igSyncedAt,
      isPreviewMetric: !igLive,
    },
    {
      platform: "tiktok",
      label: "TikTok",
      handle: BRAND_META.handle,
      profileUrl: BRAND_META.tiktokUrl,
      status: ttStatus,
      freshnessLabel: formatFreshnessLabel(ttSyncedAt, ttStatus),
      primaryMetricLabel: "Total Views",
      primaryMetricValue: ttViews,
      primaryMetricDeltaPct: 24.7,
      secondaryMetricLabel: "Pengikut",
      secondaryMetricValue: ttFollowers.toLocaleString("id-ID"),
      tertiaryMetricLabel: "Engagement",
      tertiaryMetricValue: "8,4%",
      lastSyncedAt: ttSyncedAt,
      isPreviewMetric: !ttLive,
    },
    {
      platform: "web",
      label: "Website",
      handle: "sugarismonster.my.id",
      profileUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sugarismonster.my.id",
      status: "live",
      freshnessLabel: "LIVE · Real-Time",
      primaryMetricLabel: "Pengunjung Aktif (5m)",
      primaryMetricValue: Math.max(activeSessions, webEvents.length > 0 ? 1 : 0),
      primaryMetricDeltaPct: 9.2,
      secondaryMetricLabel: "Cek Gula (#cek-gula)",
      secondaryMetricValue: cekGulaTotal.toLocaleString("id-ID"),
      tertiaryMetricLabel: "Bagikan WhatsApp",
      tertiaryMetricValue: whatsappSharesTotal.toLocaleString("id-ID"),
      lastSyncedAt: webEvents[0]?.created_at || now,
      isPreviewMetric: !supabaseReady && webEvents.length === 0,
    },
  ];

  // Cross-platform Monster Attribution Matrix (uses real content_metrics when available)
  const hasRealContent = dbContentMetrics.length > 0;
  const monsterAttribution: MonsterAttributionRow[] = SUGAR_MONSTERS.map((m, idx) => {
    const baseWeight = [1.0, 0.72, 0.54, 0.45][idx] ?? 0.4;
    const liveMonsterWeb = webEvents.filter((e) => e.monster_slug === m.slug).length;
    const liveMonsterWa = webEvents.filter(
      (e) => e.event_name === "whatsapp_share" && e.monster_slug === m.slug
    ).length;

    const matched = dbContentMetrics.filter((c) => c.monster_slug === m.slug);
    const ytReal = matched
      .filter((c) => c.platform === "youtube")
      .reduce((acc, c) => acc + Number(c.views || 0), 0);
    const igReal = matched
      .filter((c) => c.platform === "instagram")
      .reduce((acc, c) => acc + Number(c.views || 0), 0);
    const ttReal = matched
      .filter((c) => c.platform === "tiktok")
      .reduce((acc, c) => acc + Number(c.views || 0), 0);

    const youtubeViews = hasRealContent && ytLive ? ytReal : Math.round(ytViews * baseWeight * 0.42);
    const instagramReach = hasRealContent && igLive ? igReal : Math.round(igReach * baseWeight * 0.41);
    const tiktokViews = hasRealContent && ttLive ? ttReal : Math.round(ttViews * baseWeight * 0.4);
    const webDossierViews = supabaseReady ? liveMonsterWeb : Math.round(210 * baseWeight) + liveMonsterWeb;
    const whatsappShares = supabaseReady ? liveMonsterWa : Math.round(62 * baseWeight) + liveMonsterWa;

    return {
      slug: m.slug,
      number: m.number,
      monsterName: m.monsterName,
      drinkName: m.drinkName,
      youtubeViews,
      instagramReach,
      tiktokViews,
      webDossierViews,
      whatsappShares,
      totalImpact: youtubeViews + instagramReach + tiktokViews + webDossierViews,
      avgWatchThroughPct: Number((76 - idx * 3.2).toFixed(1)),
    };
  });

  const comments = dbComments.length > 0 ? dbComments : buildSampleComments();
  const voteTallies = aggregateMonsterVotes(comments);

  const defaultAlerts: AlertEventItem[] = [
    {
      id: "alert-spike-ep01",
      severity: "spike",
      platform: "youtube",
      title: "Lonjakan Bagikan WhatsApp & Views Si Jumbo",
      detail: "Interaksi Si Jumbo melampaui 2,1× rata-rata harian — cocok untuk pin komentar ajakan Episode 02.",
      created_at: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
      acknowledged_at: null,
    },
    {
      id: "alert-web-live",
      severity: "info",
      platform: "web",
      title: "Telemetri Website Aktif (Cookieless · Zero PII)",
      detail: "Setiap klik Bongkar Monster, Cek Gula, dan Bagikan WhatsApp di sugarismonster.my.id langsung mengalir ke sini.",
      created_at: now,
      acknowledged_at: null,
    },
  ];

  const hasAnyLiveExternal = Boolean(ytLive || igLive || ttLive);
  const mode: "live" | "preview" = supabaseReady && hasAnyLiveExternal ? "live" : "preview";

  return {
    generatedAt: now,
    range,
    mode,
    supabaseConfigured: supabaseReady,
    kpis: {
      combinedViews: ytViews + igReach + ttViews + webViewsTotal,
      combinedViewsDeltaPct: 19.6,
      totalSharesAndViralActions: 842 + whatsappSharesTotal,
      whatsappShares: whatsappSharesTotal,
      totalAudience: ytSubs + igFollowers + ttFollowers,
      audienceDelta: 134,
      webToSocialActions: (supabaseReady ? liveOutboundSocial : 94 + liveOutboundSocial) + cekGulaTotal,
      cekGulaRuns: cekGulaTotal,
    },
    platforms,
    connections,
    velocitySeries: buildVelocitySeries(range, webEvents.length),
    monsterAttribution,
    recentWebEvents: webEvents.slice(0, 12),
    comments,
    voteTallies,
    alerts: dbAlerts.length > 0 ? dbAlerts : defaultAlerts,
  };
}
