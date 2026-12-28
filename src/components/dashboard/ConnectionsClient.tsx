"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  WarningCircle,
  PlugsConnected,
  PaperPlaneTilt,
  FloppyDisk,
} from "@phosphor-icons/react";
import type { PlatformConnectionView } from "@/lib/mission-control/types";

interface ConnectionsClientProps {
  initialConnections: PlatformConnectionView[];
  supabaseConfigured: boolean;
}

export function ConnectionsClient({
  initialConnections,
  supabaseConfigured,
}: ConnectionsClientProps) {
  const [connections, setConnections] = useState(initialConnections);
  const [platform, setPlatform] = useState<"youtube" | "instagram" | "tiktok">("tiktok");
  const [followers, setFollowers] = useState("1600");
  const [totalViews, setTotalViews] = useState("26500");
  const [totalLikes, setTotalLikes] = useState("1950");
  const [totalComments, setTotalComments] = useState("142");
  const [totalShares, setTotalShares] = useState("385");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleTestTelemetry = async () => {
    setBusy(true);
    setFeedback(null);
    setError(null);
    try {
      const res = await fetch("/api/telemetry/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_name: "cek_gula_run",
          route: "/#cek-gula",
          monster_slug: "es-teh-jumbo",
          meta: { source: "connections_test" },
        }),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      setFeedback("Event uji telemetri Website berhasil dikirim! Kembali ke Mission Control untuk melihatnya live.");
    } catch {
      setError("Gagal mengirim event uji telemetri.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSnapshot = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setFeedback(null);
    setError(null);
    try {
      const res = await fetch("/api/dashboard/sync", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform,
          followers: Number(followers),
          totalViews: Number(totalViews),
          totalLikes: Number(totalLikes),
          totalComments: Number(totalComments),
          totalShares: Number(totalShares),
        }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan snapshot");

      const overviewRes = await fetch("/api/dashboard/overview?range=7d", { cache: "no-store" });
      if (overviewRes.ok) {
        const next = await overviewRes.json();
        setConnections(next.connections);
      }
      setFeedback(`Snapshot manual untuk ${platform.toUpperCase()} tersimpan dan langsung aktif di Mission Control.`);
    } catch {
      setError("Gagal menyimpan snapshot manual.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="sim-dark-surface min-h-screen bg-[#1E0D1F] py-8 text-canvas-cream">
      <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-mint-glow hover:underline"
            >
              <ArrowLeft size={15} weight="bold" aria-hidden="true" />
              <span>Kembali ke Mission Control</span>
            </Link>
            <h1 className="mt-1.5 flex items-center gap-2 font-display text-3xl font-bold text-canvas-cream">
              <PlugsConnected size={28} weight="duotone" aria-hidden="true" className="text-mint-glow" />
              <span>Koneksi API &amp; Kuota Platform</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleTestTelemetry}
            disabled={busy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-canvas-cream bg-mint-glow px-4 py-2.5 font-display text-xs font-bold text-plum-ink"
          >
            <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
            <span>Kirim Event Uji Website</span>
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            aria-atomic="true"
            className="flex items-center gap-2 rounded-2xl border-2 border-mint-glow bg-mint-glow/20 px-4 py-3 text-sm font-bold text-mint-glow"
          >
            <CheckCircle size={20} weight="bold" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-2xl border-2 border-wrapper-coral bg-wrapper-coral-dark px-4 py-3 text-sm font-bold text-canvas-cream"
          >
            <WarningCircle size={20} weight="bold" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Supabase Storage Status */}
        <section className="rounded-[20px] border-2 border-monster-plum bg-[#3B1E3E] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-canvas-cream">
                Supabase Postgres + Realtime + Auth
              </h2>
              <p className="text-xs text-sugar-cream/80">
                Jalankan migrasi <code className="rounded bg-plum-ink px-1.5 py-0.5">supabase/migrations/0001_mission_control.sql</code> dan isi variabel di Vercel / <code className="rounded bg-plum-ink px-1.5 py-0.5">.env.local</code>.
              </p>
            </div>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-bold ${
                supabaseConfigured
                  ? "border-mint-glow bg-mint-glow/20 text-mint-glow"
                  : "border-caramel-drip bg-caramel-drip/20 text-caramel-drip"
              }`}
            >
              {supabaseConfigured ? "Supabase Terhubung" : "Belum Dikonfigurasi (Mode Memori Lokal)"}
            </span>
          </div>
        </section>

        {/* 4 Platform Connector Cards */}
        <section className="grid gap-4 sm:grid-cols-2">
          {connections.map((conn) => {
            const quotaPct = Math.min(
              100,
              Math.round((conn.quota_used_today / Math.max(1, conn.quota_daily_limit)) * 100)
            );
            return (
              <article
                key={conn.platform}
                className="rounded-[20px] border-2 border-monster-plum bg-plum-ink p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-canvas-cream">{conn.label}</h3>
                    <p className="text-xs font-semibold text-sugar-cream/75">{conn.account_handle}</p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      conn.status === "live" || conn.status === "connected"
                        ? "border-mint-glow bg-mint-glow/20 text-mint-glow"
                        : "border-caramel-drip/70 bg-caramel-drip/15 text-caramel-drip"
                    }`}
                  >
                    {conn.freshness_label}
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-sugar-cream/85">
                    <span>Kuota API Harian</span>
                    <span className="tabular-nums font-bold">
                      {conn.quota_used_today.toLocaleString("id-ID")} /{" "}
                      {conn.quota_daily_limit.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1E0D1F]">
                    <div
                      className="h-full rounded-full bg-mint-glow"
                      style={{ width: `${Math.max(4, quotaPct)}%` }}
                    />
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-sugar-cream/75">
                  Env server:{" "}
                  <strong className={conn.env_ready ? "text-mint-glow" : "text-caramel-drip"}>
                    {conn.env_ready ? "Siap (Kunci terdeteksi)" : "Menunggu kunci di .env / Vercel"}
                  </strong>
                </p>
                {conn.last_error && (
                  <p className="mt-1 text-[11px] font-semibold text-wrapper-coral">{conn.last_error}</p>
                )}
              </article>
            );
          })}
        </section>

        {/* Manual Snapshot Fallback Form (Ideal while awaiting Meta/TikTok App Review) */}
        <section className="rounded-[20px] border-2 border-monster-plum bg-[#3B1E3E] p-5 sm:p-6">
          <h2 className="font-display text-xl font-bold text-canvas-cream">
            Input Snapshot Manual (Fallback TikTok / Instagram / YouTube)
          </h2>
          <p className="mt-1 text-xs text-sugar-cream/80">
            Sembari menunggu persetujuan OAuth Meta Graph atau TikTok Display API, Anda bisa mencatat
            angka terbaru secara instan agar dashboard tetap mencerminkan kondisi real.
          </p>

          <form onSubmit={handleSaveSnapshot} className="mt-4 grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-bold text-sugar-cream">
              <span>Platform</span>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as "youtube" | "instagram" | "tiktok")}
                className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-2 text-sm font-semibold text-canvas-cream"
              >
                <option value="youtube">YouTube (@sugarismonster)</option>
                <option value="instagram">Instagram (@sugarismonster)</option>
                <option value="tiktok">TikTok (@sugarismonster)</option>
              </select>
            </label>

            <label className="block text-xs font-bold text-sugar-cream">
              <span>Pengikut / Subscriber</span>
              <input
                type="number"
                min={0}
                value={followers}
                onChange={(e) => setFollowers(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-2 text-sm font-semibold tabular-nums text-canvas-cream"
              />
            </label>

            <label className="block text-xs font-bold text-sugar-cream">
              <span>Total Views / Reach</span>
              <input
                type="number"
                min={0}
                value={totalViews}
                onChange={(e) => setTotalViews(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-2 text-sm font-semibold tabular-nums text-canvas-cream"
              />
            </label>

            <label className="block text-xs font-bold text-sugar-cream">
              <span>Total Likes</span>
              <input
                type="number"
                min={0}
                value={totalLikes}
                onChange={(e) => setTotalLikes(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-2 text-sm font-semibold tabular-nums text-canvas-cream"
              />
            </label>

            <label className="block text-xs font-bold text-sugar-cream">
              <span>Total Komentar</span>
              <input
                type="number"
                min={0}
                value={totalComments}
                onChange={(e) => setTotalComments(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-2 text-sm font-semibold tabular-nums text-canvas-cream"
              />
            </label>

            <label className="block text-xs font-bold text-sugar-cream">
              <span>Total Shares</span>
              <input
                type="number"
                min={0}
                value={totalShares}
                onChange={(e) => setTotalShares(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-2 text-sm font-semibold tabular-nums text-canvas-cream"
              />
            </label>

            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-canvas-cream bg-mint-glow px-5 py-2.5 font-display text-sm font-bold text-plum-ink disabled:opacity-60"
              >
                <FloppyDisk size={18} weight="bold" aria-hidden="true" />
                <span>Simpan Snapshot ke Mission Control</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
