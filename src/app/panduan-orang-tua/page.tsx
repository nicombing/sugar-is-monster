import type { Metadata } from "next";
import {
  ShieldCheck,
  ChatCenteredText,
  Question,
  CheckCircle,
  Baby,
  ArrowRight,
  MagnifyingGlass,
} from "@phosphor-icons/react/dist/ssr";
import {
  AGE_GUIDELINES,
  BRAND_META,
  CONVERSATION_SCRIPTS,
  NUTRI_LEVEL_GRADES,
  THREE_SECOND_LABEL_STEPS,
  UNDER_TWO_GUIDELINE,
  WHOLE_FRUIT_MYTHS,
} from "@/data/guidelines";
import { NutriLevelCalculator } from "@/components/guide/NutriLevelCalculator";
import { NutritionDisclaimer } from "@/components/ui/NutritionDisclaimer";
import { TactileLink } from "@/components/ui/TactileButton";

export const metadata: Metadata = {
  title: "Panduan Orang Tua, Acuan Gizi & Nutri-Level BPOM",
  description:
    "Panduan praktis batas gula tambahan harian Kemenkes RI (Permenkes 30/2013) & WHO, kalkulator interaktif Nutri-Level A–D (BPOM 2026), trik hitung sendok teh gula, dan skrip ngobrol santai bersama anak.",
};

