"use client";

import { useState } from "react";
import { BarChart, LineChart } from "../components/Charts";
import CountUp from "../components/CountUp";
import Icon from "../components/Icon";
import ImageBox, { photos } from "../components/ImageBox";

type Range = "today" | "7d" | "30d";

const ranges: { key: Range; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
];

function series(range: Range) {
  if (range === "today") {
    const labels = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
    return { labels, values: [40, 85, 210, 320, 180, 95, 60, 140, 260, 380, 310, 150, 70], growth: 8.4 };
  }
  if (range === "7d") {
    return { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], values: [820, 910, 780, 1050, 1420, 1860, 1640], growth: 12.1 };
  }
  const labels = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);
  const values = labels.map((_, i) => Math.round(800 + 350 * Math.sin(i / 2.3) + (i % 7 >= 5 ? 450 : 0) + i * 8));
  return { labels, values, growth: 6.7 };
}

const share = [
  { name: "Khmer", pct: 38, bar: "bg-orange-600" },
  { name: "Western", pct: 24, bar: "bg-amber-500" },
  { name: "Chinese", pct: 22, bar: "bg-rose-500" },
  { name: "Drinks & Desserts", pct: 16, bar: "bg-emerald-500" },
];

const topDishes = [
  { name: "Royal Fish Amok", base: 64, price: 8.0, image: photos.amok },
  { name: "Kampot Pepper Beef Lok Lak", base: 51, price: 9.5, image: photos.loklak },
  { name: "Imperial Dim Sum Basket", base: 43, price: 8.5, image: photos.dimsum },
  { name: "Wood-Fired Pizza", base: 38, price: 11.5, image: photos.pizza },
  { name: "Royal Mango Sticky Rice", base: 33, price: 5.5, image: photos.mango },
];

const hours = ["11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"];
const hourValues = [18, 34, 41, 22, 12, 15, 27, 46, 58, 49, 30];

export default function ReportsPage() {
  const [range, setRange] = useState<Range>("7d");
  const { labels, values, growth } = series(range);

  const revenue = values.reduce((a, b) => a + b, 0);
  const orders = Math.round(revenue / 26.5);
  const avg = revenue / orders;
  const bookings = Math.round(orders * 0.42);
  const factor = range === "today" ? 0.15 : range === "7d" ? 1 : 4.2;

  const kpis = [
    { label: "Revenue", node: <CountUp value={revenue} prefix="$" />, icon: "dollar", change: `+${growth}%` },
    { label: "Orders", node: <CountUp value={orders} />, icon: "orders", change: `+${(growth - 1.8).toFixed(1)}%` },
    { label: "Average order", node: <>${avg.toFixed(2)}</>, icon: "chart", change: "+2.3%" },
    { label: "Reservations", node: <CountUp value={bookings} />, icon: "reservations", change: `+${(growth - 4).toFixed(1)}%` },
  ];

  function exportCsv() {
    const rows = ["Period,Revenue (USD)", ...labels.map((l, i) => `${l},${values[i]}`)];
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `revenue-report-${range}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight [font-family:var(--font-display),Georgia,serif]">Reports</h1>
          <p className="mt-1 text-sm text-stone-500">Sales, orders and bookings at a glance.</p>
        </div>
        <div className="no-print flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-orange-100 bg-white p-0.5">
            {ranges.map((r) => (
              <button
                key={r.key}
                onClick={() => setRange(r.key)}
                className={`rounded px-3 py-1.5 text-sm font-medium transition ${range === r.key ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm font-medium shadow-sm hover:bg-stone-50">
            <Icon name="download" className="h-4 w-4" />
            Export CSV
          </button>
          <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm font-medium shadow-sm hover:bg-stone-50">
            <Icon name="printer" className="h-4 w-4" />
            Print
          </button>
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <div key={k.label} style={{ animationDelay: `${i * 80}ms` }} className="animate-rise rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-stone-500">{k.label}</p>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Icon name={k.icon} className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums" key={`${range}-${k.label}`}>{k.node}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-stone-500">
              <Icon name="trend" className="h-3.5 w-3.5 text-emerald-600" />
              <span className="font-medium text-emerald-600">{k.change}</span> vs previous period
            </p>
          </div>
        ))}
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-orange-100 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-semibold">Revenue</h2>
            <span className="text-xs text-stone-500">Hover the chart for details</span>
          </div>
          <LineChart key={range} labels={labels} values={values} format={(n) => `$${n.toLocaleString("en-US")}`} />
        </section>

        <section className="rounded-xl border border-orange-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-semibold">Sales by category</h2>
          <div className="space-y-4">
            {share.map((c) => (
              <div key={c.name}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium">{c.name}</span>
                  <span className="font-mono font-bold text-orange-800">{c.pct}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-stone-100">
                  <div className={`h-full rounded-full ${c.bar} transition-all duration-700`} style={{ width: `${c.pct}%` }} />
                </div>
                <p className="mt-1 text-xs text-stone-500">${Math.round((revenue * c.pct) / 100).toLocaleString("en-US")}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-orange-100 bg-white p-6 shadow-sm">
          <h2 className="mb-1 font-semibold">Peak hours</h2>
          <p className="mb-6 text-xs text-stone-500">Orders per hour, average day</p>
          <BarChart labels={hours} values={hourValues} />
        </section>

        <section className="rounded-xl border border-orange-100 bg-white shadow-sm lg:col-span-2">
          <div className="border-b border-orange-100 px-6 py-4">
            <h2 className="font-semibold">Best-selling dishes</h2>
          </div>
          <ul className="divide-y divide-stone-100">
            {topDishes.map((d, i) => {
              const sold = Math.max(1, Math.round(d.base * factor));
              return (
                <li key={d.name} className="flex items-center gap-4 px-6 py-3 transition hover:bg-orange-50/40">
                  <span className="w-5 text-center font-mono text-sm font-bold text-stone-400">{i + 1}</span>
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                    <ImageBox src={d.image} alt={d.name} className="h-12" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{d.name}</p>
                    <p className="text-xs text-stone-500">{sold} sold</p>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-orange-800">${(sold * d.price).toLocaleString("en-US", { maximumFractionDigits: 0 })}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
