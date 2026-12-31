import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  CircleDashed,
  FolderOpen,
  FilmSlate,
  CalendarBlank,
  Stack,
  Palette,
  BookOpenText,
  Globe,
  FileText,
  CalendarCheck,
} from "@phosphor-icons/react/dist/ssr";
import {
  getStudioDashboardData,
  PIPELINE_STAGES,
  type PipelineStage,
  type WorkstreamRow,
} from "@/lib/studio-data";
import { RoadmapFilterClient } from "@/components/studio/RoadmapFilterClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio — Project Status & Production Flow",
  description:
    "Internal Sugar Is Monster project status, 6-stage pipeline, auto-synced episode outputs tracker, and 90-day 28-episode roadmap.",
  robots: {
    index: false,
    follow: false,
  },
};

function WorkstreamIcon({ id }: { id: WorkstreamRow["id"] }) {
  switch (id) {
    case "brand":
      return <Palette size={19} weight="duotone" aria-hidden="true" className="text-wrapper-coral-dark" />;
    case "content":
      return <BookOpenText size={19} weight="duotone" aria-hidden="true" className="text-[#4B264D]" />;
    case "production":
      return <FilmSlate size={19} weight="duotone" aria-hidden="true" className="text-amber-700" />;
    case "website":
      return <Globe size={19} weight="duotone" aria-hidden="true" className="text-emerald-700" />;
  }
}

