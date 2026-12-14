"use client";

import { useState } from "react";
import CountUp from "../components/CountUp";
import Drawer, { Field, inputClass } from "../components/Drawer";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Reservation = { id: string; guest: string; phone: string; date: string; time: string; guests: number; place: string; note: string; status: string };

const initial: Reservation[] = [
  { id: "R-2031", guest: "Sokha Chan", phone: "012 345 678", date: "Dec 14", time: "18:30", guests: 4, place: "Table T-03", note: "Birthday dinner", status: "Pending" },
  { id: "R-2030", guest: "Dara Kim", phone: "096 222 111", date: "Dec 14", time: "19:00", guests: 2, place: "Table T-07", note: "", status: "Confirmed" },
  { id: "R-2029", guest: "Chenda Sok", phone: "077 888 999", date: "Dec 15", time: "12:30", guests: 12, place: "Royal Private Room", note: "Company lunch, needs projector", status: "Pending" },
  { id: "R-2028", guest: "Vuthy Lim", phone: "010 456 789", date: "Dec 15", time: "20:00", guests: 6, place: "Table T-05", note: "", status: "Confirmed" },
  { id: "R-2027", guest: "Sreyleak Pen", phone: "015 777 333", date: "Dec 16", time: "18:00", guests: 3, place: "Table T-04", note: "", status: "Cancelled" },
];

const places = ["Table T-01", "Table T-02", "Table T-03", "Table T-04", "Table T-05", "Table T-06", "Table T-07", "Royal Private Room", "Garden Room"];
const statuses = ["Pending", "Confirmed", "Cancelled"];
const accent: Record<string, string> = { Pending: "bg-amber-100 text-amber-700", Confirmed: "bg-emerald-100 text-emerald-700", Cancelled: "bg-stone-200 text-stone-600" };

