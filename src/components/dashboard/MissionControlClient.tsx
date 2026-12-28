"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  YoutubeLogo,
  InstagramLogo,
  TiktokLogo,
  Globe,
  Pause,
  Play,
  ArrowsClockwise,
  PlugsConnected,
  WarningCircle,
  TrendUp,
  ShareNetwork,
  UsersThree,
  CursorClick,
  ChatCircleText,
  Sparkle,
  SignOut,
  ArrowsDownUp,
  CheckCircle,
} from "@phosphor-icons/react";
import { createBrowserSupabaseClient } from "@/lib/mission-control/supabase-browser";
import type {
  DashboardOverviewPayload,
  MonsterAttributionRow,
  PlatformKey,
  TimeRange,
} from "@/lib/mission-control/types";
import { VelocityChart } from "./VelocityChart";

interface MissionControlClientProps {
  initialData: DashboardOverviewPayload;
  authEnabled: boolean;
}

const RANGE_OPTIONS: { id: TimeRange; label: string }[] = [
  { id: "24h", label: "24 Jam" },
  { id: "7d", label: "7 Hari" },
  { id: "30d", label: "30 Hari" },
  { id: "90d", label: "90 Hari" },
];

const EVENT_LABELS: Record<string, string> = {
  page_view: "Kunjungan Halaman",
  hero_unmask: "Bongkar Monster Hero",
  cek_gula_run: "Jalankan Cek Gula",
  whatsapp_share: "Bagikan ke WhatsApp",
  outbound_social: "Klik Kanal Sosial",
  transcript_open: "Buka Naskah Episode",
};

function PlatformIcon({ platform, size = 20 }: { platform: PlatformKey; size?: number }) {
  switch (platform) {
    case "youtube":
      return <YoutubeLogo size={size} weight="fill" aria-hidden="true" className="text-wrapper-coral" />;
    case "instagram":
      return <InstagramLogo size={size} weight="bold" aria-hidden="true" className="text-candy-blush" />;
    case "tiktok":
      return <TiktokLogo size={size} weight="bold" aria-hidden="true" className="text-mint-glow" />;
    case "web":
      return <Globe size={size} weight="bold" aria-hidden="true" className="text-caramel-drip" />;
  }
}

function StatusBadge({ status, label }: { status: string; label: string }) {
  const styles =
    status === "live" || status === "connected"
      ? "border-mint-glow bg-mint-glow/20 text-mint-glow"
      : status === "stale"
        ? "border-caramel-drip bg-caramel-drip/20 text-caramel-drip"
        : status === "error"
          ? "border-wrapper-coral bg-wrapper-coral-dark text-canvas-cream"
          : "border-monster-plum bg-plum-ink text-sugar-cream/85";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${styles}`}>
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${
          status === "live"
            ? "bg-mint-glow"
            : status === "connected"
              ? "bg-mint-glow"
              : status === "stale"
                ? "bg-caramel-drip"
                : status === "error"
                  ? "bg-canvas-cream"
                  : "bg-sugar-cream/50"
        }`}
      />
      <span>{label}</span>
    </span>
  );
}

type SortField = "totalImpact" | "youtubeViews" | "instagramReach" | "tiktokViews" | "webDossierViews" | "whatsappShares";