function StageStatusPill({ status }: { status: PipelineStage }) {
  const map: Record<PipelineStage, string> = {
    PLANNED: "border-[#E6DFE5] bg-[#FAF8F6] text-[#6A5A6C]",
    DRAFTING: "border-amber-200 bg-amber-50 text-amber-800",
    LOCKED_FOR_PRODUCTION: "border-[#C7B3C8] bg-[#F3EDF2] text-plum-ink",
    IN_PRODUCTION: "border-amber-300 bg-amber-100 text-amber-950",
    READY_TO_PUBLISH: "border-emerald-200 bg-emerald-50 text-emerald-800",
    PUBLISHED: "border-emerald-700 bg-emerald-700 text-white",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${map[status]}`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}

const CATEGORY_LABELS: Record<string, string> = {
  sheets: "Model Sheets",
  keyframes: "9:16 Keyframes",
  audio: "Audio Mix",
  video: "Video & Thumb",
  carousel: "6-Slide Carousel",
  other: "Other",
};

export default function StudioPage() {
  const data = getStudioDashboardData();

  return (
    <div className="min-h-screen bg-[#FAF8F6] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        {/* Studio Header */}
        <header className="flex flex-col gap-4 border-b border-[#E6DFE5] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DFE5] bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-[#5B4C5D]">
                <FilmSlate size={14} weight="bold" aria-hidden="true" className="text-wrapper-coral-dark" />
                <span>Internal Studio · noindex</span>
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                {"Auto-Synced from episodes/*/brief.json"}
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-plum-ink sm:text-4xl">
              Project Status &amp; Production Flow
            </h1>
            <p className="max-w-2xl text-sm text-[#5B4C5D] sm:text-base">
              Papan kendali internal <strong>Sugar Is Monster</strong> — melacak alur produksi 6 tahap,
              status 4 workstream, progres aset otomatis di folder <code className="rounded bg-white px-1.5 py-0.5 text-xs text-plum-ink border border-[#E6DFE5]">{"episodes/*/outputs/"}</code>,
              dan roadmap 90 hari ({data.totalRoadmapEpisodes} episode).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A5A6C]">
            <span className="rounded-xl border border-[#E6DFE5] bg-white px-3 py-2 font-semibold tabular-nums">
              Terakhir dipindai: {new Date(data.scannedAt).toLocaleTimeString("id-ID")} WIB
            </span>
            <Link
              href="/"
              className="rounded-xl border border-[#DDD4DC] bg-white px-3 py-2 font-semibold text-plum-ink hover:bg-[#F3EDF2]"
            >
              Lihat Website Publik →
            </Link>
          </div>
        </header>

        {/* SECTION 1: 6-Stage Pipeline Flow Bar */}
        <section aria-labelledby="pipeline-heading" className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="pipeline-heading"
              className="flex items-center gap-2 font-display text-xl font-bold text-plum-ink sm:text-2xl"
            >
              <Stack size={22} weight="duotone" aria-hidden="true" className="text-[#4B264D]" />
              <span>1. Alur Pipeline 6 Tahap</span>
            </h2>
            <span className="text-xs font-semibold text-[#6A5A6C] tabular-nums">
              Total {data.totalRoadmapEpisodes} episode dalam bank konten 90 hari
            </span>
          </div>

          <div className="sim-card bg-white p-4 sm:p-5">
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {PIPELINE_STAGES.map((stage, idx) => {
                const count = data.pipelineCounts[stage.id];
                const isActive = count > 0 && stage.id !== "PLANNED";
                return (
                  <li
                    key={stage.id}
                    className={`relative flex flex-col justify-between rounded-2xl border p-3.5 ${
                      isActive
                        ? "border-plum-ink bg-[#F3EDF2]/65"
                        : "border-[#E6DFE5] bg-[#FAF8F6]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6A5A6C]">
                        Tahap {idx + 1}
                      </span>
                      {idx < PIPELINE_STAGES.length - 1 && (
                        <ArrowRight
                          size={13}
                          weight="bold"
                          aria-hidden="true"
                          className="hidden text-[#A393A5] lg:block"
                        />
                      )}
                    </div>

                    <div className="mt-2">
                      <p className="font-display text-3xl font-bold tabular-nums text-plum-ink">
                        {count}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-bold text-plum-ink">
                        {stage.label}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] font-semibold text-[#6A5A6C] break-all">
                        {stage.shortLabel}
                      </p>
                    </div>

                    <p className="mt-2 text-[11px] leading-snug text-[#5B4C5D]">
                      {stage.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* SECTION 2: Launch Calendar & Posting Schedule (Synced from Content Research) */}
        <section aria-labelledby="launch-calendar-heading" className="space-y-3.5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2
                id="launch-calendar-heading"
                className="flex items-center gap-2 font-display text-xl font-bold text-plum-ink sm:text-2xl"
              >
                <CalendarCheck size={22} weight="duotone" aria-hidden="true" className="text-wrapper-coral-dark" />
                <span>2. Jadwal Launch &amp; Posting (Mulai Jum, 1 Jan 2027)</span>
              </h2>
              <p className="mt-0.5 text-xs text-[#6A5A6C] sm:text-sm">
                Kalender tayang awal dari <strong>Content Research</strong> (jeda 48 jam antar Shorts agar algoritma
                bernafas) dengan status produksi yang tersinkronisasi otomatis.
              </p>
            </div>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-900">
              YouTube: pilih &ldquo;No, it&apos;s not made for kids&rdquo; agar komentar aktif
            </span>
          </div>

          <div className="sim-card overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E6DFE5] bg-[#FAF8F6] text-[11px] uppercase tracking-wide text-[#6A5A6C]">
                    <th scope="col" className="px-4 py-3 font-bold">Date</th>
                    <th scope="col" className="px-4 py-3 font-bold">Posting Time (WIB)</th>
                    <th scope="col" className="px-4 py-3 font-bold">What to Post</th>
                    <th scope="col" className="px-4 py-3 font-bold">Platform</th>
                    <th scope="col" className="px-4 py-3 font-bold">Status</th>
                    <th scope="col" className="px-4 py-3 font-bold">What Happens Behind the Scenes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECEF]">
                  {data.launchSchedule.map((item) => (
                    <tr
                      key={item.id}
                      className={
                        item.dayTag.includes("Launch")
                          ? "bg-emerald-50/35 hover:bg-emerald-50/55"
                          : "hover:bg-[#FAF8F6]/80"
                      }
                    >
                      <td className="whitespace-nowrap px-4 py-3.5 align-top">
                        <p className="font-display font-bold text-plum-ink">{item.dateLabel}</p>
                        <p className="mt-0.5 text-[11px] font-semibold text-wrapper-coral-dark">
                          {item.dayTag}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 align-top">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DFE5] bg-[#FAF8F6] px-2.5 py-1 font-display text-xs font-bold tabular-nums text-plum-ink">
                          <Clock size={13} weight="bold" aria-hidden="true" className="text-monster-plum" />
                          <span>{item.postingTimeWib}</span>
                        </span>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <p className="font-semibold text-plum-ink">{item.deliverable}</p>
                        <span
                          className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                            item.formatType === "Short"
                              ? "bg-[#F3EDF2] text-plum-ink"
                              : "bg-amber-50 text-amber-900 border border-amber-200"
                          }`}
                        >
                          {item.formatType}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="flex flex-wrap gap-1">
                          {item.platforms.map((platform) => (
                            <span
                              key={platform}
                              className="rounded-md border border-[#E6DFE5] bg-white px-2 py-0.5 text-[11px] font-medium text-[#4A3B4C]"
                            >
                              {platform}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 align-top">
                        <StageStatusPill status={item.status} />
                      </td>
                      <td className="max-w-[260px] px-4 py-3.5 align-top text-xs leading-relaxed text-[#4A3B4C]">
                        {item.behindTheScenes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Ongoing Weekly Rhythm (Week 2+) */}
            <div className="border-t border-[#E6DFE5] bg-[#FAF8F6] px-5 py-4">
              <p className="mb-2.5 font-display text-xs font-bold uppercase tracking-wide text-[#5B4C5D]">
                Ritme Rutin Mingguan (Minggu ke-2 &amp; Seterusnya · 2 Shorts + 1 Carousel / Minggu)
              </p>
              <div className="grid gap-3 md:grid-cols-3">
                {data.weeklyCadence.map((slot) => (
                  <div
                    key={slot.day}
                    className="rounded-xl border border-[#E6DFE5] bg-white px-3.5 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-plum-ink">{slot.day}</span>
                      <span className="rounded-md bg-[#F3EDF2] px-2 py-0.5 font-display text-xs font-bold tabular-nums text-plum-ink">
                        {slot.timeWib}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-wrapper-coral-dark">
                      {slot.deliverable}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#5B4C5D]">{slot.windowNote}</p>
                    <p className="mt-1 text-[10px] font-medium text-[#6A5A6C]">{slot.platforms}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Workstreams Board (Done / Undergoing / Not Built Yet across Brand, Content, Production, Website) */}
        <section aria-labelledby="workstreams-heading" className="space-y-3.5">
          <div>
            <h2
              id="workstreams-heading"
              className="font-display text-xl font-bold text-plum-ink sm:text-2xl"
            >
              3. Papan Status Workstream
            </h2>
            <p className="mt-0.5 text-xs text-[#6A5A6C] sm:text-sm">
              Ringkasan progres lintas 4 pilar utama: <strong>Brand</strong>, <strong>Content</strong>,{" "}
              <strong>Production</strong>, dan <strong>Website</strong>.
            </p>
          </div>

          <div className="space-y-4">
            {data.workstreams.map((ws) => (
              <article key={ws.id} className="sim-card overflow-hidden bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DFE5] bg-[#FAF8F6] px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6DFE5] bg-white">
                      <WorkstreamIcon id={ws.id} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-plum-ink">{ws.name}</h3>
                      <p className="text-[11px] text-[#6A5A6C]">{ws.ownerLabel}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold tabular-nums">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-800 border border-emerald-200">
                      Done: {ws.columns.done.length}
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-800 border border-amber-200">
                      Undergoing: {ws.columns.undergoing.length}
                    </span>
                    <span className="rounded-full bg-[#FAF8F6] px-2.5 py-0.5 text-[#6A5A6C] border border-[#E6DFE5]">
                      Not Built Yet: {ws.columns.notBuiltYet.length}
                    </span>
                  </div>
                </div>

                <div className="grid divide-y divide-[#EFEAEF] md:grid-cols-3 md:divide-x md:divide-y-0">
                  {/* Done */}
                  <div className="p-4 sm:p-5">
                    <p className="mb-2.5 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wide text-emerald-800">
                      <CheckCircle size={15} weight="fill" aria-hidden="true" className="text-emerald-600" />
                      <span>Done</span>
                    </p>
                    <ul className="space-y-2 text-xs leading-relaxed text-[#3B2C3D]">
                      {ws.columns.done.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Undergoing */}
                  <div className="bg-amber-50/25 p-4 sm:p-5">
                    <p className="mb-2.5 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wide text-amber-900">
                      <Clock size={15} weight="fill" aria-hidden="true" className="text-amber-600" />
                      <span>Undergoing</span>
                    </p>
                    <ul className="space-y-2 text-xs leading-relaxed text-[#3B2C3D]">
                      {ws.columns.undergoing.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Not Built Yet */}
                  <div className="p-4 sm:p-5">
                    <p className="mb-2.5 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wide text-[#6A5A6C]">
                      <CircleDashed size={15} weight="bold" aria-hidden="true" className="text-[#8E7D90]" />
                      <span>Not Built Yet</span>
                    </p>
                    <ul className="space-y-2 text-xs leading-relaxed text-[#5B4C5D]">
                      {ws.columns.notBuiltYet.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7B8C8]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 3: Auto-Synced Episode Tracker (Reads brief.json and checks outputs folder) */}
        <section aria-labelledby="episode-tracker-heading" className="space-y-3.5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2
                id="episode-tracker-heading"
                className="flex items-center gap-2 font-display text-xl font-bold text-plum-ink sm:text-2xl"
              >
                <FolderOpen size={22} weight="duotone" aria-hidden="true" className="text-wrapper-coral-dark" />
                <span>4. Auto-Synced Episode Tracker</span>
              </h2>
              <p className="mt-0.5 text-xs text-[#6A5A6C] sm:text-sm">
                Membaca langsung setiap <code className="rounded bg-white px-1.5 py-0.5 text-[11px] border border-[#E6DFE5]">{"episodes/*/brief.json"}</code> dan memverifikasi keberadaan file di{" "}
                <code className="rounded bg-white px-1.5 py-0.5 text-[11px] border border-[#E6DFE5]">productionOutputs.requiredFiles</code> secara otomatis.
              </p>
            </div>
            <span className="text-xs font-semibold tabular-nums text-[#5B4C5D]">
              {data.episodes.length} folder brief terdeteksi
            </span>
          </div>

          {data.episodes.length === 0 ? (
            <div className="sim-card bg-white p-6 text-sm text-[#6A5A6C]">
              Belum ada folder <code>{"episodes/*/brief.json"}</code> yang terdeteksi.
            </div>
          ) : (
            <div className="space-y-4">
              {data.episodes.map((ep) => (
                <article key={ep.slug} className="sim-card overflow-hidden bg-white p-5 sm:p-6">
                  {/* Top Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-xs font-bold uppercase tracking-wide text-wrapper-coral-dark">
                          {ep.episodeId.toUpperCase()} · Monster {ep.monsterNumber}
                        </span>
                        <StageStatusPill status={ep.status} />
                        {ep.lockedDate && (
                          <span className="text-xs text-[#6A5A6C]">Locked {ep.lockedDate}</span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-plum-ink sm:text-2xl">
                        {ep.titleWorking}
                      </h3>
                      <p className="text-xs text-[#5B4C5D]">
                        Target {ep.targetDurationSeconds}s · {ep.genericDrink} ({ep.gramsRange} /{" "}
                        {ep.teaspoonsRange}) · Folder:{" "}
                        <code className="rounded bg-[#FAF8F6] px-1.5 py-0.5 text-[11px] text-plum-ink">
                          {ep.outputsBaseDir}/
                        </code>
                      </p>
                    </div>

                    {/* Asset Progress Summary */}
                    <div className="min-w-[180px] rounded-2xl border border-[#E6DFE5] bg-[#FAF8F6] px-4 py-3 text-right">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6A5A6C]">
                        Progres Aset Produksi
                      </p>
                      <p className="font-display text-2xl font-bold tabular-nums text-plum-ink">
                        {ep.presentCount} / {ep.totalCount}{" "}
                        <span className="text-sm font-semibold text-[#6A5A6C]">({ep.progressPct}%)</span>
                      </p>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E6DFE5]">
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all"
                          style={{ width: `${ep.progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Handoff Doc Checks + Category Breakdown */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-y border-[#EFEAEF] py-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-900">
                      <FileText size={14} weight="bold" aria-hidden="true" />
                      <span>brief.json</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-semibold ${
                        ep.hasScriptDoc
                          ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                          : "border-[#E6DFE5] bg-[#FAF8F6] text-[#6A5A6C]"
                      }`}
                    >
                      <FileText size={14} weight="bold" aria-hidden="true" />
                      <span>script-and-storyboard.md</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-semibold ${
                        ep.hasCarouselDoc
                          ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                          : "border-[#E6DFE5] bg-[#FAF8F6] text-[#6A5A6C]"
                      }`}
                    >
                      <FileText size={14} weight="bold" aria-hidden="true" />
                      <span>carousel-6-slide.md</span>
                    </span>

                    <span className="mx-1 hidden h-4 w-px bg-[#E6DFE5] sm:inline-block" aria-hidden="true" />

                    {Object.entries(ep.categoryCounts).map(([cat, counts]) => {
                      const complete = counts.present === counts.total && counts.total > 0;
                      return (
                        <span
                          key={cat}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-semibold tabular-nums ${
                            complete
                              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                              : counts.present > 0
                                ? "border-amber-200 bg-amber-50 text-amber-900"
                                : "border-[#E6DFE5] bg-[#FAF8F6] text-[#5B4C5D]"
                          }`}
                        >
                          <span>{CATEGORY_LABELS[cat] || cat}:</span>
                          <span>
                            {counts.present}/{counts.total}
                          </span>
                        </span>
                      );
                    })}
                  </div>

                  {/* Detailed File Checklist */}
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6A5A6C]">
                      Checklist File Output Wajib ({ep.outputsBaseDir}/)
                    </p>
                    <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                      {ep.requiredFiles.map((file) => (
                        <li
                          key={file.relativePath}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                            file.exists
                              ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                              : "border-[#EFEAEF] bg-[#FAF8F6] text-[#5B4C5D]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {file.exists ? (
                              <CheckCircle
                                size={15}
                                weight="fill"
                                aria-hidden="true"
                                className="shrink-0 text-emerald-600"
                              />
                            ) : (
                              <CircleDashed
                                size={15}
                                weight="bold"
                                aria-hidden="true"
                                className="shrink-0 text-[#A393A5]"
                              />
                            )}
                            <code className="truncate font-mono text-[11px]">{file.relativePath}</code>
                          </span>
                          <span className="shrink-0 text-[10px] font-semibold">
                            {file.exists
                              ? `${Math.max(1, Math.round(file.sizeBytes / 1024))} KB`
                              : "Pending"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* SECTION 4: 90-Day Arc Roadmap (28 Episodes across Arc 1–4 from docs/content-research.md) */}
        <section aria-labelledby="roadmap-heading" className="space-y-3.5">
          <div>
            <h2
              id="roadmap-heading"
              className="flex items-center gap-2 font-display text-xl font-bold text-plum-ink sm:text-2xl"
            >
              <CalendarBlank size={22} weight="duotone" aria-hidden="true" className="text-[#4B264D]" />
              <span>5. Roadmap 90 Hari ({data.totalRoadmapEpisodes} Episode · Arc 1–4)</span>
            </h2>
            <p className="mt-0.5 text-xs text-[#6A5A6C] sm:text-sm">
              Diparsing langsung dari{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-[11px] border border-[#E6DFE5]">
                docs/content-research.md
              </code>{" "}
              dan disinkronkan otomatis dengan status tiap folder <code className="rounded bg-white px-1.5 py-0.5 text-[11px] border border-[#E6DFE5]">{"episodes/*/brief.json"}</code>.
            </p>
          </div>

          <RoadmapFilterClient arcs={data.arcs} />
        </section>
      </div>
    </div>
  );
}
