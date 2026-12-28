"use client";

import { useState } from "react";
import { Funnel, Sparkle } from "@phosphor-icons/react";
import type { PipelineStage, RoadmapArc } from "@/lib/studio-data";

interface RoadmapFilterClientProps {
  arcs: RoadmapArc[];
}

const STAGE_STYLES: Record<PipelineStage, { label: string; classes: string }> = {
  PLANNED: {
    label: "PLANNED",
    classes: "border-[#E6DFE5] bg-[#FAF8F6] text-[#6A5A6C]",
  },
  DRAFTING: {
    label: "DRAFTING",
    classes: "border-amber-200 bg-amber-50 text-amber-800",
  },
  LOCKED_FOR_PRODUCTION: {
    label: "LOCKED FOR PRODUCTION",
    classes: "border-[#C7B3C8] bg-[#F3EDF2] text-[#311832]",
  },
  IN_PRODUCTION: {
    label: "IN PRODUCTION",
    classes: "border-amber-300 bg-amber-100 text-amber-950",
  },
  READY_TO_PUBLISH: {
    label: "READY TO PUBLISH",
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  PUBLISHED: {
    label: "PUBLISHED",
    classes: "border-emerald-700 bg-emerald-700 text-white",
  },
};

export function RoadmapFilterClient({ arcs }: RoadmapFilterClientProps) {
  const [selectedArc, setSelectedArc] = useState<number | "all">("all");
  const [selectedPriority, setSelectedPriority] = useState<"all" | "S-Tier" | "A-Tier">("all");
  const [onlyActive, setOnlyActive] = useState(false);

  const visibleArcs = arcs
    .filter((arc) => selectedArc === "all" || arc.arcNumber === selectedArc)
    .map((arc) => ({
      ...arc,
      episodes: arc.episodes.filter((ep) => {
        if (selectedPriority !== "all" && ep.priority !== selectedPriority) return false;
        if (onlyActive && ep.status === "PLANNED") return false;
        return true;
      }),
    }))
    .filter((arc) => arc.episodes.length > 0);

  const shownCount = visibleArcs.reduce((sum, a) => sum + a.episodes.length, 0);

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFE5] bg-white p-3.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter berdasarkan Arc">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[#6A5A6C]">
            <Funnel size={14} weight="bold" aria-hidden="true" />
            <span>Arc:</span>
          </span>
          <button
            type="button"
            onClick={() => setSelectedArc("all")}
            aria-pressed={selectedArc === "all"}
            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              selectedArc === "all"
                ? "bg-plum-ink text-white"
                : "bg-[#FAF8F6] text-[#5B4C5D] hover:bg-[#F2ECEF]"
            }`}
          >
            Semua (28)
          </button>
          {arcs.map((arc) => (
            <button
              key={arc.arcNumber}
              type="button"
              onClick={() => setSelectedArc(arc.arcNumber)}
              aria-pressed={selectedArc === arc.arcNumber}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                selectedArc === arc.arcNumber
                  ? "bg-plum-ink text-white"
                  : "bg-[#FAF8F6] text-[#5B4C5D] hover:bg-[#F2ECEF]"
              }`}
            >
              Arc {arc.arcNumber} ({arc.episodes.length})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E6DFE5] bg-[#FAF8F6] p-0.5" role="group" aria-label="Filter prioritas">
            {(["all", "S-Tier", "A-Tier"] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedPriority(tier)}
                aria-pressed={selectedPriority === tier}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  selectedPriority === tier
                    ? "bg-white text-plum-ink shadow-xs"
                    : "text-[#6A5A6C] hover:text-plum-ink"
                }`}
              >
                {tier === "all" ? "Semua Tier" : tier}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlyActive((prev) => !prev)}
            aria-pressed={onlyActive}
            className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              onlyActive
                ? "border-plum-ink bg-[#F3EDF2] text-plum-ink"
                : "border-[#E6DFE5] bg-white text-[#5B4C5D] hover:bg-[#FAF8F6]"
            }`}
          >
            Hanya Aktif (Non-Planned)
          </button>

          <span className="text-xs font-semibold tabular-nums text-[#6A5A6C]">
            {shownCount} episode
          </span>
        </div>
      </div>

      {/* Arc Groups */}
      {visibleArcs.length === 0 ? (
        <div className="sim-card bg-white p-6 text-center text-sm text-[#6A5A6C]">
          Tidak ada episode yang cocok dengan filter saat ini.
        </div>
      ) : (
        <div className="space-y-6">
          {visibleArcs.map((arc) => (
            <div key={arc.arcNumber} className="sim-card overflow-hidden bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DFE5] bg-[#FAF8F6] px-5 py-3.5">
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-wide text-wrapper-coral-dark">
                    Arc {arc.arcNumber} · {arc.episodes.length} Episode
                  </span>
                  <h3 className="font-display text-lg font-bold text-plum-ink">{arc.title}</h3>
                </div>
                <span className="rounded-full border border-[#E6DFE5] bg-white px-3 py-1 text-xs font-semibold text-[#5B4C5D]">
                  {arc.windowLabel}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#EFEAEF] text-[11px] uppercase tracking-wide text-[#6A5A6C]">
                      <th scope="col" className="px-4 py-2.5 font-bold">Ep</th>
                      <th scope="col" className="px-4 py-2.5 font-bold">Monster / Fokus</th>
                      <th scope="col" className="px-4 py-2.5 font-bold">Arketipe &amp; Gula</th>
                      <th scope="col" className="px-4 py-2.5 font-bold">Smart Swap</th>
                      <th scope="col" className="px-4 py-2.5 font-bold">Tier</th>
                      <th scope="col" className="px-4 py-2.5 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2ECEF]">
                    {arc.episodes.map((ep) => {
                      const stageStyle = STAGE_STYLES[ep.status];
                      return (
                        <tr key={ep.epNumber} className="hover:bg-[#FAF8F6]/80">
                          <td className="whitespace-nowrap px-4 py-3 font-display font-bold tabular-nums text-plum-ink">
                            {ep.epCode}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-plum-ink">{ep.monsterTitle}</p>
                            <p className="mt-0.5 text-[11px] text-[#6A5A6C]">{ep.scaryOutput}</p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-plum-ink">{ep.archetype}</p>
                            <p className="mt-0.5 text-[11px] font-semibold tabular-nums text-[#5B4C5D]">
                              {ep.sugarEstimate}
                            </p>
                          </td>
                          <td className="max-w-[220px] px-4 py-3 text-xs text-[#4A3B4C]">
                            {ep.smartSwap}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                ep.priority === "S-Tier"
                                  ? "bg-amber-50 text-amber-900 border border-amber-200"
                                  : "bg-[#FAF8F6] text-[#5B4C5D] border border-[#E6DFE5]"
                              }`}
                            >
                              {ep.priority === "S-Tier" && (
                                <Sparkle size={11} weight="fill" aria-hidden="true" className="text-amber-600" />
                              )}
                              <span>{ep.priority}</span>
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${stageStyle.classes}`}
                            >
                              {stageStyle.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
