"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { MagnifyingGlass, Eye, EyeSlash, Sparkle, Warning, ArrowRight } from "@phosphor-icons/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SUGAR_MONSTERS } from "@/data/monsters";
import { trackUmamiEvent } from "@/lib/analytics";

gsap.registerPlugin(useGSAP);

export function UnmaskStage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [unmasked, setUnmasked] = useState(false);
  const [lensPos, setLensPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  const heroMonsters = SUGAR_MONSTERS.slice(0, 4);
  const monster = heroMonsters[selectedIndex] ?? heroMonsters[0];
  const normalSugar = monster.sweetness.normal;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (badgeRef.current) {
          gsap.fromTo(
            badgeRef.current,
            { scale: 0.86, y: 10 },
            { scale: 1, y: 0, duration: 0.36, ease: "back.out(1.7)" }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [unmasked, selectedIndex] }
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || unmasked) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setLensPos({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setLensPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={stageRef}
      className={`sim-card relative overflow-hidden p-4 sm:p-5 transition-colors duration-300 ${
        unmasked
          ? "sim-dark-surface bg-plum-ink text-canvas-cream"
          : "bg-white text-plum-ink"
      }`}
    >
      {/* Top Status Strip */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 font-display text-xs font-bold uppercase tracking-wide ${
            unmasked
              ? "border-mint-glow bg-monster-plum text-mint-glow"
              : "border-plum-ink bg-canvas-cream text-plum-ink"
          }`}
        >
          {unmasked ? (
            <>
              <Warning size={15} weight="bold" aria-hidden="true" />
              <span>Mode Bongkar · {monster.number} {monster.monsterName}</span>
            </>
          ) : (
            <>
              <Sparkle size={15} weight="bold" aria-hidden="true" />
              <span>Mode Menyamar · {monster.drinkName}</span>
            </>
          )}
        </span>

        <span
          className={`text-xs font-bold ${
            unmasked ? "text-sugar-cream/85" : "text-plum-ink/75"
          }`}
        >
          {monster.servingSize}
        </span>
      </div>

      {/* Interactive Character Frame with Desktop Magnifying Glass Lens + Full Toggle Parity */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative aspect-square w-full overflow-hidden rounded-[22px] border-[3px] ${
          unmasked ? "border-mint-glow/80 bg-plum-ink" : "border-plum-ink bg-canvas-cream"
        }`}
      >
        {/* Base Layer: Disguise or Full Unmasked */}
        <img
          src={unmasked ? monster.revealImage : monster.disguiseImage}
          alt={
            unmasked
              ? `${monster.monsterName} dalam wujud asli monster gula (${monster.drinkName})`
              : `${monster.monsterName} menyamar sebagai ${monster.drinkName} yang imut`
          }
          className="h-full w-full object-cover select-none"
        />

        {/* Desktop Magnifying Glass Peek Lens (only while in Disguise mode on pointer hover) */}
        {!unmasked && lensPos.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden sm:block"
            style={{
              clipPath: `circle(76px at ${lensPos.x}% ${lensPos.y}%)`,
            }}
          >
            <img
              src={monster.revealImage}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Visible Magnifying Glass Ring */}
        {!unmasked && lensPos.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute hidden h-[156px] w-[156px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-caramel-drip shadow-[0_0_0_3px_#311832] sm:block"
            style={{ left: `${lensPos.x}%`, top: `${lensPos.y}%` }}
          />
        )}

        {/* Floating Sugar Counter Badge */}
        <div
          ref={badgeRef}
          className={`absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${
            unmasked
              ? "border-rose-300/40 bg-wrapper-coral-dark text-white"
              : "border-[#E6DFE5] bg-white/95 text-plum-ink backdrop-blur-xs"
          }`}
        >
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-90">
              {unmasked ? "Gula Tambahan Terbongkar!" : "Tebak isi gulanya…"}
            </p>
            <p className="font-display text-lg font-bold tabular-nums sm:text-2xl">
              {unmasked
                ? `±${normalSugar.teaspoonsMin}–${normalSugar.teaspoonsMax} Sendok Teh!`
                : "Kelihatannya cuma minuman segar…"}
            </p>
          </div>
          {unmasked ? (
            <span className="shrink-0 rounded-xl border-2 border-plum-ink bg-sugar-cream px-2.5 py-1 font-display text-xs font-bold text-plum-ink tabular-nums">
              ±{normalSugar.gramsMin}–{normalSugar.gramsMax} g
            </span>
          ) : (
            <span className="hidden sm:inline-flex shrink-0 items-center gap-1 rounded-xl border-2 border-plum-ink bg-caramel-drip px-2.5 py-1 text-xs font-extrabold text-plum-ink">
              <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
              <span>Arahkan lensa</span>
            </span>
          )}
        </div>
      </div>

      {/* Monster Quote */}
      <p
        className={`mt-3.5 rounded-2xl border-2 px-3.5 py-2.5 text-sm font-semibold italic leading-snug ${
          unmasked
            ? "border-monster-plum bg-monster-plum/50 text-sugar-cream"
            : "border-plum-ink/20 bg-canvas-cream text-plum-ink"
        }`}
      >
        {unmasked ? monster.monsterQuote : monster.disguiseQuote}
      </p>

      {/* Primary WCAG-Compliant Toggle Control (Keyboard + Touch + Click Parity) */}
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() => {
            const next = !unmasked;
            setUnmasked(next);
            if (next) {
              trackUmamiEvent("hero_unmask", {
                monster: monster.slug,
                monsterName: monster.monsterName,
              });
            }
          }}
          aria-pressed={unmasked}
          className={`sim-tactile-sm flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-[3px] px-4 py-3 font-display text-base font-bold ${
            unmasked
              ? "border-canvas-cream bg-mint-glow text-plum-ink shadow-[0_4px_0_#1a0a1b]"
              : "border-plum-ink bg-wrapper-coral-dark text-canvas-cream shadow-[0_4px_0_#311832]"
          }`}
        >
          {unmasked ? (
            <>
              <EyeSlash size={20} weight="bold" aria-hidden="true" />
              <span>Tutup Topeng Lagi</span>
            </>
          ) : (
            <>
              <Eye size={20} weight="bold" aria-hidden="true" />
              <span>Bongkar Wajah Aslinya!</span>
            </>
          )}
        </button>

        <Link
          href={`/monster/${monster.slug}`}
          className={`sim-tactile-sm inline-flex items-center justify-center gap-1.5 rounded-2xl border-[3px] px-4 py-3 font-display text-sm font-bold ${
            unmasked
              ? "border-canvas-cream/40 bg-monster-plum text-canvas-cream shadow-[0_4px_0_#1a0a1b]"
              : "border-plum-ink bg-canvas-cream text-plum-ink shadow-[0_4px_0_#311832]"
          }`}
        >
          <span>Profil {monster.monsterName}</span>
          <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </Link>
      </div>

      {/* Quick Monster Selector Strip (Top 4 Flagship Villains) */}
      <div className="mt-4 border-t-2 border-current/15 pt-3.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p
            className={`text-xs font-bold ${
              unmasked ? "text-canvas-cream/80" : "text-plum-ink/75"
            }`}
          >
            Pilih minuman lain untuk dibongkar:
          </p>
          <Link
            href="/#daftar-monster"
            className={`text-xs font-bold underline underline-offset-2 ${
              unmasked ? "text-mint-glow" : "text-monster-plum"
            }`}
          >
            Lihat semua {SUGAR_MONSTERS.length} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Pilih monster minuman">
          {heroMonsters.map((item, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndex(idx)}
                className={`cursor-pointer rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? unmasked
                      ? "border-mint-glow bg-mint-glow text-plum-ink"
                      : "border-plum-ink bg-plum-ink text-white"
                    : unmasked
                      ? "border-monster-plum bg-monster-plum/40 text-canvas-cream hover:border-canvas-cream/50"
                      : "border-[#E6DFE5] bg-[#FAF8F6] text-plum-ink hover:border-[#B8A8B9]"
                }`}
              >
                <span className="block font-display text-xs font-bold">{item.monsterName}</span>
                <span className="block truncate text-[11px] opacity-85">{item.number}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
