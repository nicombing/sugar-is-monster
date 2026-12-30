"use client";

import { useState } from "react";
import {
  CheckCircle,
  Warning,
  Swap,
  Sparkle,
  Baby,
} from "@phosphor-icons/react";
import {
  AGE_GUIDELINES,
  BRAND_META,
  UNDER_TWO_GUIDELINE,
  type AgeGuideline,
} from "@/data/guidelines";
import { SUGAR_MONSTERS, type SweetnessLevel } from "@/data/monsters";
import { NutritionDisclaimer } from "@/components/ui/NutritionDisclaimer";
import { WhatsAppShareButton } from "@/components/ui/WhatsAppShareButton";
import { trackUmamiEvent } from "@/lib/analytics";

const SWEETNESS_OPTIONS: { id: SweetnessLevel; label: string; sub: string }[] = [
  { id: "normal", label: "Manis Normal", sub: "Mode Monster" },
  { id: "less", label: "Less Sugar (~50%)", sub: "Lebih Terkendali" },
  { id: "swap", label: "Tawar / Tukar Pintar", sub: "Mode Mint" },
];

export function SugarVisualizer() {
  const [selectedAgeId, setSelectedAgeId] = useState<AgeGuideline["id"]>("kids-2-6");
  const [selectedMonsterSlug, setSelectedMonsterSlug] = useState(SUGAR_MONSTERS[0].slug);
  const [sweetness, setSweetness] = useState<SweetnessLevel>("normal");

  const age = AGE_GUIDELINES.find((g) => g.id === selectedAgeId) ?? AGE_GUIDELINES[0];
  const monster = SUGAR_MONSTERS.find((m) => m.slug === selectedMonsterSlug) ?? SUGAR_MONSTERS[0];
  const profile = monster.sweetness[sweetness];

  const drinkMidSdt = (profile.teaspoonsMin + profile.teaspoonsMax) / 2;
  const ratio = age.teaspoonsMax > 0 ? drinkMidSdt / age.teaspoonsMax : 0;
  const isOverLimit = profile.teaspoonsMax > age.teaspoonsMax;
  const isSafeSwap = sweetness === "swap";

  // Bar scaling (max scale = 18 sdt so both limit and 16 sdt drink compare honestly)
  const scaleMax = Math.max(18, profile.teaspoonsMax + 2, age.teaspoonsMax + 2);
  const limitPct = Math.min(100, Math.round((age.teaspoonsMax / scaleMax) * 100));
  const drinkPct = Math.min(100, Math.round((profile.teaspoonsMax / scaleMax) * 100));
  const spoonCount = Math.round(drinkMidSdt);

  const whatsappMessage = [
    `Eh, tahu nggak? 1 gelas ${monster.drinkName} (${profile.label}) estimasinya bisa berisi ±${profile.gramsMin}–${profile.gramsMax} g gula (≈ ${profile.teaspoonsMin}–${profile.teaspoonsMax} sendok teh)!`,
    `Padahal acuan harian ${age.label} cuma ${age.teaspoonsLabel} (${age.gramsLabel}).`,
    `Tukar pintarnya: ${monster.smartSwapOrder}`,
    `Cek monster minuman lainnya di Sugar Is Monster (${BRAND_META.hashtag})`,
  ].join("\n\n");

  return (
    <section
      id="cek-gula"
      aria-labelledby="cek-gula-heading"
      className="relative border-y border-[#E6DFE5] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DFE5] bg-[#FAF8F6] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-[#5B4C5D]">
            <Sparkle size={14} weight="bold" aria-hidden="true" className="text-wrapper-coral-dark" />
            <span>Alat Interaktif Orang Tua &amp; Anak</span>
          </span>
          <h2
            id="cek-gula-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-plum-ink sm:text-4xl"
          >
            Berapa Sendok Teh Gula di Minuman Ini?
          </h2>
          <p className="mt-2.5 text-base font-medium text-[#5B4C5D] sm:text-lg">
            Pilih usia, jenis minuman, lalu geser level manisnya untuk melihat seberapa cepat{" "}
            <strong className="font-bold text-plum-ink">gula tambahan</strong> memenuhi jatah harian.
          </p>
        </div>

        {/* Main Interactive Panel */}
        <div className="sim-card mt-10 overflow-hidden bg-white">
          <div className="grid lg:grid-cols-12">
            {/* LEFT CONTROLS */}
            <div className="space-y-6 border-b border-[#E6DFE5] p-5 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r">
              {/* Step 1: Age Group */}
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wide text-monster-plum">
                  1. Siapa yang minum?
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Pilih kelompok usia">
                  {AGE_GUIDELINES.map((item) => {
                    const active = item.id === age.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedAgeId(item.id)}
                        className={`cursor-pointer rounded-xl border-2 p-3 text-left transition ${
                          active
                            ? "border-plum-ink bg-plum-ink text-white"
                            : "border-[#E6DFE5] bg-[#FAF8F6] text-plum-ink hover:border-[#B8A8B9]"
                        }`}
                      >
                        <span className="block font-display text-sm font-bold">{item.shortLabel}</span>
                        <span
                          className={`mt-0.5 block text-xs font-bold tabular-nums ${
                            active ? "text-mint-glow" : "text-monster-plum"
                          }`}
                        >
                          {item.teaspoonsLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Under 2 years callout */}
                <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-[#E6DFE5] bg-[#FAF8F6] px-3 py-2 text-xs text-[#5B4C5D]">
                  <Baby size={16} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-wrapper-coral-dark" />
                  <span>
                    <strong className="text-plum-ink">{UNDER_TWO_GUIDELINE.label}:</strong> {UNDER_TWO_GUIDELINE.teaspoonsLabel} (
                    {UNDER_TWO_GUIDELINE.source}).
                  </span>
                </div>
              </div>

              {/* Step 2: Drink Monster */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold uppercase tracking-wide text-monster-plum">
                    2. Pilih minuman jajanan &amp; kemasan
                  </p>
                  <span className="text-[11px] font-bold text-[#6A5A6C]">
                    {SUGAR_MONSTERS.length} pilihan
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Pilih jenis minuman">
                  {SUGAR_MONSTERS.map((item) => {
                    const active = item.slug === monster.slug;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setSelectedMonsterSlug(item.slug);
                          trackUmamiEvent("cek_gula_run", {
                            monster: item.slug,
                            age: selectedAgeId,
                            sweetness,
                          });
                        }}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 p-2 text-left transition ${
                          active
                            ? "border-plum-ink bg-[#F3EDF2] text-plum-ink"
                            : "border-[#E6DFE5] bg-white text-plum-ink hover:border-[#B8A8B9]"
                        }`}
                      >
                        <img
                          src={active && !isSafeSwap ? item.revealImage : item.disguiseImage}
                          alt=""
                          aria-hidden="true"
                          className="h-9 w-9 shrink-0 rounded-lg border border-plum-ink/40 object-cover"
                        />
                        <div className="min-w-0">
                          <span className="block truncate font-display text-xs font-bold sm:text-sm">
                            {item.monsterName}
                          </span>
                          <span className="block truncate text-[11px] font-semibold opacity-80">
                            {item.drinkName}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Sweetness Level */}
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wide text-monster-plum">
                  3. Pilih level manis
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Pilih level kemanisan">
                  {SWEETNESS_OPTIONS.map((opt) => {
                    const active = opt.id === sweetness;
                    const activeBg =
                      opt.id === "swap"
                        ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                        : opt.id === "less"
                          ? "border-plum-ink bg-[#F3EDF2] text-plum-ink"
                          : "border-wrapper-coral-dark bg-wrapper-coral-dark text-white";
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setSweetness(opt.id);
                          trackUmamiEvent("cek_gula_run", {
                            monster: monster.slug,
                            age: selectedAgeId,
                            sweetness: opt.id,
                          });
                        }}
                        className={`cursor-pointer rounded-xl border-2 px-3 py-2.5 text-left transition ${
                          active
                            ? activeBg
                            : "border-[#E6DFE5] bg-white text-plum-ink hover:border-[#B8A8B9]"
                        }`}
                      >
                        <span className="block font-display text-xs font-bold sm:text-sm">
                          {opt.label}
                        </span>
                        <span className="block text-[11px] font-semibold opacity-90">{opt.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT LIVE OUTPUT — Calm Clean Light Surface for Effortless Reading */}
            <div
              aria-live="polite"
              className={`flex flex-col justify-between p-5 sm:p-7 lg:col-span-7 transition-colors duration-200 ${
                isSafeSwap
                  ? "bg-emerald-50/45 text-plum-ink"
                  : isOverLimit
                    ? "bg-[#FAF8F6] text-plum-ink"
                    : "bg-[#FAF8F6] text-plum-ink"
              }`}
            >
              <div>
                {/* Result Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={isOverLimit && !isSafeSwap ? monster.revealImage : monster.disguiseImage}
                      alt={`${monster.monsterName} — ${monster.drinkName}`}
                      className="h-16 w-16 shrink-0 rounded-2xl border border-[#DDD4DC] object-cover sm:h-20 sm:w-20"
                    />
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-display text-xs font-bold uppercase ${
                          isSafeSwap
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                            : isOverLimit
                              ? "border-rose-200 bg-rose-50 text-rose-800"
                              : "border-amber-200 bg-amber-50 text-amber-900"
                        }`}
                      >
                        {isSafeSwap ? (
                          <CheckCircle size={14} weight="bold" aria-hidden="true" />
                        ) : (
                          <Warning size={14} weight="bold" aria-hidden="true" />
                        )}
                        <span>{profile.badge}</span>
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold text-plum-ink sm:text-3xl">
                        {monster.drinkName}
                      </h3>
                      <p className="text-xs font-medium text-[#6A5A6C]">
                        {monster.servingSize} · {profile.label}
                      </p>
                    </div>
                  </div>

                  {/* Big Teaspoon Readout */}
                  <div
                    className={`rounded-2xl border px-4 py-2.5 text-right ${
                      isOverLimit && !isSafeSwap
                        ? "border-rose-200 bg-rose-50 text-rose-950"
                        : isSafeSwap
                          ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                          : "border-[#E6DFE5] bg-white text-plum-ink"
                    }`}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                      Estimasi Gula
                    </p>
                    <p className="font-display text-2xl font-bold tabular-nums sm:text-3xl">
                      ±{profile.teaspoonsMin}–{profile.teaspoonsMax} sdt
                    </p>
                    <p className="text-xs font-semibold tabular-nums opacity-80">
                      ±{profile.gramsMin}–{profile.gramsMax} gram
                    </p>
                  </div>
                </div>

                {/* Visual Teaspoon Stack */}
                <div className="mt-5 rounded-2xl border border-[#E6DFE5] bg-white p-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#5B4C5D]">
                    <span>Visualisasi Sendok Teh Gula (1 sdt ≈ 4 g)</span>
                    <span className="tabular-nums font-bold text-plum-ink">
                      {spoonCount === 0 ? "≈ 0 sendok teh!" : `±${spoonCount} sendok teh rata-rata`}
                    </span>
                  </div>
                  <div
                    className="flex flex-wrap gap-1.5"
                    role="img"
                    aria-label={`Visualisasi sekitar ${spoonCount} sendok teh gula tambahan`}
                  >
                    {spoonCount === 0 ? (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-display text-sm font-bold text-emerald-900">
                        <CheckCircle size={17} weight="bold" aria-hidden="true" />
                        <span>Hampir 0 gula tambahan — tetap segar!</span>
                      </span>
                    ) : (
                      Array.from({ length: spoonCount }).map((_, idx) => {
                        const exceedsLimit = idx + 1 > age.teaspoonsMax;
                        return (
                          <span
                            key={idx}
                            aria-hidden="true"
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border font-display text-xs font-bold tabular-nums ${
                              exceedsLimit
                                ? "border-rose-300 bg-wrapper-coral-dark text-white"
                                : "border-[#DDD4DC] bg-[#FAF8F6] text-plum-ink"
                            }`}
                          >
                            {idx + 1}
                          </span>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Accessible Horizontal Comparison Chart */}
                <div className="mt-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5B4C5D]">
                    <span>Perbandingan vs. Batas Harian ({age.label})</span>
                    {isOverLimit ? (
                      <span className="rounded-lg bg-rose-100 px-2.5 py-0.5 font-bold text-rose-900 tabular-nums">
                        ±{ratio.toFixed(1).replace(".", ",")}× batas harian
                      </span>
                    ) : (
                      <span className="rounded-lg bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-900">
                        Dalam batas harian
                      </span>
                    )}
                  </div>

                  {/* Bar 1: Daily Limit */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-plum-ink">
                      <span>Jatah Harian ({age.shortLabel})</span>
                      <span className="tabular-nums text-[#5B4C5D]">
                        {age.teaspoonsLabel} ({age.gramsLabel})
                      </span>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-full border border-[#DDD4DC] bg-white">
                      <div
                        className="sim-stripe-safe h-full transition-all duration-300"
                        style={{ width: `${limitPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Bar 2: Selected Drink */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-plum-ink">
                      <span>1 Gelas {monster.drinkName} ({profile.label})</span>
                      <span className="tabular-nums text-[#5B4C5D]">
                        ±{profile.teaspoonsMin}–{profile.teaspoonsMax} sdt (±{profile.gramsMin}–{profile.gramsMax} g)
                      </span>
                    </div>
                    <div className="relative h-5 w-full overflow-hidden rounded-full border border-[#DDD4DC] bg-white">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isOverLimit ? "sim-stripe-danger" : "sim-stripe-safe"
                        }`}
                        style={{ width: `${Math.max(4, drinkPct)}%` }}
                      />
                      <div
                        aria-hidden="true"
                        title={`Batas harian ${age.label}`}
                        className="absolute bottom-0 top-0 w-0.5 bg-plum-ink"
                        style={{ left: `${limitPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Accessible Compact Summary Table for Screen Readers (wrapped in div.sr-only so display:table never causes horizontal overflow) */}
                  <div className="sr-only">
                    <table>
                      <caption>
                        Perbandingan estimasi gula {monster.drinkName} dengan batas harian {age.label}
                      </caption>
                      <thead>
                        <tr>
                          <th>Item</th>
                          <th>Sendok Teh</th>
                          <th>Gram</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Batas Harian {age.label}</td>
                          <td>{age.teaspoonsLabel}</td>
                          <td>{age.gramsLabel}</td>
                        </tr>
                        <tr>
                          <td>
                            {monster.drinkName} ({profile.label})
                          </td>
                          <td>
                            ±{profile.teaspoonsMin}–{profile.teaspoonsMax} sdt
                          </td>
                          <td>
                            ±{profile.gramsMin}–{profile.gramsMax} g
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Act 3 Empowerment: Zero-Guilt Smart Swap Box */}
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-white p-4 text-plum-ink">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                      <Swap size={19} weight="bold" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-display text-xs font-bold uppercase tracking-wide text-emerald-800">
                        Jurus Tukar Pintar (Tanpa Rasa Bersalah)
                      </p>
                      <p className="font-display text-base font-bold text-plum-ink">
                        {monster.smartSwapOrder}
                      </p>
                      <p className="text-xs leading-relaxed text-[#5B4C5D]">
                        {monster.smartSwapIdea}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Share & Mandatory Disclaimer */}
              <div className="mt-5 space-y-3 border-t border-[#E6DFE5] pt-4">
                <WhatsAppShareButton message={whatsappMessage} monsterSlug={monster.slug} />
                <NutritionDisclaimer dark={false} compact />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
