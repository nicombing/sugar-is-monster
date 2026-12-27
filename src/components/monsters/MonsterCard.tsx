"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeSlash, ArrowRight } from "@phosphor-icons/react";
import type { SugarMonster } from "@/data/monsters";

interface MonsterCardProps {
  monster: SugarMonster;
}

export function MonsterCard({ monster }: MonsterCardProps) {
  const [revealed, setRevealed] = useState(false);
  const normal = monster.sweetness.normal;

  return (
    <article
      className={`monster-card-item sim-card flex flex-col overflow-hidden transition-colors duration-300 ${
        revealed
          ? "sim-dark-surface bg-plum-ink text-canvas-cream"
          : "bg-canvas-cream text-plum-ink"
      }`}
    >
      {/* Artwork Stage */}
      <div className="relative aspect-square overflow-hidden border-b-[3px] border-plum-ink">
        <img
          src={revealed ? monster.revealImage : monster.disguiseImage}
          alt={
            revealed
              ? `${monster.monsterName} — wajah asli monster gula (${monster.drinkName})`
              : `${monster.monsterName} — menyamar sebagai ${monster.drinkName}`
          }
          className="h-full w-full object-cover"
        />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span
            className={`rounded-full border-2 px-2.5 py-0.5 font-display text-xs font-bold ${
              revealed
                ? "border-mint-glow bg-plum-ink text-mint-glow"
                : "border-plum-ink bg-canvas-cream text-plum-ink"
            }`}
          >
            {monster.number} · {monster.statusLabel}
          </span>
          <span
            className={`rounded-full border-2 px-2.5 py-0.5 font-display text-xs font-bold tabular-nums ${
              revealed
                ? "border-canvas-cream bg-wrapper-coral-dark text-canvas-cream"
                : "border-plum-ink bg-sugar-cream text-plum-ink"
            }`}
          >
            {revealed ? `±${normal.teaspoonsMin}–${normal.teaspoonsMax} sdt` : "Menyamar"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p
            className={`text-xs font-extrabold uppercase tracking-wide ${
              revealed ? "text-caramel-drip" : "text-monster-plum"
            }`}
          >
            {monster.drinkName}
          </p>
          <h3 className="mt-0.5 font-display text-2xl font-bold">{monster.monsterName}</h3>
          <p
            className={`mt-2 text-sm font-medium leading-relaxed ${
              revealed ? "text-sugar-cream/90" : "text-plum-ink/85"
            }`}
          >
            {revealed ? monster.monsterQuote : monster.disguiseQuote}
          </p>
        </div>

        <div className="mt-4 space-y-2">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            aria-pressed={revealed}
            className={`sim-tactile-sm flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-[3px] px-3.5 py-2.5 font-display text-sm font-bold ${
              revealed
                ? "border-canvas-cream bg-mint-glow text-plum-ink shadow-[0_3px_0_#1a0a1b]"
                : "border-plum-ink bg-wrapper-coral-dark text-canvas-cream shadow-[0_3px_0_#311832]"
            }`}
          >
            {revealed ? (
              <>
                <EyeSlash size={18} weight="bold" aria-hidden="true" />
                <span>Lihat Wajah Menyamar</span>
              </>
            ) : (
              <>
                <Eye size={18} weight="bold" aria-hidden="true" />
                <span>Bongkar Wajah Asli!</span>
              </>
            )}
          </button>

          <Link
            href={`/monster/${monster.slug}`}
            className={`flex w-full items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition ${
              revealed
                ? "border-monster-plum bg-monster-plum/50 text-canvas-cream hover:border-mint-glow"
                : "border-plum-ink/25 bg-sugar-cream/70 text-plum-ink hover:border-plum-ink"
            }`}
          >
            <span>Buka Dossier Lengkap</span>
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
