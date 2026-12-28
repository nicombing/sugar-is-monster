import { YoutubeLogo, ChatCircleDots, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { BRAND_META } from "@/data/guidelines";

export function NextVillainBanner() {
  return (
    <div className="sim-dark-surface sim-card-dark relative overflow-hidden bg-plum-ink p-6 text-canvas-cream sm:p-8 lg:p-10">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-canvas-cream/20 bg-white/10 px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-sugar-cream">
            <Sparkle size={14} weight="bold" aria-hidden="true" />
            <span>Tebak &amp; Usulkan Episode Berikutnya</span>
          </span>
          <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
            Minuman manis apa di dekat rumah atau sekolah yang paling bikin penasaran?
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-canvas-cream/85 sm:text-base">
            Tulis di kolom komentar YouTube Shorts {BRAND_META.handle}! Minuman yang paling banyak disebut
            Ayah, Bunda, dan adik-adik bakal kita <strong className="text-white">bongkar wajah aslinya</strong>{" "}
            di episode berikutnya.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
          <a
            href={BRAND_META.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sim-tactile-sm inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 font-display text-sm font-bold text-plum-ink hover:bg-sugar-cream lg:w-auto"
          >
            <YoutubeLogo size={20} weight="fill" aria-hidden="true" className="text-wrapper-coral-dark" />
            <span>Subscribe &amp; Komen di YouTube</span>
          </a>
          <p className="inline-flex items-center gap-1.5 text-xs text-canvas-cream/75">
            <ChatCircleDots size={15} weight="bold" aria-hidden="true" />
            <span>Gratis &amp; aman ditonton bareng anak 6–13 tahun</span>
          </p>
        </div>
      </div>
    </div>
  );
}
