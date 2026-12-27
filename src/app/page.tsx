import Link from "next/link";
import {
  YoutubeLogo,
  MagnifyingGlass,
  ShieldCheck,
  Heart,
  ChatCenteredText,
  Sparkle,
  ArrowRight,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { BRAND_META } from "@/data/guidelines";
import { SHORT_EPISODES } from "@/data/episodes";
import { UnmaskStage } from "@/components/hero/UnmaskStage";
import { SugarVisualizer } from "@/components/calculator/SugarVisualizer";
import { MonsterGrid } from "@/components/monsters/MonsterGrid";
import { ShortsCard } from "@/components/episodes/ShortsCard";
import { NextVillainBanner } from "@/components/episodes/NextVillainBanner";
import { TactileLink } from "@/components/ui/TactileButton";

export default function HomePage() {
  return (
    <>
      {/* ACT 1 -> ACT 2 HERO: Storytelling Split + Interactive Unmask Stage */}
      <section className="sim-dots-cream relative overflow-hidden bg-canvas-cream py-10 sm:py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Story Hook */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border-[3px] border-plum-ink bg-sugar-cream px-4 py-1.5 shadow-[0_3px_0_#311832]">
              <Sparkle size={16} weight="fill" aria-hidden="true" className="text-wrapper-coral-dark" />
              <span className="font-display text-xs font-bold uppercase tracking-wide text-plum-ink sm:text-sm">
                {BRAND_META.handle} · Gerakan Edukasi Gula Indonesia
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-plum-ink sm:text-5xl lg:text-6xl">
              Manis di Luar,{" "}
              <span className="inline-block rounded-2xl border-[3px] border-plum-ink bg-candy-blush px-3 py-0.5 text-plum-ink shadow-[0_4px_0_#311832]">
                Monster
              </span>{" "}
              di Dalam.
            </h1>

            <p className="max-w-xl text-base font-medium leading-relaxed text-plum-ink/85 sm:text-lg">
              Bongkar <strong className="font-extrabold text-plum-ink">gula tambahan tersembunyi</strong> di
              balik es teh jumbo, boba, sampai kopi susu — lewat cerita animasi monster seru yang bikin{" "}
              <strong className="font-extrabold text-plum-ink">orang tua tenang</strong> dan{" "}
              <strong className="font-extrabold text-plum-ink">anak langsung ingat</strong>.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <TactileLink href="/#cek-gula" variant="coral" size="lg">
                <MagnifyingGlass size={20} weight="bold" aria-hidden="true" />
                <span>Cek Gula Minumanmu</span>
              </TactileLink>
              <TactileLink href={BRAND_META.youtubeUrl} variant="plum" size="lg" external>
                <YoutubeLogo size={22} weight="fill" aria-hidden="true" />
                <span>Tonton Shorts YouTube</span>
              </TactileLink>
            </div>

            {/* Credibility Strip */}
            <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border-2 border-plum-ink/20 bg-sugar-cream/70 px-3.5 py-2.5">
                <p className="font-display text-sm font-bold text-plum-ink">Acuan Resmi</p>
                <p className="text-xs font-semibold text-plum-ink/80">Kemenkes RI &amp; WHO</p>
              </div>
              <div className="rounded-2xl border-2 border-plum-ink/20 bg-mint-glow/30 px-3.5 py-2.5">
                <p className="font-display text-sm font-bold text-plum-ink">Tanpa Rasa Bersalah</p>
                <p className="text-xs font-semibold text-plum-ink/80">Fokus tukar pintar</p>
              </div>
              <div className="rounded-2xl border-2 border-plum-ink/20 bg-candy-blush/35 px-3.5 py-2.5">
                <p className="font-display text-sm font-bold text-plum-ink">Ramah Anak 6–13</p>
                <p className="text-xs font-semibold text-plum-ink/80">100% dunia monster lucu</p>
              </div>
            </div>
          </div>

          {/* Right Interactive 2-Faced Unmask Stage */}
          <div className="lg:col-span-6">
            <UnmaskStage />
          </div>
        </div>
      </section>

      {/* CHAPTER 2: Interactive Cek Gula / Teaspoon Visualizer */}
      <SugarVisualizer />

      {/* CHAPTER 3: Monster Dex (4 Launch Villains Bento Grid) */}
      <section id="daftar-monster" aria-labelledby="monster-dex-heading" className="bg-canvas-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-plum-ink bg-candy-blush/60 px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-plum-ink">
                Arsip Monster Minuman · Gelombang 1
              </span>
              <h2
                id="monster-dex-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-plum-ink sm:text-4xl"
              >
                Kenali 4 Monster Jajanan Favorit
              </h2>
              <p className="mt-2 text-base font-medium text-plum-ink/85">
                Klik tombol <strong className="font-extrabold">Bongkar Wajah Asli!</strong> di tiap kartu
                untuk membuka kostum manisnya dan melihat trik penyamaran mereka.
              </p>
            </div>

            <Link
              href="/panduan-orang-tua"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-monster-plum underline decoration-2 underline-offset-4 hover:text-plum-ink"
            >
              <span>Lihat batas harian Kemenkes &amp; WHO</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <MonsterGrid />
        </div>
      </section>

      {/* CHAPTER 4: Flagship YouTube Shorts Hub */}
      <section
        aria-labelledby="shorts-hub-heading"
        className="border-t-[3px] border-plum-ink bg-sugar-cream/55 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-plum-ink bg-canvas-cream px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-plum-ink">
                <YoutubeLogo size={15} weight="fill" aria-hidden="true" className="text-wrapper-coral-dark" />
                <span>YouTube Shorts · Nonton Bareng Anak</span>
              </span>
              <h2
                id="shorts-hub-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-plum-ink sm:text-4xl"
              >
                Episode Animasi Pendek (≤ 60 Detik)
              </h2>
              <p className="mt-2 text-base font-medium text-plum-ink/85">
                Dirancang khusus untuk co-watching Ayah/Bunda &amp; anak. Klik tombol putar untuk pratinjau
                adegan bongkar atau baca naskah lengkapnya.
              </p>
            </div>

            <TactileLink href="/episode" variant="cream" size="sm">
              <span>Lihat Semua Episode</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </TactileLink>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SHORT_EPISODES.map((episode) => (
              <ShortsCard key={episode.id} episode={episode} />
            ))}
          </div>

          <div className="mt-10">
            <NextVillainBanner />
          </div>
        </div>
      </section>

      {/* CHAPTER 5 (ACT 3): Zero-Guilt Parent Trust & Empowerment Strip */}
      <section aria-labelledby="parent-trust-heading" className="bg-canvas-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-plum-ink bg-mint-glow px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-plum-ink">
              <CheckCircle size={15} weight="bold" aria-hidden="true" />
              <span>Untuk Ayah &amp; Bunda</span>
            </span>
            <h2
              id="parent-trust-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-plum-ink sm:text-4xl"
            >
              Buka Mata Tanpa Menghakimi
            </h2>
            <p className="mt-2.5 text-base font-medium text-plum-ink/85">
              Tenang, Ayah/Bunda — monster gula memang jago menyamar. Misi kami bukan melarang semua yang
              manis, tapi menemani keluarga memilih lebih sadar.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="sim-card bg-sugar-cream/55 p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-plum-ink bg-mint-glow text-plum-ink">
                <ShieldCheck size={26} weight="bold" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-plum-ink">
                Berbasis Kemenkes RI &amp; WHO
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-plum-ink/85">
                Mengacu pada Permenkes No. 30/2013 (G4-G1-L5) dan batas gula tambahan anak WHO, diterjemahkan
                ke satuan <strong>sendok teh (sdt)</strong> yang gampang dibayangkan, dengan kebiasaan
                tinjauan Ahli Gizi.
              </p>
            </article>

            <article className="sim-card bg-candy-blush/30 p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-plum-ink bg-caramel-drip text-plum-ink">
                <Heart size={26} weight="bold" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-plum-ink">
                Buah Utuh Bukan Monster!
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-plum-ink/85">
                Beda sama buah utuh — yang kita bongkar adalah <strong>gula tambahan tersembunyi</strong>{" "}
                (sirup, gula pasir, kental manis) pada minuman jajanan. Buah segar kaya serat justru jadi
                teman baik anak.
              </p>
            </article>

            <article className="sim-card bg-mint-glow/25 p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-plum-ink bg-sugar-cream text-plum-ink">
                <ChatCenteredText size={26} weight="bold" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-plum-ink">
                Skrip Ngobrol Santai Sama Anak
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-plum-ink/85">
                Jadikan nama monster (<em>&ldquo;Eh, itu Si Jumbo!&rdquo;</em>) sebagai kode seru saat jajan,
                agar anak merasa berdaya memilih <strong>tawar</strong> atau <strong>less sugar</strong>{" "}
                tanpa merasa diceramahi.
              </p>
            </article>
          </div>

          <div className="mt-8 text-center">
            <TactileLink href="/panduan-orang-tua" variant="mint" size="md">
              <span>Buka Panduan Lengkap Orang Tua</span>
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </TactileLink>
          </div>
        </div>
      </section>
    </>
  );
}
