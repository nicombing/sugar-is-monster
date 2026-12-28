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
    <div className="min-h-screen bg-[#FAF8F6] py-8 text-[#2D182E]">
      <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B264D] hover:underline"
            >
              <ArrowLeft size={14} weight="bold" aria-hidden="true" />
              <span>Kembali ke Mission Control</span>
            </Link>
            <h1 className="mt-1.5 flex items-center gap-2 font-display text-2xl font-bold text-[#2D182E] sm:text-3xl">
              <PlugsConnected size={26} weight="duotone" aria-hidden="true" className="text-[#4B264D]" />
              <span>Koneksi API &amp; Kuota Platform</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleTestTelemetry}
            disabled={busy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#311832] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#4B264D]"
          >
            <PaperPlaneTilt size={15} weight="bold" aria-hidden="true" />
            <span>Kirim Event Uji Website</span>
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            aria-atomic="true"
            className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
          >
            <CheckCircle size={18} weight="fill" aria-hidden="true" className="text-emerald-600" />
            <span>{feedback}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-900"
          >
            <WarningCircle size={18} weight="bold" aria-hidden="true" className="text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <section className="rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-[#2D182E]">
                Supabase Postgres + Realtime + Auth
              </h2>
              <p className="text-xs text-[#6A5A6C]">
                Jalankan migrasi <code className="rounded bg-[#FAF8F6] px-1.5 py-0.5 text-[#2D182E]">supabase/migrations/0001_mission_control.sql</code> dan isi variabel di Vercel / <code className="rounded bg-[#FAF8F6] px-1.5 py-0.5 text-[#2D182E]">.env.local</code>.
              </p>
            </div>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                supabaseConfigured
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {supabaseConfigured ? "Supabase Terhubung" : "Belum Dikonfigurasi (Mode Memori Lokal)"}
            </span>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          {connections.map((conn) => {
            const quotaPct = Math.min(
              100,
              Math.round((conn.quota_used_today / Math.max(1, conn.quota_daily_limit)) * 100)
            );
            return (
              <article
                key={conn.platform}
                className="rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#2D182E]">{conn.label}</h3>
                    <p className="text-xs text-[#6A5A6C]">{conn.account_handle}</p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      conn.status === "live" || conn.status === "connected"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    {conn.freshness_label}
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#5B4C5D]">
                    <span>Kuota API Harian</span>
                    <span className="tabular-nums font-semibold text-[#2D182E]">
                      {conn.quota_used_today.toLocaleString("id-ID")} /{" "}
                      {conn.quota_daily_limit.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFEAEF]">
                    <div
                      className="h-full rounded-full bg-[#4B264D]"
                      style={{ width: `${Math.max(4, quotaPct)}%` }}
                    />
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-[#6A5A6C]">
                  Env server:{" "}
                  <strong className={conn.env_ready ? "text-emerald-700" : "text-amber-700"}>
                    {conn.env_ready ? "Siap (Kunci terdeteksi)" : "Menunggu kunci di .env / Vercel"}
                  </strong>
                </p>
                {conn.last_error && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-700">{conn.last_error}</p>
                )}
              </article>
            );
          })}
        </section>

        <section className="rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="font-display text-lg font-bold text-[#2D182E]">
            Input Snapshot Manual (Fallback TikTok / Instagram / YouTube)
          </h2>
          <p className="mt-1 text-xs text-[#6A5A6C]">
            Sembari menunggu persetujuan OAuth Meta Graph atau TikTok Display API, catat angka
            terbaru di sini agar Mission Control tetap akurat.
          </p>

          <form onSubmit={handleSaveSnapshot} className="mt-4 grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-semibold text-[#4A3B4C]">
              <span>Platform</span>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as "youtube" | "instagram" | "tiktok")}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3 py-2 text-sm font-medium text-[#2D182E]"
              >
                <option value="youtube">YouTube (@sugarismonster)</option>
                <option value="instagram">Instagram (@sugarismonster)</option>
                <option value="tiktok">TikTok (@sugarismonster)</option>
              </select>
            </label>

            <label className="block text-xs font-semibold text-[#4A3B4C]">
              <span>Pengikut / Subscriber</span>
              <input
                type="number"
                min={0}
                value={followers}
                onChange={(e) => setFollowers(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3 py-2 text-sm font-medium tabular-nums text-[#2D182E]"
              />
            </label>

            <label className="block text-xs font-semibold text-[#4A3B4C]">
              <span>Total Views / Reach</span>
              <input
                type="number"
                min={0}
                value={totalViews}
                onChange={(e) => setTotalViews(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3 py-2 text-sm font-medium tabular-nums text-[#2D182E]"
              />
            </label>

            <label className="block text-xs font-semibold text-[#4A3B4C]">
              <span>Total Likes</span>
              <input
                type="number"
                min={0}
                value={totalLikes}
                onChange={(e) => setTotalLikes(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3 py-2 text-sm font-medium tabular-nums text-[#2D182E]"
              />
            </label>

            <label className="block text-xs font-semibold text-[#4A3B4C]">
              <span>Total Komentar</span>
              <input
                type="number"
                min={0}
                value={totalComments}
                onChange={(e) => setTotalComments(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3 py-2 text-sm font-medium tabular-nums text-[#2D182E]"
              />
            </label>

            <label className="block text-xs font-semibold text-[#4A3B4C]">
              <span>Total Shares</span>
              <input
                type="number"
                min={0}
                value={totalShares}
                onChange={(e) => setTotalShares(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3 py-2 text-sm font-medium tabular-nums text-[#2D182E]"
              />
            </label>

            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#311832] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#4B264D] disabled:opacity-60"
              >
                <FloppyDisk size={17} weight="bold" aria-hidden="true" />
                <span>Simpan Snapshot ke Mission Control</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