export default function ReservationsPage() {
  const [items, setItems] = useState<Reservation[]>(initial);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function setStatus(id: string, status: string) {
    setItems(items.map((r) => (r.id === id ? { ...r, status } : r)));
  }
  function openAdd() {
    setEditingId(null);
    setForm({ guest: "", phone: "", date: "Dec 14", time: "18:00", guests: "2", place: places[0], note: "", status: "Pending" });
    setOpen(true);
  }
  function openEdit(r: Reservation) {
    setEditingId(r.id);
    setForm({ guest: r.guest, phone: r.phone, date: r.date, time: r.time, guests: String(r.guests), place: r.place, note: r.note, status: r.status });
    setOpen(true);
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.guest?.trim()) return;
    const data = { guest: form.guest.trim(), phone: form.phone ?? "", date: form.date ?? "", time: form.time ?? "", guests: Math.max(1, Number(form.guests) || 1), place: form.place ?? places[0], note: form.note ?? "", status: form.status ?? "Pending" };
    if (editingId) setItems(items.map((r) => (r.id === editingId ? { ...r, ...data } : r)));
    else setItems([{ id: `R-${2032 + items.length - initial.length + 0 + Math.floor(Math.random() * 1000)}`, ...data }, ...items]);
    setOpen(false);
  }

  const visible = items.filter(
    (r) => (filter === "All" || r.status === filter) && (r.guest + r.id + r.place).toLowerCase().includes(query.toLowerCase())
  );
  const upcomingGuests = items.filter((r) => r.status !== "Cancelled").reduce((n, r) => n + r.guests, 0);

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Reservations" subtitle="Review, confirm and create table and room bookings." actionLabel="New reservation" onAction={openAdd} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Pending", value: items.filter((r) => r.status === "Pending").length, color: "text-amber-600", icon: "clock" },
          { label: "Confirmed", value: items.filter((r) => r.status === "Confirmed").length, color: "text-emerald-600", icon: "check" },
          { label: "Cancelled", value: items.filter((r) => r.status === "Cancelled").length, color: "text-stone-500", icon: "close" },
          { label: "Expected guests", value: upcomingGuests, color: "text-orange-700", icon: "users" },
        ].map((s, i) => (
          <div key={s.label} style={{ animationDelay: `${i * 70}ms` }} className="animate-rise rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <div className={`flex items-center gap-2 text-sm font-medium ${s.color}`}>
              <Icon name={s.icon} className="h-4 w-4" /> {s.label}
            </div>
            <p className="mt-2 text-3xl font-semibold tabular-nums"><CountUp value={s.value} /></p>
          </div>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-orange-100 bg-white p-0.5">
          {["All", ...statuses].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${filter === f ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-72">
          <Icon name="search" className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search guest, ID or table" className="w-full rounded-lg border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {visible.map((r, i) => (
          <div key={r.id} style={{ animationDelay: `${i * 60}ms` }} className="animate-rise group overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex">
              <div className={`flex w-24 shrink-0 flex-col items-center justify-center ${accent[r.status]}`}>
                <span className="text-xs font-semibold uppercase tracking-wider">{r.date.split(" ")[0]}</span>
                <span className="text-3xl font-bold leading-none [font-family:var(--font-display),Georgia,serif]">{r.date.split(" ")[1]}</span>
                <span className="mt-2 flex items-center gap-1 text-xs font-semibold"><Icon name="clock" className="h-3 w-3" />{r.time}</span>
              </div>
              <div className="min-w-0 flex-1 p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-lg font-bold [font-family:var(--font-display),Georgia,serif]">{r.guest}</p>
                    <p className="text-xs text-stone-500">{r.id} · {r.phone}</p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-600">
                  <span className="inline-flex items-center gap-1.5"><Icon name="users" className="h-4 w-4 text-stone-400" />{r.guests} guests</span>
                  <span className="inline-flex items-center gap-1.5"><Icon name={r.place.includes("Room") ? "rooms" : "tables"} className="h-4 w-4 text-stone-400" />{r.place}</span>
                </div>
                {r.note && <p className="mt-2 rounded-lg bg-stone-50 px-3 py-1.5 text-xs text-stone-500">{r.note}</p>}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-2">
                    {r.status === "Pending" && (
                      <>
                        <button onClick={() => setStatus(r.id, "Confirmed")} className="rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110">Confirm</button>
                        <button onClick={() => setStatus(r.id, "Cancelled")} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium hover:bg-stone-50">Decline</button>
                      </>
                    )}
                    {r.status === "Confirmed" && (
                      <button onClick={() => setStatus(r.id, "Cancelled")} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium hover:bg-stone-50">Cancel booking</button>
                    )}
                    {r.status === "Cancelled" && (
                      <button onClick={() => setStatus(r.id, "Pending")} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium hover:bg-stone-50">Reopen</button>
                    )}
                  </div>
                  <div className="flex opacity-0 transition group-hover:opacity-100">
                    <button onClick={() => openEdit(r)} aria-label={`Edit ${r.id}`} className="rounded-lg p-2 text-stone-400 hover:bg-orange-50 hover:text-orange-700"><Icon name="edit" className="h-4 w-4" /></button>
                    <button onClick={() => setItems(items.filter((x) => x.id !== r.id))} aria-label={`Delete ${r.id}`} className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"><Icon name="trash" className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {visible.length === 0 && <p className="rounded-xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500">No reservations found.</p>}

      {open && (
        <Drawer title={editingId ? "Edit reservation" : "New reservation"} subtitle="Phone or walk-in bookings can be added here." submitLabel={editingId ? "Save changes" : "Create reservation"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Guest name"><input value={form.guest ?? ""} onChange={set("guest")} placeholder="Sokha Chan" className={inputClass} /></Field>
          <Field label="Phone"><input value={form.phone ?? ""} onChange={set("phone")} placeholder="012 345 678" className={inputClass} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date"><input value={form.date ?? ""} onChange={set("date")} placeholder="Dec 14" className={inputClass} /></Field>
            <Field label="Time"><input value={form.time ?? ""} onChange={set("time")} type="time" className={inputClass} /></Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Guests"><input value={form.guests ?? ""} onChange={set("guests")} type="number" min={1} className={inputClass} /></Field>
            <Field label="Status">
              <select value={form.status ?? "Pending"} onChange={set("status")} className={inputClass}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
            </Field>
          </div>
          <Field label="Table / Room">
            <select value={form.place ?? places[0]} onChange={set("place")} className={inputClass}>{places.map((p) => <option key={p}>{p}</option>)}</select>
          </Field>
          <Field label="Note">
            <textarea value={form.note ?? ""} onChange={set("note")} rows={3} placeholder="Birthday, allergies, special request..." className={inputClass} />
          </Field>
        </Drawer>
      )}
    </main>
  );
}
