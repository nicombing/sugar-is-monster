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

function PlatformIcon({ platform, size = 18 }: { platform: PlatformKey; size?: number }) {
  switch (platform) {
    case "youtube":
      return <YoutubeLogo size={size} weight="fill" aria-hidden="true" className="text-[#B93840]" />;
    case "instagram":
      return <InstagramLogo size={size} weight="bold" aria-hidden="true" className="text-[#6D4467]" />;
    case "tiktok":
      return <TiktokLogo size={size} weight="bold" aria-hidden="true" className="text-[#2D182E]" />;
    case "web":
      return <Globe size={size} weight="bold" aria-hidden="true" className="text-[#15803D]" />;
  }
}

function StatusBadge({ status, label }: { status: string; label: string }) {
  const styles =
    status === "live" || status === "connected"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : status === "stale"
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : status === "error"
          ? "border-rose-200 bg-rose-50 text-rose-800"
          : "border-[#E6DFE5] bg-[#FAF8F6] text-[#6A5A6C]";

  const dotColor =
    status === "live" || status === "connected"
      ? "bg-emerald-600"
      : status === "stale"
        ? "bg-amber-500"
        : status === "error"
          ? "bg-rose-600"
          : "bg-[#A393A5]";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${styles}`}>
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      <span>{label}</span>
    </span>
  );
}

type SortField =
  | "totalImpact"
  | "youtubeViews"
  | "instagramReach"
  | "tiktokViews"
  | "webDossierViews"
  | "whatsappShares";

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

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === "hidden") return;
      void fetchOverview(range, true);
    }, 15_000);

    return () => window.clearInterval(timer);
  }, [isPaused, range, fetchOverview]);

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
    <div className="min-h-screen bg-[#FAF8F6] pb-16 text-[#2D182E]">
      {/* Calm Top Command Bar */}
      <div className="border-b border-[#E6DFE5] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo/sugar-is-monster-icon-o.svg"
              alt=""
              aria-hidden="true"
              className="h-9 w-9 shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl font-bold text-[#2D182E] sm:text-2xl">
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
              <p className="text-xs text-[#6A5A6C]">
                Pemantauan YouTube, Instagram, TikTok &amp; sugarismonster.my.id
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Rentang waktu analitik"
              className="inline-flex rounded-xl border border-[#E6DFE5] bg-[#FAF8F6] p-0.5"
            >
              {RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleRangeChange(opt.id)}
                  aria-pressed={range === opt.id}
                  className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    range === opt.id
                      ? "bg-[#311832] text-white"
                      : "text-[#5B4C5D] hover:text-[#2D182E]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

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
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD4DC] bg-white px-3 py-2 text-xs font-semibold text-[#2D182E] hover:bg-[#FAF8F6]"
            >
              {isPaused ? (
                <>
                  <Play size={14} weight="fill" aria-hidden="true" className="text-emerald-700" />
                  <span>Lanjutkan</span>
                </>
              ) : (
                <>
                  <Pause size={14} weight="fill" aria-hidden="true" className="text-[#6A5A6C]" />
                  <span>Jeda Live</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleManualSync}
              disabled={isSyncing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#311832] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#4B264D] disabled:opacity-60"
            >
              <ArrowsClockwise
                size={14}
                weight="bold"
                aria-hidden="true"
                className={isSyncing ? "animate-spin" : ""}
              />
              <span>{isSyncing ? "Menyinkronkan…" : "Sync Sekarang"}</span>
            </button>

            <Link
              href="/dashboard/connections"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD4DC] bg-white px-3 py-2 text-xs font-semibold text-[#2D182E] hover:bg-[#FAF8F6]"
            >
              <PlugsConnected size={14} weight="bold" aria-hidden="true" />
              <span>Koneksi API</span>
            </Link>

            {authEnabled && (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Keluar dari Mission Control"
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DDD4DC] bg-white px-2.5 py-2 text-xs font-semibold text-[#6A5A6C] hover:border-rose-300 hover:text-rose-700"
              >
                <SignOut size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-6 sm:px-6">
        {/* Single Atomic Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6A5A6C]">
          <span role="status" aria-atomic="true" className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle size={15} weight="fill" aria-hidden="true" className="text-emerald-600" />
            <span>{statusMessage}</span>
          </span>
          <span className="tabular-nums">
            Pembaruan terakhir: {new Date(data.generatedAt).toLocaleTimeString("id-ID")} WIB
          </span>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-900"
          >
            <WarningCircle size={18} weight="bold" aria-hidden="true" className="text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {data.mode === "preview" && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm">
            <div className="space-y-0.5">
              <p className="font-semibold text-[#2D182E]">
                Telemetri Website Aktif · Kanal Sosial dalam Mode Pratinjau
              </p>
              <p className="text-xs text-[#6A5A6C]">
                {data.supabaseConfigured
                  ? "Supabase sudah terhubung. Tambahkan kunci YouTube / Instagram / TikTok atau isi Snapshot Manual di Koneksi API."
                  : "Event dari sugarismonster.my.id langsung tercatat real-time. Hubungkan Supabase & API sosial di Koneksi API untuk data permanen."}
              </p>
            </div>
            <Link
              href="/dashboard/connections"
              className="shrink-0 rounded-xl border border-[#DDD4DC] bg-white px-3.5 py-2 text-xs font-bold text-[#2D182E] hover:bg-[#FAF8F6]"
            >
              Atur Koneksi →
            </Link>
          </div>
        )}

        {/* ROW 1: 4 Clean KPI Cards */}
        <section aria-label="Ringkasan KPI Utama" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl border border-[#E6DFE5] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6A5A6C]">
              <span>Total Views Gabungan</span>
              <TrendUp size={17} weight="bold" aria-hidden="true" className="text-[#6A5A6C]" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#2D182E]">
              {data.kpis.combinedViews.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs font-semibold text-emerald-700 tabular-nums">
              +{data.kpis.combinedViewsDeltaPct.toFixed(1).replace(".", ",")}% dibanding periode lalu
            </p>
          </article>

          <article className="rounded-2xl border border-[#E6DFE5] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6A5A6C]">
              <span>Share &amp; Aksi Viral</span>
              <ShareNetwork size={17} weight="bold" aria-hidden="true" className="text-[#6A5A6C]" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#2D182E]">
              {data.kpis.totalSharesAndViralActions.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs text-[#6A5A6C] tabular-nums">
              Termasuk <strong className="text-[#2D182E]">{data.kpis.whatsappShares.toLocaleString("id-ID")}</strong> klik Bagikan WA
            </p>
          </article>

          <article className="rounded-2xl border border-[#E6DFE5] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6A5A6C]">
              <span>Total Pengikut &amp; Sub</span>
              <UsersThree size={17} weight="bold" aria-hidden="true" className="text-[#6A5A6C]" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#2D182E]">
              {data.kpis.totalAudience.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs font-semibold text-emerald-700 tabular-nums">
              +{data.kpis.audienceDelta.toLocaleString("id-ID")} pengikut baru ({range})
            </p>
          </article>

          <article className="rounded-2xl border border-[#E6DFE5] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6A5A6C]">
              <span>Interaksi Web → Sosial</span>
              <CursorClick size={17} weight="bold" aria-hidden="true" className="text-[#6A5A6C]" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#2D182E]">
              {data.kpis.webToSocialActions.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs text-[#6A5A6C] tabular-nums">
              {data.kpis.cekGulaRuns.toLocaleString("id-ID")} kali Cek Gula dijalankan
            </p>
          </article>
        </section>

        {/* ROW 2: 4-Platform Pulse Grid */}
        <section aria-labelledby="platform-pulse-heading">
          <h2 id="platform-pulse-heading" className="mb-3 font-display text-base font-bold text-[#2D182E]">
            Status 4 Kanal
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.platforms.map((card) => (
              <article
                key={card.platform}
                className="flex flex-col justify-between rounded-2xl border border-[#E6DFE5] bg-white p-4 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF8F6] border border-[#EFEAEF]">
                      <PlatformIcon platform={card.platform} size={18} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#2D182E]">{card.label}</h3>
                      <a
                        href={card.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate text-[11px] text-[#6A5A6C] hover:text-[#2D182E] hover:underline"
                      >
                        {card.handle}
                      </a>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <StatusBadge status={card.status} label={card.freshnessLabel} />
                    {card.isPreviewMetric && (
                      <span className="rounded-full bg-[#FAF8F6] px-2 py-0.5 text-[10px] font-semibold text-[#6A5A6C]">
                        Pratinjau
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6A5A6C]">
                      {card.primaryMetricLabel}
                    </p>
                    <p className="font-display text-2xl font-bold tabular-nums text-[#2D182E]">
                      {card.primaryMetricValue.toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-[#EFEAEF] pt-3 text-xs">
                  <div>
                    <dt className="text-[11px] text-[#6A5A6C]">{card.secondaryMetricLabel}</dt>
                    <dd className="font-bold tabular-nums text-[#2D182E]">{card.secondaryMetricValue}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#6A5A6C]">{card.tertiaryMetricLabel}</dt>
                    <dd className="font-bold tabular-nums text-emerald-700">{card.tertiaryMetricValue}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* ROW 3: Velocity Chart (8 cols) + Live Stream & Alerts (4 cols) */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <VelocityChart data={data.velocitySeries} />
          </div>

          <section
            aria-labelledby="live-stream-heading"
            className="flex flex-col rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs lg:col-span-4"
          >
            <div className="flex items-center justify-between">
              <h2 id="live-stream-heading" className="font-display text-lg font-bold text-[#2D182E]">
                Aliran Live &amp; Info
              </h2>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                {data.recentWebEvents.length} event baru
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {data.alerts.slice(0, 2).map((al) => (
                <div
                  key={al.id}
                  className={`rounded-xl border px-3 py-2.5 text-xs ${
                    al.severity === "spike"
                      ? "border-amber-200 bg-amber-50/70 text-amber-950"
                      : al.severity === "error"
                        ? "border-rose-200 bg-rose-50 text-rose-950"
                        : "border-[#EFEAEF] bg-[#FAF8F6] text-[#2D182E]"
                  }`}
                >
                  <p className="flex items-center gap-1.5 font-semibold">
                    <Sparkle size={13} weight="fill" aria-hidden="true" className="text-amber-600" />
                    <span>{al.title}</span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5B4C5D]">{al.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex-1 border-t border-[#EFEAEF] pt-3">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#6A5A6C]">
                Aktivitas Langsung sugarismonster.my.id
              </p>
              {data.recentWebEvents.length === 0 ? (
                <p className="rounded-xl border border-dashed border-[#DDD4DC] p-3 text-xs text-[#6A5A6C]">
                  Belum ada event baru pada sesi ini. Coba klik{" "}
                  <Link href="/" className="font-semibold text-[#311832] underline">
                    Beranda / Cek Gula
                  </Link>{" "}
                  atau kirim event uji di Koneksi API.
                </p>
              ) : (
                <ul className="max-h-[210px] space-y-2 overflow-y-auto pr-1 text-xs">
                  {data.recentWebEvents.map((ev) => (
                    <li
                      key={ev.id}
                      className="flex items-start justify-between gap-2 rounded-xl border border-[#EFEAEF] bg-[#FAF8F6] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#2D182E]">
                          {EVENT_LABELS[ev.event_name] || ev.event_name}
                        </p>
                        <p className="truncate text-[11px] text-[#6A5A6C]">
                          {ev.route}
                          {ev.monster_slug ? ` · ${ev.monster_slug}` : ""}
                        </p>
                      </div>
                      <span className="shrink-0 tabular-nums text-[10px] font-semibold text-emerald-700">
                        {new Date(ev.created_at).toLocaleTimeString("id-ID")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>

        {/* ROW 4: Sortable Monster Attribution Matrix */}
        <section
          aria-labelledby="monster-matrix-heading"
          className="rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs"
        >
          <div>
            <h2 id="monster-matrix-heading" className="font-display text-lg font-bold text-[#2D182E]">
              Performa per Monster Minuman
            </h2>
            <p className="text-xs text-[#6A5A6C]">
              Gabungan dampak YouTube Shorts, Instagram, TikTok, dan Dossier Website per karakter.
            </p>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E6DFE5]">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E6DFE5] bg-[#FAF8F6] text-[#5B4C5D]">
                  <th scope="col" className="px-4 py-3 font-semibold">Monster</th>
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
                      className="px-3 py-3 font-semibold"
                    >
                      <button
                        type="button"
                        onClick={() => handleSort(field)}
                        className="inline-flex cursor-pointer items-center gap-1 hover:text-[#2D182E]"
                      >
                        <span>{label}</span>
                        <ArrowsDownUp size={12} weight="bold" aria-hidden="true" />
                      </button>
                    </th>
                  ))}
                  <th scope="col" className="px-3 py-3 font-semibold">Retensi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAEF] tabular-nums">
                {sortedMonsters.map((row) => (
                  <tr key={row.slug} className="hover:bg-[#FAF8F6]">
                    <th scope="row" className="px-4 py-3 font-semibold text-[#2D182E]">
                      <Link href={`/monster/${row.slug}`} className="hover:underline">
                        {row.number} {row.monsterName}
                      </Link>
                      <span className="block text-[11px] font-normal text-[#6A5A6C]">
                        {row.drinkName}
                      </span>
                    </th>
                    <td className="px-3 py-3">{row.youtubeViews.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3">{row.instagramReach.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3">{row.tiktokViews.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3">{row.webDossierViews.toLocaleString("id-ID")}</td>
                    <td className="px-3 py-3 font-semibold text-emerald-700">
                      {row.whatsappShares.toLocaleString("id-ID")}
                    </td>
                    <td className="px-3 py-3 font-bold text-[#2D182E]">
                      {row.totalImpact.toLocaleString("id-ID")}
                    </td>
                    <td className="px-3 py-3">
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                        {row.avgWatchThroughPct.toFixed(1).replace(".", ",")}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ROW 5: Unified Comment Inbox + Vote Next Monster Radar */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section
            aria-labelledby="comments-inbox-heading"
            className="rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 id="comments-inbox-heading" className="flex items-center gap-2 font-display text-lg font-bold text-[#2D182E]">
                <ChatCircleText size={20} weight="duotone" aria-hidden="true" className="text-[#6A5A6C]" />
                <span>Kotak Komentar Orang Tua &amp; Anak</span>
              </h2>
              <span className="text-xs text-[#6A5A6C]">{data.comments.length} terbaru</span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {data.comments.map((cm) => (
                <li
                  key={cm.id}
                  className="rounded-xl border border-[#EFEAEF] bg-[#FAF8F6] p-3.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PlatformIcon platform={cm.platform} size={15} />
                      <span className="font-bold text-[#2D182E]">{cm.author_name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {cm.detected_monster_vote && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                          Usul: {cm.detected_monster_vote}
                        </span>
                      )}
                      <span className="rounded-full border border-[#E6DFE5] bg-white px-2 py-0.5 text-[10px] font-semibold uppercase text-[#6A5A6C]">
                        {cm.sentiment_tag}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 leading-relaxed text-[#4A3B4C]">{cm.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="vote-radar-heading"
            className="rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs lg:col-span-5"
          >
            <h2 id="vote-radar-heading" className="font-display text-lg font-bold text-[#2D182E]">
              Radar &ldquo;Usul Monster Berikutnya&rdquo;
            </h2>
            <p className="mt-1 text-xs text-[#6A5A6C]">
              Minuman yang paling sering diminta penonton di komentar untuk bahan{" "}
              <strong className="text-[#2D182E]">Content Research</strong>.
            </p>

            <ul className="mt-4 space-y-3.5">
              {data.voteTallies.map((item, idx) => {
                const topVotes = data.voteTallies[0]?.votes || 1;
                const widthPct = Math.max(18, Math.round((item.votes / topVotes) * 100));
                return (
                  <li key={item.topic} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="text-[#2D182E]">
                        #{idx + 1} {item.topic}
                      </span>
                      <span className="tabular-nums text-[#4B264D]">{item.votes} sebutan</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFEAEF]">
                      <div
                        className="h-full rounded-full bg-[#4B264D]"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-[#6A5A6C]">
                      <span>Kanal:</span>
                      {item.platforms.map((p) => (
                        <span key={p} className="inline-flex items-center gap-1 uppercase">
                          <PlatformIcon platform={p} size={11} />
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
