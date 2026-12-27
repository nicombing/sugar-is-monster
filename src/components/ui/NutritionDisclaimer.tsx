import { Info } from "@phosphor-icons/react/dist/ssr";
import { BRAND_META } from "@/data/guidelines";

interface NutritionDisclaimerProps {
  dark?: boolean;
  compact?: boolean;
}

export function NutritionDisclaimer({ dark = false, compact = false }: NutritionDisclaimerProps) {
  return (
    <aside
      aria-label="Catatan estimasi gizi"
      className={`flex items-start gap-2.5 rounded-2xl border-2 ${
        compact ? "px-3.5 py-2.5 text-xs" : "p-4 text-xs sm:text-sm"
      } ${
        dark
          ? "border-monster-plum bg-monster-plum/30 text-canvas-cream/90"
          : "border-plum-ink/25 bg-sugar-cream/70 text-plum-ink/90"
      }`}
    >
      <Info
        size={compact ? 18 : 20}
        weight="duotone"
        aria-hidden="true"
        className={`mt-0.5 shrink-0 ${dark ? "text-mint-glow" : "text-monster-plum"}`}
      />
      <p className="leading-relaxed">
        <span className="font-bold">{BRAND_META.standardDisclaimer}</span>{" "}
        {!compact && <span className="opacity-85">{BRAND_META.conversionNote}</span>}
      </p>
    </aside>
  );
}
