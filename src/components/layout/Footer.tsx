import Link from "next/link";
import Image from "next/image";
import { YoutubeLogo, InstagramLogo, TiktokLogo, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { BRAND_META } from "@/data/guidelines";

export function Footer() {
  return (
    <footer className="sim-dark-surface border-t-[4px] border-monster-plum bg-plum-ink text-canvas-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column with Dark-Surface Die-Cut Sticker Logo */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" aria-label="Beranda Sugar Is Monster" className="inline-block rounded-2xl">
              <Image
                src="/images/logo/sugar-is-monster-logo-dark.png"
                alt="Sugar Is Monster"
                width={200}
                height={200}
                className="h-auto w-[184px] rounded-2xl object-contain"
              />
            </Link>
            <p className="font-display text-xl font-bold text-sugar-cream">
              &ldquo;{BRAND_META.tagline}&rdquo;
            </p>
            <p className="max-w-md text-sm leading-relaxed text-canvas-cream/85">
              Gerakan konten animasi edukatif dari Indonesia untuk membantu Ayah, Bunda, dan anak-anak
              mengenali gula tambahan tersembunyi di balik minuman manis sehari-hari — tanpa rasa bersalah.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={BRAND_META.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-canvas-cream/30 bg-monster-plum px-3.5 py-2 text-xs font-bold text-canvas-cream transition hover:border-mint-glow hover:bg-monster-plum/80"
              >
                <YoutubeLogo size={18} weight="fill" aria-hidden="true" />
                <span>YouTube {BRAND_META.handle}</span>
              </a>
              <a
                href={BRAND_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-canvas-cream/30 bg-monster-plum/60 px-3.5 py-2 text-xs font-bold text-canvas-cream transition hover:border-mint-glow"
              >
                <InstagramLogo size={18} weight="bold" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={BRAND_META.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-canvas-cream/30 bg-monster-plum/60 px-3.5 py-2 text-xs font-bold text-canvas-cream transition hover:border-mint-glow"
              >
                <TiktokLogo size={18} weight="bold" aria-hidden="true" />
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-mint-glow">
              Jelajahi
            </h2>
            <ul className="space-y-2.5 text-sm font-semibold text-canvas-cream/90">
              <li>
                <Link href="/#cek-gula" className="hover:text-mint-glow hover:underline">
                  Cek Gula Minuman
                </Link>
              </li>
              <li>
                <Link href="/#daftar-monster" className="hover:text-mint-glow hover:underline">
                  Daftar Monster (4 Minuman)
                </Link>
              </li>
              <li>
                <Link href="/episode" className="hover:text-mint-glow hover:underline">
                  Episode YouTube Shorts
                </Link>
              </li>
              <li>
                <Link href="/panduan-orang-tua" className="hover:text-mint-glow hover:underline">
                  Panduan Orang Tua &amp; Acuan Gizi
                </Link>
              </li>
            </ul>
          </div>

          {/* Monster Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-caramel-drip">
              Arsip Monster Minuman
            </h2>
            <ul className="space-y-2.5 text-sm font-semibold text-canvas-cream/90">
              <li>
                <Link href="/monster/es-teh-jumbo" className="hover:text-sugar-cream hover:underline">
                  #01 Si Jumbo — Es Teh Manis Jumbo
                </Link>
              </li>
              <li>
                <Link href="/monster/boba-milk-tea" className="hover:text-sugar-cream hover:underline">
                  #02 Si Boba — Boba Milk Tea
                </Link>
              </li>
              <li>
                <Link href="/monster/kopi-susu-gula-aren" className="hover:text-sugar-cream hover:underline">
                  #03 Si Aren — Kopi Susu Gula Aren
                </Link>
              </li>
              <li>
                <Link href="/monster/es-krim-minuman-kekinian" className="hover:text-sugar-cream hover:underline">
                  #04 Si Krim — Es Krim &amp; Minuman Kekinian
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Standard Disclaimer */}
        <div className="mt-10 rounded-2xl border-2 border-monster-plum bg-monster-plum/35 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={22}
              weight="duotone"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-mint-glow"
            />
            <div className="space-y-1 text-xs leading-relaxed text-canvas-cream/90">
              <p className="font-bold text-sugar-cream">{BRAND_META.standardDisclaimer}</p>
              <p className="text-canvas-cream/75">{BRAND_META.conversionNote}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-monster-plum/70 pt-6 text-xs text-canvas-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND_META.name} ({BRAND_META.handle}). Semua monster adalah
            karakter fiksi edukatif tanpa merujuk merek minuman tertentu.
          </p>
          <p className="font-display font-semibold text-sugar-cream">{BRAND_META.hashtag}</p>
        </div>
      </div>
    </footer>
  );
}
