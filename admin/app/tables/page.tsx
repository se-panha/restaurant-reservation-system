"use client";

import { useState } from "react";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Table = { id: number; name: string; seats: number; area: string; status: string };

const areas = ["Main Hall", "Garden Veranda", "Riverside Window"];
const statuses = ["Available", "Reserved", "Occupied"];

const initial: Table[] = [
  { id: 1, name: "T-01", seats: 2, area: "Main Hall", status: "Available" },
  { id: 2, name: "T-02", seats: 2, area: "Main Hall", status: "Occupied" },
  { id: 3, name: "T-03", seats: 4, area: "Main Hall", status: "Reserved" },
  { id: 4, name: "T-04", seats: 4, area: "Garden Veranda", status: "Available" },
  { id: 5, name: "T-05", seats: 6, area: "Garden Veranda", status: "Occupied" },
  { id: 6, name: "T-06", seats: 4, area: "Riverside Window", status: "Available" },
  { id: 7, name: "T-07", seats: 2, area: "Riverside Window", status: "Reserved" },
  { id: 8, name: "T-08", seats: 8, area: "Riverside Window", status: "Available" },
];

export default function TablesPage() {
  const [tables, setTables] = useState<Table[]>(initial);
  const [area, setArea] = useState("All");

  function cycle(id: number) {
    setTables(tables.map((t) => (t.id === id ? { ...t, status: statuses[(statuses.indexOf(t.status) + 1) % statuses.length] } : t)));
  }
  function add() {
    const n = tables.length + 1;
    setTables([...tables, { id: Date.now(), name: `T-${String(n).padStart(2, "0")}`, seats: 4, area: areas[0], status: "Available" }]);
  }

  const visible = tables.filter((t) => area === "All" || t.area === area);
  const count = (s: string) => tables.filter((t) => t.status === s).length;

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Tables" subtitle="Floor tables customers can book. Click a table to change its status." actionLabel="Add table" onAction={add} />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {statuses.map((s) => (
          <div key={s} className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <StatusBadge status={s} />
            <p className="mt-3 text-3xl font-semibold tabular-nums">{count(s)}</p>
          </div>
        ))}
      </div>

      <div className="mb-5 inline-flex rounded-lg border border-orange-100 bg-orange-50/50 p-0.5">
        {["All", ...areas].map((a) => (
          <button key={a} onClick={() => setArea(a)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${area === a ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}>
            {a}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((t, i) => (
          <button key={t.id} onClick={() => cycle(t.id)} style={{ animationDelay: `${i * 60}ms` }} className="animate-rise group rounded-xl border border-orange-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-md">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-2xl font-bold [font-family:var(--font-display),Georgia,serif]">{t.name}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Icon name="tables" className="h-4 w-4" />
              </span>
            </div>
            <p className="text-sm text-stone-500">{t.area}</p>
            <p className="mb-4 text-sm text-stone-500">{t.seats} seats</p>
            <StatusBadge status={t.status} />
          </button>
        ))}
      </div>
    </main>
  );
}
