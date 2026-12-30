"use client";

import { useState } from "react";
import {
  Calculator,
  CheckCircle,
  Warning,
  Info,
  Sparkle,
  ArrowCounterClockwise,
} from "@phosphor-icons/react";
import { trackUmamiEvent } from "@/lib/analytics";

type SweetenerType = "none" | "natural" | "artificial";
type NutriGrade = "A" | "B" | "C" | "D";

interface DrinkPreset {
  id: string;
  label: string;
  hint: string;
  sugarG: number;
  volumeMl: number;
  servings: number;
  sweetener: SweetenerType;
}

const PRESETS: DrinkPreset[] = [
  {
    id: "teh-tawar",
    label: "Air / Teh Tawar",
    hint: "0 g · 250 ml",
    sugarG: 0,
    volumeMl: 250,
    servings: 1,
    sweetener: "none",
  },
  {
    id: "less-sugar",
    label: "Minuman Less Sugar",
    hint: "10 g · 250 ml",
    sugarG: 10,
    volumeMl: 250,
    servings: 1,
    sweetener: "none",
  },
  {
    id: "teh-botol",
    label: "Teh Kemasan Botol",
    hint: "22 g · 350 ml",
    sugarG: 22,
    volumeMl: 350,
    servings: 1,
    sweetener: "none",
  },
  {
    id: "botol-2-sajian",
    label: "Botol 2 Sajian",
    hint: "14 g × 2 · 200 ml",
    sugarG: 14,
    volumeMl: 200,
    servings: 2,
    sweetener: "none",
  },
  {
    id: "konsentrat-manis",
    label: "Minuman Pekat / Sirup",
    hint: "36 g · 250 ml",
    sugarG: 36,
    volumeMl: 250,
    servings: 1,
    sweetener: "none",
  },
];

const VOLUME_SHORTCUTS = [200, 250, 350, 500];

const GRADE_META: Record<
  NutriGrade,
  {
    title: string;
    subtitle: string;
    monsterVerdict: string;
    badgeBg: string;
    pillClass: string;
    panelTint: string;
  }
> = {
  A: {
    title: "Level A · Paling Rendah",
    subtitle: "≤ 0,5 g / 100 ml · Tanpa BTP pemanis",
    monsterVerdict: "Zona Aman Monster! Pilihan paling ramah untuk minum harian keluarga.",
    badgeBg: "bg-[#2E7D5B] text-white border-[#1F5940]",
    pillClass: "border-emerald-200 bg-emerald-50 text-emerald-900",
    panelTint: "bg-emerald-50/40",
  },
  B: {
    title: "Level B · Rendah–Sedang",
    subtitle: "> 0,5 – 6,0 g / 100 ml · Maks. pemanis alami",
    monsterVerdict: "Zona Waspada Ringan. Lebih terkendali, tetap perhatikan total sajian harian anak.",
    badgeBg: "bg-[#65B386] text-[#1A3526] border-[#4A9369]",
    pillClass: "border-emerald-200 bg-emerald-50 text-emerald-900",
    panelTint: "bg-emerald-50/25",
  },
  C: {
    title: "Level C · Sedang–Tinggi",
    subtitle: "> 6,0 – 12,5 g / 100 ml (atau mengandung pemanis buatan)",
    monsterVerdict: "Zona Monster Bersembunyi! Cek jumlah sajiannya agar tidak bablas batas harian.",
    badgeBg: "bg-[#E8A948] text-[#311832] border-[#C68A2B]",
    pillClass: "border-amber-200 bg-amber-50 text-amber-950",
    panelTint: "bg-amber-50/35",
  },
  D: {
    title: "Level D · Paling Tinggi",
    subtitle: "> 12,5 g / 100 ml",
    monsterVerdict: "Zona Monster Penuh! Sangat tinggi gula — sebaiknya dibatasi atau pilih tukar pintar.",
    badgeBg: "bg-[#C73941] text-white border-[#9B272E]",
    pillClass: "border-rose-200 bg-rose-50 text-rose-950",
    panelTint: "bg-rose-50/35",
  },
};

