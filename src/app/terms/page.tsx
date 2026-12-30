import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "@phosphor-icons/react/dist/ssr";
import { BRAND_META } from "@/data/guidelines";

export const metadata: Metadata = {
  title: "Ketentuan Layanan (Terms of Service)",
  description:
    "Ketentuan penggunaan situs edukasi Sugar Is Monster (sugarismonster.my.id), batasan informasi gizi edukatif, dan kebijakan hak kekayaan intelektual.",
};

const LAST_UPDATED = "31 Desember 2026";
const CONTACT_EMAIL = "sugarismonster@gmail.com";

export default function TermsOfServicePage() {
  return (
    <div className="bg-canvas-cream py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <header className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-plum-ink bg-sugar-cream px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-plum-ink">
            <FileText size={16} weight="bold" aria-hidden="true" />
            <span>Ketentuan Layanan · Terms of Service</span>
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight text-plum-ink sm:text-5xl">
            Ketentuan Layanan — {BRAND_META.name}
          </h1>
          <p className="text-sm font-semibold text-monster-plum">
            Terakhir diperbarui / Last updated: {LAST_UPDATED} · Domain: sugarismonster.my.id
          </p>
        </header>

        <div className="mt-8 space-y-6">
          {/* Bahasa Indonesia */}
          <section className="sim-card overflow-hidden bg-white">
            <div className="border-b-[3px] border-plum-ink bg-sugar-cream px-5 py-4 sm:px-6">
              <h2 className="font-display text-xl font-bold text-plum-ink">
                Ketentuan Penggunaan (Bahasa Indonesia)
              </h2>
            </div>
            <div className="space-y-4 p-5 text-sm leading-relaxed text-plum-ink/90 sm:p-6">
              <p>
                Dengan mengakses situs <code>sugarismonster.my.id</code> dan kanal media sosial
                resmi <strong>{BRAND_META.name}</strong> (<code>{BRAND_META.handle}</code>), Anda
                menyetujui ketentuan berikut:
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                1. Tujuan Edukasi &amp; Bukan Saran Medis
              </h3>
              <p>
                {BRAND_META.standardDisclaimer} Seluruh karakter monster minuman pada situs dan
                video kami bersifat <strong>fiksi generik</strong> dan tidak merujuk pada merek
                dagang, gerai, atau produk komersial tertentu.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                2. Penggunaan Konten &amp; Hak Cipta
              </h3>
              <p>
                Seluruh ilustrasi monster, logo <strong>{BRAND_META.name}</strong>, naskah, dan
                materi visual merupakan hak milik proyek {BRAND_META.name}. Orang tua, guru, dan
                komunitas diperbolehkan membagikan tautan atau materi kami untuk keperluan edukasi
                non-komersial dengan tetap mencantumkan kredit <code>{BRAND_META.handle}</code>.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                3. Layanan Pihak Ketiga
              </h3>
              <p>
                Situs kami menyediakan tautan ke platform pihak ketiga (YouTube, Instagram, TikTok,
                dan WhatsApp). Penggunaan Anda atas layanan pihak ketiga tersebut tunduk pada
                ketentuan dan kebijakan privasi masing-masing platform.
              </p>
            </div>
          </section>

          {/* English Summary for Platform Reviewers (Meta / TikTok / Google) */}
          <section id="english" className="sim-card overflow-hidden bg-white">
            <div className="border-b-[3px] border-plum-ink bg-mint-glow/40 px-5 py-4 sm:px-6">
              <h2 className="font-display text-xl font-bold text-plum-ink">
                Terms of Service (English Summary)
              </h2>
            </div>
            <div className="space-y-4 p-5 text-sm leading-relaxed text-plum-ink/90 sm:p-6">
              <p>
                By accessing <code>https://sugarismonster.my.id</code> or interacting with official{" "}
                <strong>{BRAND_META.name}</strong> (<code>{BRAND_META.handle}</code>) channels and
                connected publishing applications, you agree to these Terms of Service.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                1. Educational Purpose Only
              </h3>
              <p>
                All sugar figures, charts, and animated monster stories are general educational
                estimates informed by Indonesian Ministry of Health (Kemenkes RI) and WHO guidelines.
                Actual sugar content varies by vendor. Nothing on this site constitutes medical,
                clinical, or individualized dietary advice. All featured drink characters are
                generic fictional archetypes and do not reference real-world brands.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                2. Authorized Publishing Tools &amp; Platform Compliance
              </h3>
              <p>
                Connected social media automation tools (YouTube, Instagram, TikTok integrations)
                are operated exclusively by authorized {BRAND_META.name} administrators to manage
                and publish official brand content in full compliance with each platform&apos;s
                developer policies and community guidelines.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                3. Intellectual Property &amp; Contact
              </h3>
              <p>
                All original brand artwork, monster characters, copy, and educational materials are
                owned by {BRAND_META.name}. Non-commercial educational sharing with attribution is
                welcome. Questions regarding these terms may be sent to{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-bold text-monster-plum underline hover:text-plum-ink"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-semibold text-monster-plum">
            <Link href="/privacy" className="underline hover:text-plum-ink">
              ← Baca Kebijakan Privasi (Privacy Policy)
            </Link>
            <Link href="/" className="underline hover:text-plum-ink">
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
