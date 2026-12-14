"use client";

import { useState } from "react";
import Drawer, { Field, inputClass } from "../components/Drawer";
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
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function cycle(id: number) {
    setTables(tables.map((t) => (t.id === id ? { ...t, status: statuses[(statuses.indexOf(t.status) + 1) % statuses.length] } : t)));
  }
  function openAdd() {
    setEditingId(null);
    setForm({ name: `T-${String(tables.length + 1).padStart(2, "0")}`, seats: "4", area: areas[0], status: "Available" });
    setOpen(true);
  }
  function openEdit(t: Table) {
    setEditingId(t.id);
    setForm({ name: t.name, seats: String(t.seats), area: t.area, status: t.status });
    setOpen(true);
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name?.trim()) return;
    const data = { name: form.name.trim(), seats: Number(form.seats) || 1, area: form.area, status: form.status };
    if (editingId !== null) setTables(tables.map((t) => (t.id === editingId ? { ...t, ...data } : t)));
    else setTables([...tables, { id: Date.now(), ...data }]);
    setOpen(false);
  }

  const visible = tables.filter((t) => area === "All" || t.area === area);
  const count = (s: string) => tables.filter((t) => t.status === s).length;

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Tables" subtitle="Floor tables customers can book. Click a status to change it, or edit a table." actionLabel="Add table" onAction={openAdd} />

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
          <div key={t.id} style={{ animationDelay: `${i * 60}ms` }} className="animate-rise group relative rounded-xl border border-orange-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-md">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-2xl font-bold [font-family:var(--font-display),Georgia,serif]">{t.name}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Icon name="tables" className="h-4 w-4" />
              </span>
            </div>
            <p className="text-sm text-stone-500">{t.area}</p>
            <p className="mb-4 text-sm text-stone-500">{t.seats} seats</p>
            <button onClick={() => cycle(t.id)} title="Click to change status" aria-label={`Change status of ${t.name}`}>
              <StatusBadge status={t.status} />
            </button>
            <div className="absolute bottom-3 right-3 flex gap-1 opacity-0 transition group-hover:opacity-100">
              <button onClick={() => openEdit(t)} aria-label={`Edit ${t.name}`} className="rounded-lg p-2 text-stone-400 hover:bg-orange-50 hover:text-orange-700">
                <Icon name="edit" className="h-4 w-4" />
              </button>
              <button onClick={() => setTables(tables.filter((x) => x.id !== t.id))} aria-label={`Delete ${t.name}`} className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600">
                <Icon name="trash" className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <Drawer title={editingId !== null ? "Edit table" : "Add table"} subtitle={editingId !== null ? "Update the details, then save." : "Fill in the details below."} submitLabel={editingId !== null ? "Save changes" : "Add table"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Table name">
            <input value={form.name ?? ""} onChange={set("name")} placeholder="T-09" className={inputClass} />
          </Field>
          <Field label="Seats">
            <input value={form.seats ?? ""} onChange={set("seats")} type="number" min="1" className={inputClass} />
          </Field>
          <Field label="Area">
            <select value={form.area ?? areas[0]} onChange={set("area")} className={inputClass}>
              {areas.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select value={form.status ?? "Available"} onChange={set("status")} className={inputClass}>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
        </Drawer>
      )}
    </main>
  );
}