function computeNutriLevel(
  sugarPerServing: number,
  volumeMl: number,
  sweetener: SweetenerType
): { grade: NutriGrade; per100ml: number; cappedBySweetener: boolean } {
  const safeSugar = Math.max(0, Number.isFinite(sugarPerServing) ? sugarPerServing : 0);
  const safeVol = Math.max(1, Number.isFinite(volumeMl) ? volumeMl : 100);
  const per100ml = (safeSugar / safeVol) * 100;

  let sugarGrade: NutriGrade = "A";
  if (per100ml > 12.5) sugarGrade = "D";
  else if (per100ml > 6.0) sugarGrade = "C";
  else if (per100ml > 0.5) sugarGrade = "B";
  else sugarGrade = "A";

  const order: Record<NutriGrade, number> = { A: 0, B: 1, C: 2, D: 3 };
  let finalGrade: NutriGrade = sugarGrade;
  let cappedBySweetener = false;

  if (sweetener === "natural" && order[finalGrade] < order["B"]) {
    finalGrade = "B";
    cappedBySweetener = true;
  } else if (sweetener === "artificial" && order[finalGrade] < order["C"]) {
    finalGrade = "C";
    cappedBySweetener = true;
  }

  return { grade: finalGrade, per100ml, cappedBySweetener };
}

function formatId(value: number, decimals = 1): string {
  return value.toFixed(decimals).replace(/\.0$/, "").replace(".", ",");
}

