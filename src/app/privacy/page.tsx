import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { BRAND_META } from "@/data/guidelines";

export const metadata: Metadata = {
  title: "Kebijakan Privasi (Privacy Policy)",
  description:
    "Kebijakan privasi resmi Sugar Is Monster (sugarismonster.my.id) mengenai analitik bebas cookie, pengelolaan akun media sosial resmi, dan permintaan penghapusan data.",
};

const LAST_UPDATED = "31 Desember 2026";
const CONTACT_EMAIL = "sugarismonster@gmail.com";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-canvas-cream py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <header className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-plum-ink bg-mint-glow px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-plum-ink">
            <ShieldCheck size={16} weight="bold" aria-hidden="true" />
            <span>Privasi &amp; Keamanan · Privacy Policy</span>
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight text-plum-ink sm:text-5xl">
            Kebijakan Privasi — {BRAND_META.name}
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
                Ringkasan Kebijakan Privasi (Bahasa Indonesia)
              </h2>
            </div>
            <div className="space-y-4 p-5 text-sm leading-relaxed text-plum-ink/90 sm:p-6">
              <p>
                <strong>{BRAND_META.name}</strong> (<code>sugarismonster.my.id</code>) adalah
                gerakan edukasi animasi dari Indonesia yang membantu orang tua dan anak memahami
                gula tambahan tersembunyi pada minuman sehari-hari. Kami menghormati privasi
                keluarga dan tidak menjual data pribadi kepada pihak mana pun.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                1. Data Pengunjung Situs Web
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Situs publik kami <strong>tidak mewajibkan pendaftaran akun</strong> dan tidak
                  mengumpulkan data identitas pribadi anak-anak (nama, alamat, nomor telepon, atau
                  lokasi presisi).
                </li>
                <li>
                  Kami menggunakan analitik web ramah privasi tanpa cookie pelacakan lintas situs
                  (Umami Analytics) dan pencatatan interaksi anonim (seperti halaman yang dikunjungi,
                  penggunaan kalkulator sendok teh gula, dan klik tombol bagikan ke WhatsApp) semata
                  untuk meningkatkan kualitas materi edukasi.
                </li>
              </ul>

              <h3 className="font-display text-base font-bold text-plum-ink">
                2. Integrasi API Media Sosial Resmi (YouTube, Instagram, TikTok)
              </h3>
              <p>
                Kami menggunakan alat penjadwalan dan analitik internal (termasuk Google/YouTube API,
                Meta/Instagram Graph API, dan TikTok API) <strong>khusus oleh tim pengelola resmi{" "}
                {BRAND_META.name}</strong> untuk mempublikasikan video/konten edukasi dan membaca
                metrik performa kanal resmi <code>{BRAND_META.handle}</code>. Kami tidak mengumpulkan
                atau menyimpan kredensial media sosial milik pengunjung publik.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                3. Penghapusan Data &amp; Kontak
              </h3>
              <p>
                Jika Anda memiliki pertanyaan tentang privasi atau ingin mengajukan permintaan
                penghapusan data terkait interaksi atau integrasi layanan kami, hubungi kami melalui
                email di{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-bold text-monster-plum underline hover:text-plum-ink"
                >
                  {CONTACT_EMAIL}
                </a>
                . Permintaan penghapusan data akan diproses maksimal dalam 7 hari kerja.
              </p>
            </div>
          </section>

          {/* English Summary for Platform Reviewers (Meta / TikTok / Google) */}
          <section id="english" className="sim-card overflow-hidden bg-white">
            <div className="border-b-[3px] border-plum-ink bg-mint-glow/40 px-5 py-4 sm:px-6">
              <h2 className="font-display text-xl font-bold text-plum-ink">
                Privacy Policy &amp; Data Deletion (English Summary)
              </h2>
            </div>
            <div className="space-y-4 p-5 text-sm leading-relaxed text-plum-ink/90 sm:p-6">
              <p>
                <strong>{BRAND_META.name}</strong> (<code>https://sugarismonster.my.id</code>) is an
                educational nutrition-awareness web and animation project based in Indonesia.
              </p>

              <h3 className="font-display text-base font-bold text-plum-ink">
                1. Information We Collect
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Public Website Visitors:</strong> No account sign-up is required. We do
                  not knowingly collect personal information from children or parents. We collect
                  only aggregated, cookie-free usage analytics (page views, interactive sugar
                  calculator usage, and outbound share clicks) via Umami Analytics to improve our
                  educational tools.
                </li>
                <li>
                  <strong>Official Social Media Integrations (Google/YouTube, Meta/Instagram, TikTok):</strong>{" "}
                  OAuth access tokens and channel analytics accessed through third-party platform
                  APIs are used strictly by authorized {BRAND_META.name} administrators to publish
                  scheduled content and review channel performance for our own official{" "}
                  <code>{BRAND_META.handle}</code> accounts. We never sell, rent, or transfer API
                  data to third parties.
                </li>
              </ul>

              <h3 className="font-display text-base font-bold text-plum-ink">
                2. Data Retention &amp; Security
              </h3>
              <p>
                Authorized integration tokens are stored securely with encryption and used solely for
                their granted publishing and analytics scopes. Tokens are revoked and deleted
                immediately when an integration is disconnected.
              </p>

              <h3 id="data-deletion" className="font-display text-base font-bold text-plum-ink">
                3. User Data Deletion Instructions
              </h3>
              <p>
                You may revoke API access at any time directly from your Google, Meta/Instagram, or
                TikTok security settings, or request complete deletion of any data associated with
                our applications by emailing{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Data%20Deletion%20Request%20-%20Sugar%20Is%20Monster`}
                  className="font-bold text-monster-plum underline hover:text-plum-ink"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                with the subject line <em>&ldquo;Data Deletion Request&rdquo;</em>. All verified
                deletion requests are completed within 7 business days.
              </p>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-semibold text-monster-plum">
            <Link href="/terms" className="underline hover:text-plum-ink">
              Baca Ketentuan Layanan (Terms of Service) →
            </Link>
            <Link href="/" className="underline hover:text-plum-ink">
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
