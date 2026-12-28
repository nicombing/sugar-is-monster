"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Play, BookOpenText, X, YoutubeLogo, Eye } from "@phosphor-icons/react";
import type { ShortEpisode } from "@/data/episodes";
import { BRAND_META } from "@/data/guidelines";
import { trackWebEvent } from "@/lib/mission-control/track-client";

interface ShortsCardProps {
  episode: ShortEpisode;
}

export function ShortsCard({ episode }: ShortsCardProps) {
  const [showTranscript, setShowTranscript] = useState(false);
  const [previewReveal, setPreviewReveal] = useState(false);

  useEffect(() => {
    if (!showTranscript) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowTranscript(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showTranscript]);

  return (
    <>
      <article className="sim-card flex flex-col overflow-hidden bg-canvas-cream">
        {/* 9:16 Vertical Shorts Poster Preview (Poster-first — zero heavy YouTube iframe bloat) */}
        <div className="relative aspect-[9/14] w-full overflow-hidden border-b-[3px] border-plum-ink bg-plum-ink">
          <img
            src={previewReveal ? episode.revealPreviewImage : episode.posterImage}
            alt={`Poster ${episode.number}: ${episode.title}`}
            className="h-full w-full object-cover transition-transform duration-300"
          />

          {/* Gradient scrim for high-contrast caption legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-ink/90 via-plum-ink/15 to-plum-ink/35"
          />

          {/* Top Bar */}
          <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
            <span className="rounded-full border-2 border-plum-ink bg-sugar-cream px-2.5 py-0.5 font-display text-xs font-bold text-plum-ink">
              {episode.number} · {episode.duration}
            </span>
            <span
              className={`rounded-full border-2 px-2.5 py-0.5 font-display text-xs font-bold ${
                episode.status === "ready"
                  ? "border-plum-ink bg-mint-glow text-plum-ink"
                  : "border-canvas-cream/50 bg-plum-ink/90 text-sugar-cream"
              }`}
            >
              {episode.statusLabel}
            </span>
          </div>

          {/* Center Preview Toggle Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setPreviewReveal((prev) => !prev)}
              aria-pressed={previewReveal}
              aria-label={`Pratinjau adegan bongkar ${episode.title}`}
              className="sim-tactile-sm flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-[3px] border-plum-ink bg-wrapper-coral-dark text-canvas-cream shadow-[0_5px_0_#311832]"
            >
              {previewReveal ? (
                <Eye size={28} weight="bold" aria-hidden="true" />
              ) : (
                <Play size={28} weight="fill" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Bottom Shorts Subtitle Hook (Brand Guidelines §4 Fredoka Bold + Dark Plum Stroke feel) */}
          <div className="absolute bottom-3 left-3 right-3 text-center">
            <span className="inline-block rounded-xl border-2 border-plum-ink bg-wrapper-coral px-3 py-1 font-display text-base font-bold tracking-wide text-canvas-cream shadow-[0_3px_0_#311832]">
              {episode.hookText}
            </span>
            <p className="mt-1.5 text-xs font-bold text-sugar-cream">{episode.sugarHighlight}</p>
          </div>
        </div>

        {/* Card Info */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <h3 className="font-display text-lg font-bold leading-snug text-plum-ink">
              {episode.title}
            </h3>
            <p className="mt-1.5 text-xs font-medium leading-relaxed text-plum-ink/80">
              {episode.summary}
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setShowTranscript(true);
                trackWebEvent({
                  event_name: "transcript_open",
                  monster_slug: episode.monsterSlug,
                  meta: { episode: episode.number },
                });
              }}
              className="sim-tactile-sm inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-[3px] border-plum-ink bg-sugar-cream px-3 py-2 font-display text-sm font-bold text-plum-ink shadow-[0_3px_0_#311832]"
            >
              <BookOpenText size={18} weight="bold" aria-hidden="true" />
              <span>Baca Naskah &amp; Alur Cerita</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/monster/${episode.monsterSlug}`}
                className="inline-flex items-center justify-center rounded-xl border-2 border-plum-ink/25 bg-canvas-cream px-2.5 py-2 text-xs font-extrabold text-plum-ink hover:border-plum-ink"
              >
                Profil Monster
              </Link>
              <a
                href={BRAND_META.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWebEvent({
                    event_name: "outbound_social",
                    monster_slug: episode.monsterSlug,
                    meta: { target: "youtube", episode: episode.number },
                  })
                }
                className="inline-flex items-center justify-center gap-1 rounded-xl border-2 border-plum-ink bg-plum-ink px-2.5 py-2 text-xs font-extrabold text-canvas-cream hover:bg-monster-plum"
              >
                <YoutubeLogo size={15} weight="fill" aria-hidden="true" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Accessible Transcript Modal */}
      {showTranscript && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`transcript-title-${episode.id}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-plum-ink/75 p-4 backdrop-blur-xs"
          onClick={() => setShowTranscript(false)}
        >
          <div
            className="sim-card relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto bg-canvas-cream p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b-2 border-plum-ink/15 pb-3">
              <div>
                <span className="font-display text-xs font-bold uppercase text-monster-plum">
                  {episode.number} · Transkrip Bahasa Indonesia ({episode.duration})
                </span>
                <h4
                  id={`transcript-title-${episode.id}`}
                  className="mt-0.5 font-display text-xl font-bold text-plum-ink"
                >
                  {episode.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTranscript(false);
                }}
                aria-label="Tutup jendela naskah"
                className="relative z-20 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-plum-ink bg-sugar-cream text-plum-ink hover:bg-candy-blush"
              >
                <X size={20} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <ol className="mt-4 space-y-3">
              {episode.transcript.map((beat, idx) => (
                <li
                  key={idx}
                  className="rounded-2xl border-2 border-plum-ink/20 bg-sugar-cream/55 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-monster-plum">
                    <span>{beat.phase}</span>
                    <span className="rounded-md bg-canvas-cream px-2 py-0.5 tabular-nums text-plum-ink">
                      {beat.time}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-extrabold text-plum-ink">{beat.speaker}</p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-plum-ink/90">
                    {beat.line}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-plum-ink/15 pt-4">
              <a
                href={BRAND_META.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sim-tactile-sm inline-flex items-center gap-2 rounded-xl border-[3px] border-plum-ink bg-wrapper-coral-dark px-4 py-2 font-display text-sm font-bold text-canvas-cream shadow-[0_3px_0_#311832]"
              >
                <YoutubeLogo size={18} weight="fill" aria-hidden="true" />
                <span>Tonton di {BRAND_META.handle}</span>
              </a>
              <button
                type="button"
                onClick={() => setShowTranscript(false)}
                className="cursor-pointer rounded-xl border-2 border-plum-ink px-4 py-2 font-display text-sm font-bold text-plum-ink hover:bg-sugar-cream"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
