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
  { key: "youtube" as const, label: "YouTube Shorts", color: "#B93840", dash: undefined, styleNote: "Garis penuh" },
  { key: "tiktok" as const, label: "TikTok", color: "#2D182E", dash: "3 4", styleNote: "Titik-titik" },
  { key: "instagram" as const, label: "Instagram", color: "#8B5CF6", dash: "7 4", styleNote: "Putus-putus" },
  { key: "web" as const, label: "Website", color: "#15803D", dash: "11 4", styleNote: "Putus panjang" },
];

export function VelocityChart({ data }: VelocityChartProps) {
  const [showTable, setShowTable] = useState(false);
  const anomalyPoint = data.find((d) => Boolean(d.anomalyLabel));

  return (
    <section
      aria-labelledby="velocity-chart-heading"
      className="rounded-2xl border border-[#E6DFE5] bg-white p-5 shadow-xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="velocity-chart-heading" className="font-display text-lg font-bold text-[#2D182E]">
            Tren Views &amp; Interaksi Lintas Platform
          </h2>
          <p className="mt-0.5 text-xs text-[#6A5A6C]">
            Dibedakan dengan warna dan pola garis (solid, putus-putus, titik) agar mudah dibaca.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          aria-pressed={showTable}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DDD4DC] bg-[#FAF8F6] px-3 py-1.5 text-xs font-semibold text-[#2D182E] transition hover:bg-[#F2ECEF]"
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

      {anomalyPoint && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
          <Sparkle size={14} weight="fill" aria-hidden="true" className="text-amber-600" />
          <span>
            Lonjakan terdeteksi ({anomalyPoint.bucket}): {anomalyPoint.anomalyLabel}
          </span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-medium text-[#4A3B4C]">
        {SERIES.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2 rounded-lg bg-[#FAF8F6] px-2.5 py-1">
            <svg width="22" height="6" aria-hidden="true">
              <line
                x1="0"
                y1="3"
                x2="22"
                y2="3"
                stroke={s.color}
                strokeWidth="2.5"
                strokeDasharray={s.dash}
              />
            </svg>
            <span className="font-semibold text-[#2D182E]">{s.label}</span>
            <span className="text-[11px] text-[#6A5A6C]">({s.styleNote})</span>
          </span>
        ))}
      </div>

      {showTable ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E6DFE5]">
          <table className="w-full min-w-[460px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E6DFE5] bg-[#FAF8F6] text-[#5B4C5D]">
                <th scope="col" className="px-3.5 py-2.5 font-bold">Periode</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">YouTube</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">TikTok</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">Instagram</th>
                <th scope="col" className="px-3.5 py-2.5 font-bold">Website</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAEF] tabular-nums text-[#2D182E]">
              {data.map((row) => (
                <tr key={row.bucket} className="hover:bg-[#FAF8F6]">
                  <th scope="row" className="px-3.5 py-2.5 font-semibold">
                    {row.bucket}
                    {row.anomalyLabel && (
                      <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                        Lonjakan
                      </span>
                    )}
                  </th>
                  <td className="px-3.5 py-2.5">{row.youtube.toLocaleString("id-ID")}</td>
                  <td className="px-3.5 py-2.5">{row.tiktok.toLocaleString("id-ID")}</td>
                  <td className="px-3.5 py-2.5">{row.instagram.toLocaleString("id-ID")}</td>
                  <td className="px-3.5 py-2.5">{row.web.toLocaleString("id-ID")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 h-[265px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 14, left: -12, bottom: 0 }}>
              <CartesianGrid stroke="#EFEAEF" strokeDasharray="3 3" />
              <XAxis
                dataKey="bucket"
                stroke="#6A5A6C"
                tick={{ fill: "#6A5A6C", fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: "#E6DFE5" }}
              />
              <YAxis
                stroke="#6A5A6C"
                tick={{ fill: "#6A5A6C", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #DDD4DC",
                  borderRadius: "12px",
                  boxShadow: "0 8px 20px rgba(45, 24, 46, 0.08)",
                  color: "#2D182E",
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
                  strokeWidth={2.5}
                  strokeDasharray={s.dash}
                  dot={{ r: 3.5, fill: s.color, stroke: "#FFFFFF", strokeWidth: 2 }}
                  activeDot={{ r: 5.5, fill: s.color, stroke: "#FFFFFF", strokeWidth: 2 }}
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
