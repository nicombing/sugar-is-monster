import type { Metadata } from "next";
import { YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { SHORT_EPISODES } from "@/data/episodes";
import { BRAND_META } from "@/data/guidelines";
import { ShortsCard } from "@/components/episodes/ShortsCard";
import { NextVillainBanner } from "@/components/episodes/NextVillainBanner";
import { NutritionDisclaimer } from "@/components/ui/NutritionDisclaimer";

export const metadata: Metadata = {
  title: "Episode YouTube Shorts",
  description:
    "Kumpulan episode animasi pendek Sugar Is Monster (≤ 60 detik) dalam Bahasa Indonesia untuk ditonton bareng orang tua & anak, lengkap dengan transkrip.",
};

export default function EpisodesPage() {
  return (
    <div className="bg-canvas-cream py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <header className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-plum-ink bg-sugar-cream px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-plum-ink">
            <YoutubeLogo size={16} weight="fill" aria-hidden="true" className="text-wrapper-coral-dark" />
            <span>{BRAND_META.handle} · Arsip Animasi Shorts</span>
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-plum-ink sm:text-5xl">
            Nonton Bareng Episode Monster Gula
          </h1>
          <p className="text-base font-medium leading-relaxed text-plum-ink/85 sm:text-lg">
            Setiap episode berdurasi di bawah 60 detik — mengikuti alur 3 babak{" "}
            <strong>Umpan Manis → Bongkar Wajah Asli → Tukar Pintar</strong>, lengkap dengan transkrip
            Bahasa Indonesia yang ramah dibaca orang tua.
          </p>
        </header>

        {/* Episode Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SHORT_EPISODES.map((episode) => (
            <ShortsCard key={episode.id} episode={episode} />
          ))}
        </div>

        {/* Next Monster Vote Banner */}
        <div className="mt-12">
          <NextVillainBanner />
        </div>

        <div className="mt-8">
          <NutritionDisclaimer />
        </div>
      </div>
    </div>
  );
}