export default function ParentGuidePage() {
  return (
    <div className="bg-[#FAF8F6] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Header */}
        <header className="max-w-[65ch] space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-emerald-900">
            <ShieldCheck size={15} weight="bold" aria-hidden="true" className="text-emerald-700" />
            <span>Panduan Orang Tua · Tanpa Rasa Bersalah</span>
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-plum-ink sm:text-5xl">
            Batas Gula Harian Kemenkes RI &amp; WHO dalam Sendok Teh
          </h1>
          <p className="text-base font-medium leading-relaxed text-[#5B4C5D] sm:text-lg">
            Semua cerita monster di {BRAND_META.name} berakar pada angka gizi yang jujur, sederhana, dan
            mudah dipraktikkan saat jajan bersama anak — tanpa menghakimi Ayah &amp; Bunda.
          </p>
        </header>

        {/* Official 5-Tier Reference Table (Brand Guidelines §7) */}
        <section aria-labelledby="tabel-batas-gula" className="mt-10">
          <div className="sim-card overflow-hidden bg-white">
            <div className="border-b border-[#E6DFE5] bg-[#FAF8F6] px-5 py-4 sm:px-6">
              <h2 id="tabel-batas-gula" className="font-display text-2xl font-bold text-plum-ink">
                Acuan Batas Gula Tambahan Harian
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#5B4C5D] sm:text-sm">
                {BRAND_META.conversionNote}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6DFE5] bg-plum-ink text-canvas-cream">
                    <th scope="col" className="px-5 py-3.5 font-display text-sm font-bold">
                      Kelompok Usia
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-display text-sm font-bold">
                      Batas Gram / Hari
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-display text-sm font-bold">
                      Setara Sendok
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-display text-sm font-bold">
                      Sumber Acuan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE5EB]">
                  <tr className="bg-rose-50/50">
                    <th scope="row" className="px-5 py-4 font-bold text-plum-ink">
                      <span className="inline-flex items-center gap-2">
                        <Baby size={18} weight="bold" aria-hidden="true" className="text-wrapper-coral-dark" />
                        <span>{UNDER_TWO_GUIDELINE.label}</span>
                      </span>
                    </th>
                    <td className="px-5 py-4 font-extrabold text-wrapper-coral-dark tabular-nums">
                      {UNDER_TWO_GUIDELINE.gramsLabel}
                    </td>
                    <td className="px-5 py-4 font-bold text-plum-ink">
                      {UNDER_TWO_GUIDELINE.teaspoonsLabel}
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-[#5B4C5D]">
                      {UNDER_TWO_GUIDELINE.source}
                    </td>
                  </tr>

                  {AGE_GUIDELINES.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAF8F6]">
                      <th scope="row" className="px-5 py-4 font-bold text-plum-ink">
                        {row.label}
                      </th>
                      <td className="px-5 py-4 font-extrabold tabular-nums text-plum-ink">
                        {row.gramsLabel}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-block rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-display text-sm font-bold tabular-nums text-emerald-950">
                          {row.teaspoonsLabel}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs font-semibold text-[#5B4C5D]">
                        {row.source}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* BPOM Nutri-Level A-D (2026) Interactive Lookup + Reference */}
        <section id="panduan-nutri-level" aria-labelledby="panduan-nutri-level-heading" className="mt-14">
          <div className="max-w-[65ch]">
            <h2
              id="panduan-nutri-level-heading"
              className="flex items-center gap-2.5 font-display text-3xl font-bold text-plum-ink"
            >
              <MagnifyingGlass
                size={28}
                weight="duotone"
                aria-hidden="true"
                className="text-monster-plum"
              />
              <span>Cek Nutri-Level A–D (BPOM 2026) &amp; Trik 3 Detik</span>
            </h2>
            <p className="mt-2 text-base font-medium leading-relaxed text-[#5B4C5D]">
              Mengacu pada <strong className="text-plum-ink">Peraturan BPOM No. 10 Tahun 2026</strong>, minuman olahan kemasan
              dikategorikan berdasarkan kadar gula per 100 ml siap konsumsi (tidak termasuk laktosa
              alami susu). Cek langsung label kemasan favoritmu di bawah ini:
            </p>
          </div>

          {/* Interactive BPOM Nutri-Level Calculator */}
          <NutriLevelCalculator />

          {/* 4 Static Reference Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NUTRI_LEVEL_GRADES.map((item) => (
              <article
                key={item.grade}
                className="sim-card-md flex flex-col justify-between bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-plum-ink/20 font-display text-xl font-bold ${item.badgeClass}`}
                    >
                      {item.grade}
                    </span>
                    <span className="rounded-lg border border-[#E6DFE5] bg-[#FAF8F6] px-2.5 py-1 font-display text-xs font-bold tabular-nums text-plum-ink">
                      {item.sugarPer100ml}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-plum-ink">
                    Level {item.grade} · {item.label.split(" · ")[1]}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#5B4C5D]">
                    {item.monsterZone}
                  </p>
                </div>
                <p className="mt-3 border-t border-[#ECE5EB] pt-2.5 text-[11px] font-semibold text-monster-plum">
                  {item.sweetenerRule}
                </p>
              </article>
            ))}
          </div>

          {/* 3-Second Label Detective Steps */}
          <div className="sim-card mt-6 bg-white p-5 sm:p-6">
            <h3 className="font-display text-xl font-bold text-plum-ink">
              Trik Detektif 3 Detik Saat Baca Label Kemasan
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {THREE_SECOND_LABEL_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#E6DFE5] bg-[#FAF8F6] p-4"
                >
                  <span className="inline-block rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-display text-xs font-bold text-emerald-900">
                    Langkah {item.step}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold text-plum-ink">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-[#5B4C5D]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* On-Brand Parent Conversation Scripts (§6) */}
        <section aria-labelledby="skrip-ngobrol" className="mt-14">
          <div className="max-w-[65ch]">
            <h2
              id="skrip-ngobrol"
              className="flex items-center gap-2.5 font-display text-3xl font-bold text-plum-ink"
            >
              <ChatCenteredText size={28} weight="duotone" aria-hidden="true" className="text-monster-plum" />
              <span>Skrip Ngobrol Santai Sama Anak (6–13 Thn)</span>
            </h2>
            <p className="mt-2 text-base font-medium leading-relaxed text-[#5B4C5D]">
              Ajak anak jadi detektif pemburu gula — bukan objek larangan. Berikut contoh kalimat praktis
              yang bisa langsung dipakai saat jajan:
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {CONVERSATION_SCRIPTS.map((item, idx) => (
              <article key={idx} className="sim-card flex flex-col justify-between bg-white p-5">
                <div>
                  <span className="inline-block rounded-full border border-[#E6DFE5] bg-[#FAF8F6] px-3 py-0.5 font-display text-xs font-bold text-monster-plum">
                    Situasi #{idx + 1}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-plum-ink">
                    {item.situation}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#5B4C5D]">{item.tip}</p>
                </div>
                <blockquote className="mt-4 rounded-xl border border-[#E6DFE5] bg-[#FAF8F6] p-3.5 text-sm font-semibold italic leading-relaxed text-plum-ink">
                  {item.script}
                </blockquote>
              </article>
            ))}
          </div>
        </section>

        {/* Whole Fruit vs Added Sugar FAQ */}
        <section aria-labelledby="tanya-jawab" className="mt-14">
          <div className="max-w-[65ch]">
            <h2
              id="tanya-jawab"
              className="flex items-center gap-2.5 font-display text-3xl font-bold text-plum-ink"
            >
              <Question size={28} weight="duotone" aria-hidden="true" className="text-wrapper-coral-dark" />
              <span>Pertanyaan yang Sering Ditanyakan Orang Tua</span>
            </h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {WHOLE_FRUIT_MYTHS.map((faq, idx) => (
              <article key={idx} className="sim-card-md bg-white p-5">
                <h3 className="font-display text-lg font-bold text-plum-ink">{faq.question}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#5B4C5D]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Ahli Gizi Credibility Commitment */}
        <section className="sim-card mt-12 border-emerald-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[60ch] space-y-2">
              <p className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-emerald-800">
                <CheckCircle size={16} weight="bold" aria-hidden="true" />
                <span>Komitmen Kredibilitas &amp; Keamanan Merek</span>
              </p>
              <h2 className="font-display text-2xl font-bold text-plum-ink">
                Murni Edukasi Keluarga &amp; Tanpa Menargetkan Pihak Mana Pun
              </h2>
              <p className="text-sm font-medium leading-relaxed text-[#5B4C5D]">
                Semua contoh minuman menggunakan arketipe fiktif generik tanpa merujuk pada merek,
                perusahaan, atau institusi tertentu. Sebelum episode utama dipublikasikan, angka
                estimasi dan cara penyampaian dikaji bersama{" "}
                <strong className="text-plum-ink">Ahli Gizi terdaftar di Indonesia</strong>.
              </p>
            </div>
            <TactileLink href="/#cek-gula" variant="coral" size="md" className="shrink-0">
              <span>Coba Kalkulator Cek Gula</span>
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </TactileLink>
          </div>
        </section>

        <div className="mt-8">
          <NutritionDisclaimer />
        </div>
      </div>
    </div>
  );
}
