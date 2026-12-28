"use client";

import { useState } from "react";
import { Eye, EyeSlash, CheckCircle, Warning, Swap } from "@phosphor-icons/react";
import type { SugarMonster, SweetnessLevel } from "@/data/monsters";
import { BRAND_META } from "@/data/guidelines";
import { WhatsAppShareButton } from "@/components/ui/WhatsAppShareButton";
import { NutritionDisclaimer } from "@/components/ui/NutritionDisclaimer";

interface MonsterDossierInteractiveProps {
  monster: SugarMonster;
}

const LEVELS: { id: SweetnessLevel; label: string }[] = [
  { id: "normal", label: "Manis Normal" },
  { id: "less", label: "Less Sugar" },
  { id: "swap", label: "Tawar / Tukar Pintar" },
];

export function MonsterDossierInteractive({ monster }: MonsterDossierInteractiveProps) {
  const [unmasked, setUnmasked] = useState(true);
  const [level, setLevel] = useState<SweetnessLevel>("normal");

  const activeSugar = monster.sweetness[level];
  const isSafe = level === "swap";

  const shareMessage = [
    `Monster ${monster.number}: ${monster.monsterName} (${monster.drinkName}) terbongkar!`,
    `Estimasi gula (${activeSugar.label}): ±${activeSugar.gramsMin}–${activeSugar.gramsMax} g (≈ ${activeSugar.teaspoonsMin}–${activeSugar.teaspoonsMax} sendok teh).`,
    `Tukar pintarnya: ${monster.smartSwapOrder}`,
    `${BRAND_META.name} — ${BRAND_META.tagline} ${BRAND_META.hashtag}`,
  ].join("\n\n");

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Interactive Artwork Stage */}
      <div className="lg:col-span-5">
        <div
          className={`sim-card overflow-hidden p-4 sm:p-5 transition-colors duration-300 ${
            unmasked ? "sim-dark-surface bg-plum-ink text-canvas-cream" : "bg-sugar-cream text-plum-ink"
          }`}
        >
          <div className="relative aspect-square overflow-hidden rounded-[22px] border-[3px] border-plum-ink">
            <img
              src={unmasked ? monster.revealImage : monster.disguiseImage}
              alt={
                unmasked
                  ? `${monster.monsterName} — wajah asli monster gula`
                  : `${monster.monsterName} — menyamar sebagai ${monster.drinkName}`
              }
              className="h-full w-full object-cover"
            />
            <span
              className={`absolute left-3 top-3 rounded-full border-2 px-3 py-1 font-display text-xs font-bold uppercase ${
                unmasked
                  ? "border-mint-glow bg-plum-ink text-mint-glow"
                  : "border-plum-ink bg-canvas-cream text-plum-ink"
              }`}
            >
              {unmasked ? "Mode Bongkar" : "Mode Menyamar"}
            </span>
          </div>

          <p
            className={`mt-4 rounded-2xl border-2 p-3.5 text-sm font-semibold italic leading-relaxed ${
              unmasked
                ? "border-monster-plum bg-monster-plum/45 text-sugar-cream"
                : "border-plum-ink/20 bg-canvas-cream text-plum-ink"
            }`}
          >
            {unmasked ? monster.monsterQuote : monster.disguiseQuote}
          </p>

          <button
            type="button"
            onClick={() => setUnmasked((prev) => !prev)}
            aria-pressed={unmasked}
            className={`sim-tactile-sm mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-[3px] px-4 py-3 font-display text-base font-bold ${
              unmasked
                ? "border-canvas-cream bg-mint-glow text-plum-ink shadow-[0_4px_0_#1a0a1b]"
                : "border-plum-ink bg-wrapper-coral-dark text-canvas-cream shadow-[0_4px_0_#311832]"
            }`}
          >
            {unmasked ? (
              <>
                <EyeSlash size={20} weight="bold" aria-hidden="true" />
                <span>Lihat Wajah Menyamar</span>
              </>
            ) : (
              <>
                <Eye size={20} weight="bold" aria-hidden="true" />
                <span>Bongkar Wajah Aslinya!</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right Dossier Breakdown */}
      <div className="space-y-6 lg:col-span-7">
        {/* Sugar Level Simulator */}
        <div className="sim-card bg-canvas-cream p-5 sm:p-7">
          <p className="font-display text-xs font-bold uppercase tracking-wider text-monster-plum">
            Simulasi Takaran Gula ({monster.servingSize})
          </p>

          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Level manis minuman">
            {LEVELS.map((opt) => {
              const active = opt.id === level;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setLevel(opt.id)}
                  className={`sim-tactile-sm cursor-pointer rounded-xl border-[3px] px-3.5 py-2 font-display text-sm font-bold ${
                    active
                      ? opt.id === "swap"
                        ? "border-plum-ink bg-mint-glow text-plum-ink shadow-[0_3px_0_#311832]"
                        : opt.id === "less"
                          ? "border-plum-ink bg-caramel-drip text-plum-ink shadow-[0_3px_0_#311832]"
                          : "border-plum-ink bg-wrapper-coral-dark text-canvas-cream shadow-[0_3px_0_#311832]"
                      : "border-plum-ink/30 bg-sugar-cream/55 text-plum-ink shadow-[0_2px_0_#311832]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className={`mt-5 rounded-2xl border-[3px] border-plum-ink p-4 sm:p-5 ${
              isSafe ? "bg-mint-glow/25" : "bg-sugar-cream/70"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-monster-plum">
                  {isSafe ? (
                    <CheckCircle size={16} weight="bold" aria-hidden="true" className="text-plum-ink" />
                  ) : (
                    <Warning size={16} weight="bold" aria-hidden="true" className="text-wrapper-coral-dark" />
                  )}
                  <span>{activeSugar.badge}</span>
                </span>
                <p className="mt-1 font-display text-3xl font-bold tabular-nums text-plum-ink sm:text-4xl">
                  ±{activeSugar.teaspoonsMin}–{activeSugar.teaspoonsMax} sendok teh
                </p>
              </div>
              <div className="rounded-xl border-2 border-plum-ink bg-canvas-cream px-3.5 py-2 text-right">
                <p className="text-[11px] font-bold uppercase text-monster-plum">Estimasi Gram</p>
                <p className="font-display text-xl font-bold tabular-nums text-plum-ink">
                  ±{activeSugar.gramsMin}–{activeSugar.gramsMax} g
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-plum-ink/90">
              {activeSugar.verdict}
            </p>
          </div>
        </div>

        {/* How It Disguises Itself */}
        <div className="sim-card bg-canvas-cream p-5 sm:p-7">
          <h2 className="font-display text-2xl font-bold text-plum-ink">
            Trik Menyamar {monster.monsterName}
          </h2>
          <ul className="mt-3.5 space-y-2.5">
            {monster.disguiseTricks.map((trick, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm font-medium leading-relaxed text-plum-ink/90">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-plum-ink bg-candy-blush font-display text-xs font-bold text-plum-ink">
                  {idx + 1}
                </span>
                <span>{trick}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Smart Swap Empowerment */}
        <div className="sim-card bg-mint-glow/25 p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-[3px] border-plum-ink bg-mint-glow text-plum-ink">
              <Swap size={24} weight="bold" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-wider text-monster-plum">
                Jurus Tukar Pintar · {BRAND_META.swapMantra}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-plum-ink">
                {monster.smartSwapOrder}
              </h2>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-plum-ink/90">
                {monster.smartSwapIdea}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <WhatsAppShareButton
              message={shareMessage}
              monsterSlug={monster.slug}
              label={`Bagikan Fakta ${monster.monsterName}`}
            />
          </div>
        </div>

        <NutritionDisclaimer />
      </div>
    </div>
  );
}
