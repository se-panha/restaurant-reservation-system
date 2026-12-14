"use client";

import { useState } from "react";

export function LineChart({
  labels,
  values,
  format = (n: number) => String(n),
}: {
  labels: string[];
  values: number[];
  format?: (n: number) => string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 250, L = 52, R = 14, T = 16, B = 30;
  const max = (Math.max(...values, 1)) * 1.12;
  const n = values.length;
  const x = (i: number) => L + (n === 1 ? 0 : (i * (W - L - R)) / (n - 1));
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const line = values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(v)}`).join(" ");
  const area = `${line} L${x(n - 1)},${H - B} L${x(0)},${H - B} Z`;
  const step = Math.ceil(n / 8);
  const slot = n === 1 ? W : (W - L - R) / (n - 1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Revenue chart" onMouseLeave={() => setHover(null)}>
      <defs>
        <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ea580c" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((k) => {
        const v = (max / 4) * k;
        return (
          <g key={k}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#e7e5e4" strokeDasharray={k === 0 ? "0" : "3 4"} />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#a8a29e">{format(Math.round(v))}</text>
          </g>
        );
      })}
      <path d={area} fill="url(#revFill)" />
      <path d={line} fill="none" stroke="#c2410c" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {labels.map((lb, i) =>
        i % step === 0 ? (
          <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#a8a29e">{lb}</text>
        ) : null,
      )}
      {values.map((_, i) => (
        <rect key={i} x={x(i) - slot / 2} y={T} width={slot} height={H - T - B} fill="transparent" onMouseEnter={() => setHover(i)} />
      ))}
      {hover !== null && (
        <g pointerEvents="none">
          <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke="#c2410c" strokeOpacity="0.4" strokeDasharray="3 3" />
          <circle cx={x(hover)} cy={y(values[hover])} r="5" fill="#fff" stroke="#c2410c" strokeWidth="2.5" />
          <g transform={`translate(${Math.min(Math.max(x(hover) - 45, L), W - R - 90)}, ${Math.max(y(values[hover]) - 46, 2)})`}>
            <rect width="90" height="38" rx="8" fill="#1c1917" />
            <text x="45" y="16" textAnchor="middle" fontSize="11" fill="#d6d3d1">{labels[hover]}</text>
            <text x="45" y="31" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{format(values[hover])}</text>
          </g>
        </g>
      )}
    </svg>
  );
}

export function BarChart({ labels, values }: { labels: string[]; values: number[] }) {
  const max = Math.max(...values, 1);
  const top = values.indexOf(max);
  return (
    <div>
      <div className="flex h-44 items-end gap-2">
        {values.map((v, i) => (
          <div key={labels[i]} className="group relative flex h-full flex-1 items-end">
            <div
              className={`w-full rounded-t-lg transition-all duration-700 ${i === top ? "bg-gradient-to-t from-orange-700 to-orange-500" : "bg-orange-200 group-hover:bg-orange-300"}`}
              style={{ height: `${(v / max) * 100}%` }}
            />
            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-stone-900 px-1.5 py-0.5 text-[11px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
              {v}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        {labels.map((l) => (
          <span key={l} className="flex-1 text-center text-[11px] text-stone-400">{l}</span>
        ))}
      </div>
    </div>
  );
}
