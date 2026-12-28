"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Table, ChartLineUp, Sparkle } from "@phosphor-icons/react";
import type { VelocityPoint } from "@/lib/mission-control/types";

interface VelocityChartProps {
  data: VelocityPoint[];
}

const SERIES = [
  { key: "youtube" as const, label: "YouTube Shorts", color: "#E75B62", dash: undefined, styleNote: "Garis penuh" },
  { key: "tiktok" as const, label: "TikTok", color: "#7EC499", dash: "3 4", styleNote: "Titik-titik" },
  { key: "instagram" as const, label: "Instagram", color: "#F6B0B0", dash: "7 4", styleNote: "Putus-putus" },
  { key: "web" as const, label: "Website", color: "#DA934B", dash: "11 4", styleNote: "Putus panjang" },
];

export function VelocityChart({ data }: VelocityChartProps) {
  const [showTable, setShowTable] = useState(false);
  const anomalyPoint = data.find((d) => Boolean(d.anomalyLabel));

  return (
    <section
      aria-labelledby="velocity-chart-heading"
      className="rounded-[22px] border-2 border-monster-plum bg-[#3B1E3E] p-5 shadow-[0_3px_0_#140815]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="velocity-chart-heading" className="font-display text-xl font-bold text-canvas-cream">
            Kecepatan Views &amp; Interaksi Lintas Platform
          </h2>
          <p className="mt-0.5 text-xs font-medium text-sugar-cream/80">
            Setiap platform dibedakan dengan warna dan pola garis berbeda (solid, putus-putus, titik).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          aria-pressed={showTable}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-monster-plum bg-plum-ink px-3 py-1.5 text-xs font-bold text-canvas-cream transition hover:border-mint-glow"
        >
          {showTable ? (
            <>
              <ChartLineUp size={15} weight="bold" aria-hidden="true" />
              <span>Lihat Grafik</span>
            </>
          ) : (
            <>
              <Table size={15} weight="bold" aria-hidden="true" />
              <span>Lihat Tabel Data</span>
            </>
          )}
        </button>
      </div>

      {/* Anomaly Callout Banner (Accessible persistent text, not hover-only) */}
      {anomalyPoint && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-caramel-drip/60 bg-caramel-drip/15 px-3 py-2 text-xs font-bold text-sugar-cream">
          <Sparkle size={15} weight="fill" aria-hidden="true" className="text-caramel-drip" />
          <span>
            Deteksi Lonjakan ({anomalyPoint.bucket}): {anomalyPoint.anomalyLabel}
          </span>
        </div>
      )}

      {/* Legend with Explicit Line-Style Labels */}
      <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-canvas-cream/90">
        {SERIES.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2 rounded-lg bg-plum-ink/70 px-2.5 py-1">
            <svg width="24" height="6" aria-hidden="true">
              <line
                x1="0"
                y1="3"
                x2="24"
                y2="3"
                stroke={s.color}
                strokeWidth="3"
                strokeDasharray={s.dash}
              />
            </svg>
            <span>{s.label}</span>
            <span className="text-[10px] text-sugar-cream/65">({s.styleNote})</span>
          </span>
        ))}
      </div>

      {showTable ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-monster-plum bg-plum-ink/60">
          <table className="w-full min-w-[460px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-monster-plum text-sugar-cream/85">
                <th scope="col" className="px-3.5 py-2.5 font-bold">Periode</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">YouTube</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">TikTok</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">Instagram</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">Website</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-monster-plum/50 tabular-nums text-canvas-cream">
              {data.map((row) => (
                <tr key={row.bucket}>
                  <th scope="row" className="px-3.5 py-2 font-bold">
                    {row.bucket}
                    {row.anomalyLabel && (
                      <span className="ml-2 rounded bg-caramel-drip px-1.5 py-0.5 text-[10px] text-plum-ink">
                        Lonjakan
                      </span>
                    )}
                  </th>
                  <td className="px-3.5 py-2">{row.youtube.toLocaleString("id-ID")}</td>
                  <td className="px-3.5 py-2">{row.tiktok.toLocaleString("id-ID")}</td>
                  <td className="px-3.5 py-2">{row.instagram.toLocaleString("id-ID")}</td>
                  <td className="px-3.5 py-2">{row.web.toLocaleString("id-ID")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 h-[270px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 14, left: -12, bottom: 0 }}>
              <CartesianGrid stroke="#6D4467" strokeOpacity={0.35} strokeDasharray="3 3" />
              <XAxis
                dataKey="bucket"
                stroke="#FCEBD1"
                tick={{ fill: "#FCEBD1", fontSize: 12 }}
                tickLine={false}
              />
              <YAxis
                stroke="#FCEBD1"
                tick={{ fill: "#FCEBD1", fontSize: 11 }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#241126",
                  border: "2px solid #7EC499",
                  borderRadius: "14px",
                  color: "#FEFDF9",
                  fontSize: "12px",
                }}
              />
              {SERIES.map((s) => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={3}
                  strokeDasharray={s.dash}
                  dot={{ r: 4, fill: s.color, stroke: "#311832", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "#FEFDF9", stroke: s.color, strokeWidth: 3 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
