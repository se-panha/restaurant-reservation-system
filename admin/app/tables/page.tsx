"use client";

import { useState } from "react";
import Drawer, { Field, inputClass } from "../components/Drawer";
import { useCanManage } from "../components/AuthProvider";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";

type Table = { id: number; name: string; seats: number; area: string; status: string };

const areas = ["Main Hall", "Garden Veranda", "Riverside Window"];
const statuses = ["Available", "Reserved", "Occupied"];

const look: Record<string, { body: string; chair: string; label: string }> = {
  Available: { body: "border-emerald-400 bg-emerald-50 text-emerald-800", chair: "bg-emerald-300", label: "bg-emerald-500" },
  Reserved: { body: "border-amber-400 bg-amber-50 text-amber-800", chair: "bg-amber-300", label: "bg-amber-500" },
  Occupied: { body: "border-rose-400 bg-rose-50 text-rose-800", chair: "bg-rose-300", label: "bg-rose-500" },
};

const initial: Table[] = [
  { id: 1, name: "T-01", seats: 2, area: "Main Hall", status: "Available" },
  { id: 2, name: "T-02", seats: 2, area: "Main Hall", status: "Occupied" },
  { id: 3, name: "T-03", seats: 4, area: "Main Hall", status: "Reserved" },
  { id: 9, name: "T-09", seats: 6, area: "Main Hall", status: "Available" },
  { id: 4, name: "T-04", seats: 4, area: "Garden Veranda", status: "Available" },
  { id: 5, name: "T-05", seats: 6, area: "Garden Veranda", status: "Occupied" },
  { id: 10, name: "T-10", seats: 4, area: "Garden Veranda", status: "Available" },
  { id: 6, name: "T-06", seats: 4, area: "Riverside Window", status: "Available" },
  { id: 7, name: "T-07", seats: 2, area: "Riverside Window", status: "Reserved" },
  { id: 8, name: "T-08", seats: 8, area: "Riverside Window", status: "Available" },
];

function PlanTable({ table }: { table: Table }) {
  const c = look[table.status];
  const top = Math.ceil(table.seats / 2);
  const bottom = Math.floor(table.seats / 2);
  const width = Math.max(76, top * 30 + 4);
  const chair = (side: "t" | "b", i: number) => (
    <span key={`${side}${i}`} className={`h-2.5 w-6 ${side === "t" ? "rounded-t-md" : "rounded-b-md"} ${c.chair}`} />
  );
  return (
    <div className="flex flex-col items-center gap-1" style={{ width }}>
      <div className="flex gap-1.5">{Array.from({ length: top }).map((_, i) => chair("t", i))}</div>
      <div className={`flex h-14 w-full flex-col items-center justify-center rounded-lg border-2 shadow-sm transition ${c.body}`}>
        <span className="text-base font-bold leading-none [font-family:var(--font-display),Georgia,serif]">{table.name}</span>
        <span className="mt-0.5 text-[11px] font-medium">{table.seats} seats</span>
      </div>
      <div className="flex gap-1.5">{Array.from({ length: bottom }).map((_, i) => chair("b", i))}</div>
    </div>
  );
}

const zoneStyle: Record<string, string> = {
  "Main Hall": "border-stone-300 bg-stone-50/80 lg:col-span-3",
  "Garden Veranda": "border-dashed border-emerald-400 bg-emerald-50/50 lg:col-span-2",
  "Riverside Window": "border-sky-300 bg-sky-50/50 lg:col-span-5",
};