export function NutriLevelCalculator() {
  const [sugarG, setSugarG] = useState<number>(22);
  const [volumeMl, setVolumeMl] = useState<number>(350);
  const [servings, setServings] = useState<number>(1);
  const [sweetener, setSweetener] = useState<SweetenerType>("none");
  const [activePreset, setActivePreset] = useState<string>("teh-botol");

  const { grade, per100ml, cappedBySweetener } = computeNutriLevel(sugarG, volumeMl, sweetener);
  const meta = GRADE_META[grade];

  const safeServings = Math.max(1, Math.min(20, Number.isFinite(servings) ? servings : 1));
  const totalPackGrams = Math.max(0, sugarG) * safeServings;
  const totalPackSdt = totalPackGrams / 4;
  const kidsMaxSdt = 6; // Anak 2-6 tahun maks 6 sdt (~25 g)
  const kidsPct = Math.min(100, Math.round((totalPackSdt / kidsMaxSdt) * 100));
  const exceedsKids = totalPackSdt > kidsMaxSdt;

  const applyPreset = (preset: DrinkPreset) => {
    setSugarG(preset.sugarG);
    setVolumeMl(preset.volumeMl);
    setServings(preset.servings);
    setSweetener(preset.sweetener);
    setActivePreset(preset.id);

    const next = computeNutriLevel(preset.sugarG, preset.volumeMl, preset.sweetener);
    trackUmamiEvent("nutri_level_check", {
      preset: preset.id,
      grade: next.grade,
      per100ml: Number(next.per100ml.toFixed(1)),
      servings: preset.servings,
    });
  };

  const resetCalculator = () => {
    applyPreset(PRESETS[2]);
  };

  return (
    <div className="sim-card mt-6 overflow-hidden bg-white">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6DFE5] bg-[#FAF8F6] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DFE5] bg-white text-monster-plum">
            <Calculator size={20} weight="duotone" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-plum-ink sm:text-xl">
              Kalkulator Cek Nutri-Level A–D &amp; Sendok Teh Kemasan
            </h3>
            <p className="text-xs font-medium text-[#5B4C5D]">
              Masukkan angka dari tabel <strong>Informasi Nilai Gizi</strong> di belakang kemasan minuman.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetCalculator}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD4DC] bg-white px-3 py-1.5 text-xs font-bold text-[#5B4C5D] transition hover:border-plum-ink hover:text-plum-ink"
        >
          <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Quick Presets Strip */}
      <div className="border-b border-[#E6DFE5] bg-white px-5 py-3.5 sm:px-6">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#6A5A6C]">
          <Sparkle size={14} weight="fill" aria-hidden="true" className="text-wrapper-coral-dark" />
          <span>Contoh Cepat Minuman Kemasan Generik:</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-left text-xs transition ${
                  isActive
                    ? "border-plum-ink bg-plum-ink text-white"
                    : "border-[#E6DFE5] bg-[#FAF8F6] text-plum-ink hover:border-[#B8A8B9]"
                }`}
              >
                <span className="font-display font-bold">{preset.label}</span>
                <span className={`ml-1.5 tabular-nums ${isActive ? "text-sugar-cream/85" : "text-[#6A5A6C]"}`}>
                  ({preset.hint})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="space-y-5 border-b border-[#E6DFE5] p-5 sm:p-6 lg:col-span-6 lg:border-b-0 lg:border-r">
          {/* Sugar per serving */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="nl-sugar" className="font-display text-sm font-bold text-plum-ink">
                1. Gula per takaran saji (gram)
              </label>
              <span className="text-xs font-semibold tabular-nums text-[#6A5A6C]">
                ≈ {formatId(Math.max(0, sugarG) / 4)} sdt / saji
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <input
                id="nl-sugar"
                type="number"
                min={0}
                max={150}
                step={0.5}
                value={Number.isNaN(sugarG) ? "" : sugarG}
                onChange={(e) => {
                  const val = Math.max(0, Math.min(150, parseFloat(e.target.value) || 0));
                  setSugarG(val);
                  setActivePreset("custom");
                }}
                className="w-28 rounded-xl border border-[#CFC4CE] bg-[#FAF8F6] px-3.5 py-2 font-display text-lg font-bold tabular-nums text-plum-ink focus:border-plum-ink focus:bg-white focus:outline-none"
              />
              <input
                type="range"
                aria-label="Geser gram gula per takaran saji"
                min={0}
                max={60}
                step={1}
                value={Math.min(60, Math.max(0, sugarG))}
                onChange={(e) => {
                  setSugarG(Number(e.target.value));
                  setActivePreset("custom");
                }}
                className="h-2 flex-1 cursor-pointer accent-plum-ink"
              />
            </div>
          </div>

          {/* Volume per serving */}
          <div>
            <label htmlFor="nl-volume" className="font-display text-sm font-bold text-plum-ink">
              2. Volume per takaran saji (ml)
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                id="nl-volume"
                type="number"
                min={30}
                max={1500}
                step={10}
                value={Number.isNaN(volumeMl) ? "" : volumeMl}
                onChange={(e) => {
                  const val = Math.max(30, Math.min(1500, parseFloat(e.target.value) || 100));
                  setVolumeMl(val);
                  setActivePreset("custom");
                }}
                className="w-28 rounded-xl border border-[#CFC4CE] bg-[#FAF8F6] px-3.5 py-2 font-display text-lg font-bold tabular-nums text-plum-ink focus:border-plum-ink focus:bg-white focus:outline-none"
              />
              <div className="flex flex-wrap gap-1.5">
                {VOLUME_SHORTCUTS.map((vol) => (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => {
                      setVolumeMl(vol);
                      setActivePreset("custom");
                    }}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-bold tabular-nums transition ${
                      volumeMl === vol
                        ? "border-plum-ink bg-[#F3EDF2] text-plum-ink"
                        : "border-[#E6DFE5] bg-white text-[#5B4C5D] hover:border-[#B8A8B9]"
                    }`}
                  >
                    {vol} ml
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Servings per pack */}
          <div>
            <label htmlFor="nl-servings" className="font-display text-sm font-bold text-plum-ink">
              3. Jumlah sajian per kemasan
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                id="nl-servings"
                type="number"
                min={1}
                max={20}
                step={1}
                value={Number.isNaN(servings) ? "" : servings}
                onChange={(e) => {
                  const val = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1));
                  setServings(val);
                  setActivePreset("custom");
                }}
                className="w-24 rounded-xl border border-[#CFC4CE] bg-[#FAF8F6] px-3.5 py-2 font-display text-lg font-bold tabular-nums text-plum-ink focus:border-plum-ink focus:bg-white focus:outline-none"
              />
              <div className="flex flex-wrap gap-1.5">
                {[1, 2, 3, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => {
                      setServings(count);
                      setActivePreset("custom");
                    }}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold tabular-nums transition ${
                      safeServings === count
                        ? "border-plum-ink bg-[#F3EDF2] text-plum-ink"
                        : "border-[#E6DFE5] bg-white text-[#5B4C5D] hover:border-[#B8A8B9]"
                    }`}
                  >
                    {count}× sajian
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sweetener toggle */}
          <div>
            <p className="font-display text-sm font-bold text-plum-ink">
              4. Apakah ada BTP pemanis di komposisi?
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Status BTP pemanis">
              {(
                [
                  { id: "none", label: "Tidak Ada" },
                  { id: "natural", label: "Pemanis Alami" },
                  { id: "artificial", label: "Pemanis Buatan" },
                ] as const
              ).map((opt) => {
                const active = sweetener === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setSweetener(opt.id);
                      setActivePreset("custom");
                      const next = computeNutriLevel(sugarG, volumeMl, opt.id);
                      trackUmamiEvent("nutri_level_check", {
                        preset: "custom_sweetener",
                        grade: next.grade,
                        per100ml: Number(next.per100ml.toFixed(1)),
                        servings: safeServings,
                      });
                    }}
                    className={`cursor-pointer rounded-xl border px-2.5 py-2 text-center text-xs font-bold transition ${
                      active
                        ? "border-plum-ink bg-plum-ink text-white"
                        : "border-[#E6DFE5] bg-[#FAF8F6] text-plum-ink hover:border-[#B8A8B9]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Result */}
        <div
          aria-live="polite"
          className={`flex flex-col justify-between p-5 sm:p-6 lg:col-span-6 ${meta.panelTint}`}
        >
          <div className="space-y-4">
            {/* Grade Header */}
            <div className="flex items-start gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 font-display text-4xl font-bold shadow-xs ${meta.badgeBg}`}
                aria-label={`Estimasi Nutri-Level ${grade}`}
              >
                {grade}
              </div>
              <div className="min-w-0">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-display text-xs font-bold ${meta.pillClass}`}
                >
                  {grade === "A" || grade === "B" ? (
                    <CheckCircle size={13} weight="bold" aria-hidden="true" />
                  ) : (
                    <Warning size={13} weight="bold" aria-hidden="true" />
                  )}
                  <span>Estimasi Kriteria Gula BPOM</span>
                </span>
                <h4 className="mt-1 font-display text-xl font-bold text-plum-ink sm:text-2xl">
                  {meta.title}
                </h4>
                <p className="text-xs font-medium text-[#5B4C5D]">{meta.subtitle}</p>
              </div>
            </div>

            <p className="rounded-xl border border-[#E6DFE5] bg-white px-4 py-3 text-sm font-medium leading-relaxed text-plum-ink">
              {meta.monsterVerdict}
            </p>

            {/* Key Metric Readouts */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E6DFE5] bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#6A5A6C]">
                  Kadar per 100 ml
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-plum-ink">
                  {formatId(per100ml)} g
                </p>
                <p className="text-[11px] text-[#6A5A6C]">Acuan huruf Nutri-Level</p>
              </div>

              <div className="rounded-xl border border-[#E6DFE5] bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#6A5A6C]">
                  Total 1 Kemasan
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-plum-ink">
                  ±{formatId(totalPackSdt)} sdt
                </p>
                <p className="text-[11px] tabular-nums text-[#6A5A6C]">
                  {formatId(totalPackGrams)} g ({safeServings}× sajian)
                </p>
              </div>
            </div>

            {/* Serving-Size Multiplier Warning */}
            {safeServings > 1 && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                <Warning size={16} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-amber-700" />
                <p className="leading-relaxed">
                  <strong>Awas Trik Lipat Ganda!</strong> Kemasan ini berisi{" "}
                  <strong>{safeServings} sajian</strong>, jadi jika diminum habis sekaligus, total gulanya{" "}
                  <strong>{formatId(totalPackGrams)} g (≈ {formatId(totalPackSdt)} sdt)</strong>.
                </p>
              </div>
            )}

            {/* Sweetener Rule Note */}
            {cappedBySweetener && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E6DFE5] bg-white px-3.5 py-2.5 text-xs text-[#5B4C5D]">
                <Info size={16} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-monster-plum" />
                <p className="leading-relaxed">
                  Sesuai Peraturan BPOM No. 10/2026, minuman dengan{" "}
                  <strong>
                    {sweetener === "artificial" ? "BTP pemanis buatan" : "BTP pemanis alami"}
                  </strong>{" "}
                  menempati batas minimal <strong>Level {grade}</strong> meskipun kadar gulanya rendah.
                </p>
              </div>
            )}

            {/* Kids 2-6 yrs daily limit bar */}
            <div className="rounded-xl border border-[#E6DFE5] bg-white p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="text-plum-ink">Porsi vs. Batas Anak 2–6 Thn (maks. 6 sdt/hari)</span>
                <span
                  className={`tabular-nums font-bold ${
                    exceedsKids ? "text-rose-800" : "text-emerald-800"
                  }`}
                >
                  {Math.round((totalPackSdt / kidsMaxSdt) * 100)}%
                </span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full border border-[#E6DFE5] bg-[#FAF8F6]">
                <div
                  className={`h-full transition-all duration-300 ${
                    exceedsKids ? "sim-stripe-danger" : "sim-stripe-safe"
                  }`}
                  style={{ width: `${Math.max(totalPackSdt > 0 ? 4 : 0, kidsPct)}%` }}
                />
              </div>
            </div>
          </div>

          <p className="mt-4 border-t border-[#E6DFE5] pt-3 text-[11px] leading-relaxed text-[#6A5A6C]">
            Catatan: Kalkulator ini menghitung kriteria <strong>gula &amp; pemanis</strong> per 100 ml siap
            konsumsi sesuai Peraturan BPOM No. 10 Tahun 2026 (tidak termasuk laktosa alami susu). Huruf
            Nutri-Level resmi pada kemasan juga menilai kadar Natrium dan Lemak Total.
          </p>
        </div>
      </div>
    </div>
  );
}
