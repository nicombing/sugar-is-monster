import { YoutubeLogo, ChatCircleDots, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { BRAND_META } from "@/data/guidelines";

export function NextVillainBanner() {
  return (
    <div className="sim-dark-surface sim-card-dark sim-dots-dark relative overflow-hidden bg-plum-ink p-6 text-canvas-cream sm:p-8 lg:p-10">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-mint-glow bg-monster-plum px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-mint-glow">
            <Sparkle size={14} weight="bold" aria-hidden="true" />
            <span>Tebak &amp; Usulkan Episode Berikutnya</span>
          </span>
          <h3 className="font-display text-2xl font-bold leading-tight text-canvas-cream sm:text-3xl">
            Minuman manis apa di dekat rumah atau sekolah yang paling bikin penasaran?
          </h3>
          <p className="max-w-2xl text-sm font-medium leading-relaxed text-sugar-cream/90 sm:text-base">
            Tulis di kolom komentar YouTube Shorts {BRAND_META.handle}! Minuman yang paling banyak disebut
            Ayah, Bunda, dan adik-adik bakal kita <strong className="text-mint-glow">bongkar wajah aslinya</strong>{" "}
            di episode berikutnya.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
          <a
            href={BRAND_META.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sim-tactile inline-flex w-full items-center justify-center gap-2 rounded-2xl border-[3px] border-canvas-cream bg-mint-glow px-5 py-3.5 font-display text-base font-bold text-plum-ink shadow-[0_5px_0_#1a0a1b] lg:w-auto"
          >
            <YoutubeLogo size={22} weight="fill" aria-hidden="true" />
            <span>Subscribe &amp; Komen di YouTube</span>
          </a>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-canvas-cream/80">
            <ChatCircleDots size={16} weight="bold" aria-hidden="true" className="text-caramel-drip" />
            <span>Gratis &amp; aman ditonton bareng anak 6–13 tahun</span>
          </p>
        </div>
      </div>
    </div>
  );
}