export default function TablesPage() {
  const canManage = useCanManage();
  const [tables, setTables] = useState<Table[]>(initial);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"cards" | "plan">("cards");
  const [areaFilter, setAreaFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function cycle(id: number) {
    setTables(tables.map((t) => (t.id === id ? { ...t, status: statuses[(statuses.indexOf(t.status) + 1) % statuses.length] } : t)));
  }
  function setStatus(id: number, status: string) {
    setTables(tables.map((t) => (t.id === id ? { ...t, status } : t)));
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

  const count = (s: string) => tables.filter((t) => t.status === s).length;
  const totalSeats = tables.reduce((n, t) => n + t.seats, 0);
  const shown = tables.filter((t) => (areaFilter === "All" || t.area === areaFilter) && (statusFilter === "All" || t.status === statusFilter));
  const shownAreas = areas.filter((a) => areaFilter === "All" || a === areaFilter);

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Tables" subtitle="Floor plan of the restaurant. Click a table to change its status." actionLabel={canManage ? "Add table" : undefined} onAction={openAdd} />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statuses.map((s) => (
          <div key={s} className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-medium text-stone-500">
              <span className={`h-2.5 w-2.5 rounded-full ${look[s].label}`} />
              {s}
            </div>
            <p className="mt-2 text-3xl font-semibold tabular-nums">{count(s)}</p>
          </div>
        ))}
        <div className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-stone-500">
            <Icon name="tables" className="h-4 w-4" />
            Total capacity
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums">{totalSeats} <span className="text-base font-normal text-stone-500">seats</span></p>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-orange-100 bg-orange-50/50 p-0.5">
            {["All", ...areas].map((a) => (
              <button key={a} onClick={() => setAreaFilter(a)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${areaFilter === a ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}>
                {a}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-lg border border-orange-100 bg-white p-0.5">
            {["All", ...statuses].map((st) => (
              <button key={st} onClick={() => setStatusFilter(st)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${statusFilter === st ? "bg-stone-900 text-white shadow-sm" : "text-stone-600 hover:text-stone-900"}`}>
                {st}
              </button>
            ))}
          </div>
        </div>
        <div className="inline-flex rounded-lg border border-orange-100 bg-white p-0.5">
          <button onClick={() => setView("cards")} className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition ${view === "cards" ? "bg-orange-100 text-orange-800" : "text-stone-500 hover:text-stone-900"}`}>
            <Icon name="grid" className="h-4 w-4" />
            Cards
          </button>
          <button onClick={() => setView("plan")} className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition ${view === "plan" ? "bg-orange-100 text-orange-800" : "text-stone-500 hover:text-stone-900"}`}>
            <Icon name="tables" className="h-4 w-4" />
            Floor plan
          </button>
        </div>
      </div>

      {view === "cards" && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((t, i) => (
            <div key={t.id} style={{ animationDelay: `${i * 50}ms` }} className="animate-rise group overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className={`h-1.5 ${look[t.status].label}`} />
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-3xl font-bold leading-none [font-family:var(--font-display),Georgia,serif]">{t.name}</h3>
                    <p className="mt-1.5 text-sm text-stone-500">{t.area}</p>
                  </div>
                  <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700">{t.seats} seats</span>
                </div>

                <div className="mt-4 flex min-h-5 flex-wrap items-center gap-1 text-stone-400">
                  {Array.from({ length: Math.min(t.seats, 8) }).map((_, k) => (
                    <Icon key={k} name="user" className="h-4 w-4" />
                  ))}
                  {t.seats > 8 && <span className="text-xs font-medium">+{t.seats - 8}</span>}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-stone-100 p-1">
                  {statuses.map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatus(t.id, st)}
                      className={`rounded-md py-1.5 text-xs font-semibold transition ${
                        t.status === st ? `bg-white shadow-sm ${st === "Available" ? "text-emerald-700" : st === "Reserved" ? "text-amber-700" : "text-rose-700"}` : "text-stone-500 hover:text-stone-900"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                {canManage && (<div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs">
                  <button onClick={() => openEdit(t)} className="inline-flex items-center gap-1.5 font-medium text-stone-600 hover:text-orange-700">
                    <Icon name="edit" className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button onClick={() => setTables(tables.filter((x) => x.id !== t.id))} className="inline-flex items-center gap-1.5 font-medium text-stone-400 hover:text-red-600">
                    <Icon name="trash" className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>)}
              </div>
            </div>
          ))}
          {shown.length === 0 && <p className="col-span-full py-16 text-center text-stone-500">No tables match these filters.</p>}
        </div>
      )}

      {view === "plan" && (
        <div
          className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
          style={{ backgroundImage: "radial-gradient(#e7e5e4 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        >
          <div className="mb-5 grid grid-cols-3 gap-3 text-center text-xs font-semibold uppercase tracking-wider">
            <div className="rounded-lg bg-stone-200 py-2.5 text-stone-500">Kitchen</div>
            <div className="rounded-lg bg-stone-200 py-2.5 text-stone-500">Bar counter</div>
            <div className="rounded-lg bg-orange-100 py-2.5 text-orange-700">Entrance</div>
          </div>

          <div className="grid gap-5 lg:grid-cols-5">
            {shownAreas.map((a) => {
              const list = tables.filter((t) => t.area === a && (statusFilter === "All" || t.status === statusFilter));
              const all = tables.filter((t) => t.area === a);
              const free = all.filter((t) => t.status === "Available").length;
              return (
                <section key={a} className={`overflow-hidden rounded-xl border-2 ${zoneStyle[a] ?? "border-stone-300 lg:col-span-5"}`}>
                  <div className="flex items-center justify-between px-5 pt-4">
                    <h2 className="text-2xl font-bold tracking-tight [font-family:var(--font-display),Georgia,serif]">{a}</h2>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-700 shadow-sm">{free}/{all.length} available</span>
                  </div>
                  <div className="flex flex-wrap items-end justify-center gap-x-10 gap-y-8 px-5 py-8">
                    {list.map((t) => (
                      <div key={t.id} className="group relative">
                        <button onClick={() => cycle(t.id)} title={`${t.status} - click to change`} aria-label={`${t.name}: ${t.status}. Click to change status`} className="block transition hover:scale-105">
                          <PlanTable table={t} />
                        </button>
                        {canManage && (<div className="absolute -right-3 -top-3 flex gap-0.5 opacity-0 transition group-hover:opacity-100">
                          <button onClick={() => openEdit(t)} aria-label={`Edit ${t.name}`} className="rounded-lg bg-white p-1.5 text-stone-500 shadow hover:text-orange-700">
                            <Icon name="edit" className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => setTables(tables.filter((x) => x.id !== t.id))} aria-label={`Delete ${t.name}`} className="rounded-lg bg-white p-1.5 text-stone-500 shadow hover:text-red-600">
                            <Icon name="trash" className="h-3.5 w-3.5" />
                          </button>
                        </div>)}
                      </div>
                    ))}
                    {list.length === 0 && <p className="text-sm text-stone-500">No tables to show here.</p>}
                  </div>
                  {a === "Riverside Window" && (
                    <div className="bg-gradient-to-r from-sky-200 via-sky-100 to-sky-200 py-2 text-center text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">
                      Windows · River view
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-stone-200 pt-4 text-sm text-stone-600">
            {statuses.map((st) => (
              <span key={st} className="inline-flex items-center gap-2">
                <span className={`h-3 w-3 rounded ${look[st].label}`} />
                {st}
              </span>
            ))}
            <span className="ml-auto text-xs text-stone-400">Click a table to change its status</span>
          </div>
        </div>
      )}

      {open && (
        <Drawer title={editingId !== null ? "Edit table" : "Add table"} subtitle={editingId !== null ? "Update the details, then save." : "Fill in the details below."} submitLabel={editingId !== null ? "Save changes" : "Add table"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Table name">
            <input value={form.name ?? ""} onChange={set("name")} placeholder="T-11" className={inputClass} />
          </Field>
          <Field label="Seats">
            <input value={form.seats ?? ""} onChange={set("seats")} type="number" min="1" max="12" className={inputClass} />
          </Field>
          <Field label="Area">
            <select value={form.area ?? areas[0]} onChange={set("area")} className={inputClass}>
              {areas.map((x) => (
                <option key={x}>{x}</option>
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