export function MissionControlClient({ initialData, authEnabled }: MissionControlClientProps) {
  const [data, setData] = useState<DashboardOverviewPayload>(initialData);
  const [range, setRange] = useState<TimeRange>(initialData.range);
  const [isPaused, setIsPaused] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Mission Control aktif.");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>("totalImpact");
  const [sortAsc, setSortAsc] = useState(false);

  const fetchOverview = useCallback(async (targetRange: TimeRange, silent = false) => {
    try {
      const res = await fetch(`/api/dashboard/overview?range=${targetRange}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        if (!silent) setErrorMessage("Gagal memuat pembaruan data dashboard.");
        return;
      }
      const next = (await res.json()) as DashboardOverviewPayload;
      setData(next);
      setErrorMessage(null);
      if (!silent) {
        setStatusMessage(
          `Data diperbarui pukul ${new Date(next.generatedAt).toLocaleTimeString("id-ID")}.`
        );
      }
    } catch {
      if (!silent) setErrorMessage("Koneksi ke server dashboard terputus sementara.");
    }
  }, []);

  // Periodic polling with Pause/Resume & Page Visibility Auto-Pause (ui-ux-pro-max)
  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === "hidden") return;
      void fetchOverview(range, true);
    }, 15_000);

    return () => window.clearInterval(timer);
  }, [isPaused, range, fetchOverview]);

  // Supabase Realtime WebSocket subscription when configured
  useEffect(() => {
    if (isPaused || !data.supabaseConfigured) return;
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const channel = supabase
      .channel("sim-mission-control")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "web_events" }, () => {
        if (document.visibilityState !== "hidden") void fetchOverview(range, true);
      })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "platform_snapshots" }, () => {
        if (document.visibilityState !== "hidden") void fetchOverview(range, true);
      })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "comment_inbox" }, () => {
        if (document.visibilityState !== "hidden") void fetchOverview(range, true);
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [isPaused, data.supabaseConfigured, range, fetchOverview]);

  const handleRangeChange = (nextRange: TimeRange) => {
    setRange(nextRange);
    void fetchOverview(nextRange, false);
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/dashboard/sync", { method: "POST" });
      const body = (await res.json()) as { cooldownRemainingSec?: number; error?: string };
      if (!res.ok) {
        setErrorMessage(body.error || "Sinkronisasi gagal.");
      } else if (body.cooldownRemainingSec) {
        setStatusMessage(`Tunggu ${body.cooldownRemainingSec} detik sebelum sinkronisasi ulang.`);
      } else {
        await fetchOverview(range, true);
        setStatusMessage("Sinkronisasi manual selesai untuk semua kanal terhubung.");
      }
    } catch {
      setErrorMessage("Gagal menjalankan sinkronisasi manual.");
    } finally {
      setIsSyncing(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/dashboard/auth", { method: "DELETE" });
    window.location.href = "/dashboard/login";
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedMonsters: MonsterAttributionRow[] = [...data.monsterAttribution].sort((a, b) => {
    const diff = a[sortField] - b[sortField];
    return sortAsc ? diff : -diff;
  });

  return (
    <div className="sim-dark-surface min-h-screen bg-[#1E0D1F] pb-16 text-canvas-cream">
      {/* Top Mission Control Bar */}
      <div className="border-b-2 border-monster-plum bg-plum-ink/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo/sugar-is-monster-icon-o.svg"
              alt=""
              aria-hidden="true"
              className="h-10 w-10 shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl font-bold text-canvas-cream sm:text-2xl">
                  Mission Control
                </h1>
                <StatusBadge
                  status={isPaused ? "stale" : data.mode === "live" ? "live" : "connected"}
                  label={
                    isPaused
                      ? "Dijeda"
                      : data.mode === "live"
                        ? "LIVE · Semua Kanal"
                        : "Web LIVE · Sosial Pratinjau"
                  }
                />
              </div>
              <p className="text-xs font-medium text-sugar-cream/80">
                Pemantauan real-time YouTube, Instagram, TikTok &amp; sugarismonster.my.id
              </p>
            </div>
          </div>

          {/* Command Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Timeframe Switcher */}
            <div
              role="group"
              aria-label="Rentang waktu analitik"
              className="inline-flex rounded-xl border-2 border-monster-plum bg-[#1E0D1F] p-0.5"
            >
              {RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleRangeChange(opt.id)}
                  aria-pressed={range === opt.id}
                  className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                    range === opt.id
                      ? "bg-mint-glow text-plum-ink"
                      : "text-sugar-cream/85 hover:text-canvas-cream"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Pause / Resume Live */}
            <button
              type="button"
              onClick={() => {
                setIsPaused((prev) => {
                  const next = !prev;
                  setStatusMessage(
                    next ? "Pembaruan otomatis dijeda." : "Pembaruan otomatis dilanjutkan."
                  );
                  return next;
                });
              }}
              aria-pressed={isPaused}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-monster-plum bg-[#3B1E3E] px-3 py-2 text-xs font-bold text-canvas-cream hover:border-mint-glow"
            >
              {isPaused ? (
                <>
                  <Play size={15} weight="fill" aria-hidden="true" className="text-mint-glow" />
                  <span>Lanjutkan</span>
                </>
              ) : (
                <>
                  <Pause size={15} weight="fill" aria-hidden="true" className="text-caramel-drip" />
                  <span>Jeda Live</span>
                </>
              )}
            </button>

            {/* Manual Sync */}
            <button
              type="button"
              onClick={handleManualSync}
              disabled={isSyncing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-canvas-cream bg-mint-glow px-3 py-2 font-display text-xs font-bold text-plum-ink disabled:opacity-60"
            >
              <ArrowsClockwise
                size={15}
                weight="bold"
                aria-hidden="true"
                className={isSyncing ? "animate-spin" : ""}
              />
              <span>{isSyncing ? "Menyinkronkan…" : "Sync Sekarang"}</span>
            </button>

            {/* Connections Link */}
            <Link
              href="/dashboard/connections"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-2 text-xs font-bold text-sugar-cream hover:border-caramel-drip"
            >
              <PlugsConnected size={15} weight="bold" aria-hidden="true" />
              <span>Koneksi API</span>
            </Link>

            {authEnabled && (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Keluar dari Mission Control"
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border-2 border-monster-plum bg-plum-ink px-2.5 py-2 text-xs font-bold text-candy-blush hover:border-wrapper-coral"
              >
                <SignOut size={15} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-6 sm:px-6">
        {/* Single Atomic Live Status Region (ui-ux-pro-max) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sugar-cream/80">
          <span role="status" aria-atomic="true" className="inline-flex items-center gap-1.5 font-semibold">
            <CheckCircle size={15} weight="bold" aria-hidden="true" className="text-mint-glow" />
            <span>{statusMessage}</span>
          </span>
          <span className="tabular-nums">
            Pembaruan terakhir: {new Date(data.generatedAt).toLocaleTimeString("id-ID")} WIB
          </span>
        </div>

        {/* Error Alert Region */}
        {errorMessage && (
          <div
            role="alert"
            className="flex items-center gap-2.5 rounded-2xl border-2 border-wrapper-coral bg-wrapper-coral-dark/90 px-4 py-3 text-sm font-bold text-canvas-cream"
          >
            <WarningCircle size={20} weight="bold" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Honest Setup Banner when Supabase or External Social Keys are Pending */}
        {data.mode === "preview" && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-caramel-drip bg-caramel-drip/15 px-4 py-3.5 text-sm">
            <div className="space-y-0.5">
              <p className="font-display font-bold text-sugar-cream">
                Telemetri Website Aktif · Kanal Sosial dalam Mode Pratinjau
              </p>
              <p className="text-xs font-medium text-canvas-cream/85">
                {data.supabaseConfigured
                  ? "Supabase sudah terhubung. Tambahkan kunci YouTube / Instagram / TikTok (atau isi Snapshot Manual) di halaman Koneksi API untuk data kanal sosial live."
                  : "Event dari sugarismonster.my.id langsung tercatat real-time. Hubungkan Supabase & API YouTube/IG/TikTok di Koneksi API untuk penyimpanan permanen."}
              </p>
            </div>
            <Link
              href="/dashboard/connections"
              className="shrink-0 rounded-xl border-2 border-plum-ink bg-caramel-drip px-3.5 py-2 font-display text-xs font-bold text-plum-ink"
            >
              Atur Koneksi &amp; Snapshot →
            </Link>
          </div>
        )}

        {/* ROW 1: 4 North-Star KPI Cards */}
        <section aria-label="Ringkasan KPI Utama" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-[20px] border-2 border-monster-plum bg-[#3B1E3E] p-4 shadow-[0_3px_0_#140815]">
            <div className="flex items-center justify-between text-xs font-bold text-sugar-cream/80">
              <span>Total Views Gabungan</span>
              <TrendUp size={18} weight="bold" aria-hidden="true" className="text-mint-glow" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-canvas-cream">
              {data.kpis.combinedViews.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs font-bold text-mint-glow tabular-nums">
              +{data.kpis.combinedViewsDeltaPct.toFixed(1).replace(".", ",")}% dibanding periode lalu
            </p>
          </article>

          <article className="rounded-[20px] border-2 border-monster-plum bg-[#3B1E3E] p-4 shadow-[0_3px_0_#140815]">
            <div className="flex items-center justify-between text-xs font-bold text-sugar-cream/80">
              <span>Share &amp; Aksi Viral</span>
              <ShareNetwork size={18} weight="bold" aria-hidden="true" className="text-caramel-drip" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-canvas-cream">
              {data.kpis.totalSharesAndViralActions.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs font-semibold text-sugar-cream/85 tabular-nums">
              Termasuk <strong className="text-mint-glow">{data.kpis.whatsappShares.toLocaleString("id-ID")}</strong> klik Bagikan WhatsApp
            </p>
          </article>

          <article className="rounded-[20px] border-2 border-monster-plum bg-[#3B1E3E] p-4 shadow-[0_3px_0_#140815]">
            <div className="flex items-center justify-between text-xs font-bold text-sugar-cream/80">
              <span>Total Pengikut &amp; Sub</span>
              <UsersThree size={18} weight="bold" aria-hidden="true" className="text-candy-blush" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-canvas-cream">
              {data.kpis.totalAudience.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs font-bold text-mint-glow tabular-nums">
              +{data.kpis.audienceDelta.toLocaleString("id-ID")} pengikut baru ({range})
            </p>
          </article>

          <article className="rounded-[20px] border-2 border-monster-plum bg-[#3B1E3E] p-4 shadow-[0_3px_0_#140815]">
            <div className="flex items-center justify-between text-xs font-bold text-sugar-cream/80">
              <span>Interaksi Web → Sosial</span>
              <CursorClick size={18} weight="bold" aria-hidden="true" className="text-wrapper-coral" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-canvas-cream">
              {data.kpis.webToSocialActions.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs font-semibold text-sugar-cream/85 tabular-nums">
              {data.kpis.cekGulaRuns.toLocaleString("id-ID")} kali Cek Gula dijalankan
            </p>
          </article>
        </section>

        {/* ROW 2: 4-Platform Live Pulse Grid */}
        <section aria-labelledby="platform-pulse-heading">
          <h2 id="platform-pulse-heading" className="mb-3 font-display text-lg font-bold text-sugar-cream">
            Status 4 Kanal Secara Langsung
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.platforms.map((card) => (
              <article
                key={card.platform}
                className="flex flex-col justify-between rounded-[20px] border-2 border-monster-plum bg-plum-ink p-4 shadow-[0_3px_0_#140815]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PlatformIcon platform={card.platform} size={22} />
                      <div>
                        <h3 className="font-display text-base font-bold text-canvas-cream">
                          {card.label}
                        </h3>
                        <a
                          href={card.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-semibold text-sugar-cream/75 hover:text-mint-glow hover:underline"
                        >
                          {card.handle}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <StatusBadge status={card.status} label={card.freshnessLabel} />
                    {card.isPreviewMetric && (
                      <span className="rounded-full border border-caramel-drip/50 px-2 py-0.5 text-[10px] font-bold text-caramel-drip">
                        Pratinjau
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sugar-cream/70">
                      {card.primaryMetricLabel}
                    </p>
                    <p className="font-display text-3xl font-bold tabular-nums text-canvas-cream">
                      {card.primaryMetricValue.toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-monster-plum/70 pt-3 text-xs">
                  <div>
                    <dt className="text-[11px] text-sugar-cream/70">{card.secondaryMetricLabel}</dt>
                    <dd className="font-bold tabular-nums text-canvas-cream">{card.secondaryMetricValue}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-sugar-cream/70">{card.tertiaryMetricLabel}</dt>
                    <dd className="font-bold tabular-nums text-mint-glow">{card.tertiaryMetricValue}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* ROW 3: Velocity Chart (8 cols) + Live Web Stream & Alerts (4 cols) */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <VelocityChart data={data.velocitySeries} />
          </div>

          <section
            aria-labelledby="live-stream-heading"
            className="flex flex-col rounded-[22px] border-2 border-monster-plum bg-[#3B1E3E] p-5 shadow-[0_3px_0_#140815] lg:col-span-4"
          >
            <div className="flex items-center justify-between">
              <h2 id="live-stream-heading" className="font-display text-lg font-bold text-canvas-cream">
                Aliran Live &amp; Peringatan
              </h2>
              <span className="rounded-full bg-mint-glow/20 px-2 py-0.5 text-[11px] font-bold text-mint-glow">
                {data.recentWebEvents.length} event baru
              </span>
            </div>

            {/* Alerts */}
            <div className="mt-3 space-y-2">
              {data.alerts.slice(0, 2).map((al) => (
                <div
                  key={al.id}
                  className={`rounded-xl border px-3 py-2.5 text-xs ${
                    al.severity === "spike"
                      ? "border-caramel-drip bg-caramel-drip/15 text-sugar-cream"
                      : al.severity === "error"
                        ? "border-wrapper-coral bg-wrapper-coral-dark/50 text-canvas-cream"
                        : "border-monster-plum bg-plum-ink/70 text-sugar-cream/90"
                  }`}
                >
                  <p className="flex items-center gap-1.5 font-bold">
                    <Sparkle size={14} weight="fill" aria-hidden="true" className="text-caramel-drip" />
                    <span>{al.title}</span>
                  </p>
                  <p className="mt-0.5 text-[11px] opacity-90">{al.detail}</p>
                </div>
              ))}
            </div>

            {/* Real-Time First-Party Web Events */}
            <div className="mt-4 flex-1 border-t border-monster-plum/70 pt-3">
              <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-sugar-cream/70">
                Aktivitas Langsung sugarismonster.my.id
              </p>
              {data.recentWebEvents.length === 0 ? (
                <p className="rounded-xl border border-dashed border-monster-plum p-3 text-xs text-sugar-cream/75">
                  Belum ada event baru pada sesi ini. Coba klik{" "}
                  <Link href="/" className="font-bold text-mint-glow underline">
                    Beranda / Cek Gula
                  </Link>{" "}
                  atau kirim event uji di Koneksi API untuk melihatnya masuk seketika.
                </p>
              ) : (
                <ul className="max-h-[210px] space-y-2 overflow-y-auto pr-1 text-xs">
                  {data.recentWebEvents.map((ev) => (
                    <li
                      key={ev.id}
                      className="flex items-start justify-between gap-2 rounded-xl bg-plum-ink/80 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-canvas-cream">
                          {EVENT_LABELS[ev.event_name] || ev.event_name}
                        </p>
                        <p className="truncate text-[11px] text-sugar-cream/75">
                          {ev.route}
                          {ev.monster_slug ? ` · ${ev.monster_slug}` : ""}
                        </p>
                      </div>
                      <span className="shrink-0 tabular-nums text-[10px] text-mint-glow">
                        {new Date(ev.created_at).toLocaleTimeString("id-ID")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>

        {/* ROW 4: Cross-Platform Monster Attribution Matrix (Sortable Table) */}
        <section
          aria-labelledby="monster-matrix-heading"
          className="rounded-[22px] border-2 border-monster-plum bg-[#3B1E3E] p-5 shadow-[0_3px_0_#140815]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="monster-matrix-heading" className="font-display text-xl font-bold text-canvas-cream">
                Papan Performa per Monster Minuman
              </h2>
              <p className="text-xs font-medium text-sugar-cream/80">
                Menggabungkan dampak YouTube Shorts, Instagram, TikTok, dan Dossier Website untuk tiap karakter monster.
              </p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-monster-plum bg-plum-ink/70">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-monster-plum text-sugar-cream/85">
                  <th scope="col" className="px-4 py-3 font-display font-bold">Monster</th>
                  {(
                    [
                      ["youtubeViews", "YouTube"],
                      ["instagramReach", "Instagram"],
                      ["tiktokViews", "TikTok"],
                      ["webDossierViews", "Dossier Web"],
                      ["whatsappShares", "Share WA"],
                      ["totalImpact", "Total Dampak"],
                    ] as [SortField, string][]
                  ).map(([field, label]) => (
                    <th
                      key={field}
                      scope="col"
                      aria-sort={
                        sortField === field ? (sortAsc ? "ascending" : "descending") : "none"
                      }
                      className="px-3 py-3 font-display font-bold"
                    >
                      <button
                        type="button"
                        onClick={() => handleSort(field)}
                        className="inline-flex cursor-pointer items-center gap-1 hover:text-mint-glow"
                      >
                        <span>{label}</span>
                        <ArrowsDownUp size={13} weight="bold" aria-hidden="true" />
                      </button>
                    </th>
                  ))}
                  <th scope="col" className="px-3 py-3 font-display font-bold">Retensi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-monster-plum/50 tabular-nums">
                {sortedMonsters.map((row) => (
                  <tr key={row.slug} className="hover:bg-monster-plum/30">
                    <th scope="row" className="px-4 py-3 font-bold text-canvas-cream">
                      <Link href={`/monster/${row.slug}`} className="hover:text-mint-glow hover:underline">
                        {row.number} {row.monsterName}
                      </Link>
                      <span className="block text-[11px] font-medium text-sugar-cream/70">
                        {row.drinkName}
                      </span>
                    </th>
                    <td className="px-3 py-3">{row.youtubeViews.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3">{row.instagramReach.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3">{row.tiktokViews.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3">{row.webDossierViews.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3 font-bold text-mint-glow">
                      {row.whatsappShares.toLocaleString("id-ID")}
                    </td>
                    <td className="px-3 py-3 font-display font-bold text-sugar-cream">
                      {row.totalImpact.toLocaleString("id-ID")}
                    </td>
                    <td className="px-3 py-3">
                      <span className="rounded-lg bg-mint-glow/20 px-2 py-0.5 text-xs font-bold text-mint-glow">
                        {row.avgWatchThroughPct.toFixed(1).replace(".", ",")}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ROW 5: Unified Comment Inbox + "Vote Next Monster" Radar */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section
            aria-labelledby="comments-inbox-heading"
            className="rounded-[22px] border-2 border-monster-plum bg-[#3B1E3E] p-5 shadow-[0_3px_0_#140815] lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 id="comments-inbox-heading" className="flex items-center gap-2 font-display text-lg font-bold text-canvas-cream">
                <ChatCircleText size={22} weight="duotone" aria-hidden="true" className="text-mint-glow" />
                <span>Kotak Komentar Orang Tua &amp; Anak</span>
              </h2>
              <span className="text-xs font-semibold text-sugar-cream/75">
                {data.comments.length} komentar terbaru
              </span>
            </div>

            <ul className="mt-4 space-y-3">
              {data.comments.map((cm) => (
                <li
                  key={cm.id}
                  className="rounded-2xl border border-monster-plum/80 bg-plum-ink/80 p-3.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PlatformIcon platform={cm.platform} size={16} />
                      <span className="font-bold text-canvas-cream">{cm.author_name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {cm.detected_monster_vote && (
                        <span className="rounded-full bg-caramel-drip px-2 py-0.5 text-[10px] font-extrabold text-plum-ink">
                          Usul: {cm.detected_monster_vote}
                        </span>
                      )}
                      <span className="rounded-full border border-monster-plum px-2 py-0.5 text-[10px] font-bold uppercase text-sugar-cream/85">
                        {cm.sentiment_tag}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 leading-relaxed text-sugar-cream/90">{cm.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="vote-radar-heading"
            className="rounded-[22px] border-2 border-monster-plum bg-[#3B1E3E] p-5 shadow-[0_3px_0_#140815] lg:col-span-5"
          >
            <h2 id="vote-radar-heading" className="font-display text-lg font-bold text-canvas-cream">
              Radar &ldquo;Usul Monster Berikutnya&rdquo;
            </h2>
            <p className="mt-1 text-xs font-medium text-sugar-cream/80">
              Otomatis mendeteksi minuman yang paling sering diminta penonton di komentar untuk bahan{" "}
              <strong className="text-mint-glow">Content Research</strong>.
            </p>

            <ul className="mt-4 space-y-3">
              {data.voteTallies.map((item, idx) => {
                const topVotes = data.voteTallies[0]?.votes || 1;
                const widthPct = Math.max(18, Math.round((item.votes / topVotes) * 100));
                return (
                  <li key={item.topic} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-canvas-cream">
                        #{idx + 1} {item.topic}
                      </span>
                      <span className="tabular-nums text-mint-glow">{item.votes} sebutan</span>
                    </div>
                    <div className="h-3.5 w-full overflow-hidden rounded-full border border-monster-plum bg-plum-ink">
                      <div
                        className="h-full rounded-full bg-mint-glow"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-sugar-cream/75">
                      <span>Dari kanal:</span>
                      {item.platforms.map((p) => (
                        <span key={p} className="inline-flex items-center gap-1 uppercase">
                          <PlatformIcon platform={p} size={12} />
                          {p}
                        </span>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
