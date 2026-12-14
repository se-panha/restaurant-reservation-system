"use client";

import { useState } from "react";
import CountUp from "../components/CountUp";
import Drawer, { Field, inputClass } from "../components/Drawer";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Order = { id: string; customer: string; items: string; total: number; place: string; time: string; status: string };

const statuses = ["Pending", "Served", "Cancelled"];

const initial: Order[] = [
  { id: "#1042", customer: "Sokha", items: "Royal Fish Amok x2, Iced Coffee", total: 18.75, place: "Table T-03", time: "18:42", status: "Pending" },
  { id: "#1041", customer: "Dara", items: "Beef Lok Lak, Mango Sticky Rice", total: 15.0, place: "Table T-07", time: "18:30", status: "Pending" },
  { id: "#1040", customer: "Chenda", items: "Peking Duck, Dim Sum Basket", total: 27.0, place: "Royal Private Room", time: "18:12", status: "Pending" },
  { id: "#1039", customer: "Vuthy", items: "Margherita Pizza", total: 11.5, place: "Table T-05", time: "17:50", status: "Served" },
  { id: "#1038", customer: "Sreyleak", items: "Kampot Crab, Coconut x2", total: 20.0, place: "Table T-04", time: "17:20", status: "Served" },
  { id: "#1037", customer: "Rithy", items: "Truffle Pasta", total: 13.0, place: "Table T-01", time: "17:05", status: "Cancelled" },
];

const places = ["Table T-01", "Table T-02", "Table T-03", "Table T-04", "Table T-05", "Table T-06", "Table T-07", "Royal Private Room", "Garden Room"];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initial);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function setStatus(id: string, status: string) {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
  }
  function openAdd() {
    setEditingId(null);
    setForm({ customer: "", items: "", total: "", place: places[0], status: "Pending" });
    setOpen(true);
  }
  function openEdit(o: Order) {
    setEditingId(o.id);
    setForm({ customer: o.customer, items: o.items, total: String(o.total), place: o.place, status: o.status });
    setOpen(true);
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.items?.trim()) return;
    const data = { customer: (form.customer ?? "").trim() || "Walk-in", items: form.items.trim(), total: Number(form.total) || 0, place: form.place ?? places[0], status: form.status ?? "Pending" };
    if (editingId) setOrders(orders.map((o) => (o.id === editingId ? { ...o, ...data } : o)));
    else {
      const next = Math.max(...orders.map((o) => Number(o.id.slice(1)))) + 1;
      setOrders([{ id: `#${next}`, time: new Date().toTimeString().slice(0, 5), ...data }, ...orders]);
    }
    setOpen(false);
  }

  const visible = orders.filter((o) => filter === "All" || o.status === filter);
  const revenue = orders.filter((o) => o.status === "Served").reduce((n, o) => n + o.total, 0);

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Orders" subtitle="Take new orders and mark them served." actionLabel="New order" onAction={openAdd} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Pending", value: orders.filter((o) => o.status === "Pending").length, color: "text-amber-600", icon: "clock", money: false },
          { label: "Served", value: orders.filter((o) => o.status === "Served").length, color: "text-emerald-600", icon: "check", money: false },
          { label: "Cancelled", value: orders.filter((o) => o.status === "Cancelled").length, color: "text-stone-500", icon: "close", money: false },
          { label: "Revenue (served)", value: revenue, color: "text-orange-700", icon: "dollar", money: true },
        ].map((s, i) => (
          <div key={s.label} style={{ animationDelay: `${i * 70}ms` }} className="animate-rise rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <div className={`flex items-center gap-2 text-sm font-medium ${s.color}`}>
              <Icon name={s.icon} className="h-4 w-4" /> {s.label}
            </div>
            <p className={`mt-2 text-3xl font-semibold tabular-nums ${s.money ? "font-mono text-orange-800" : ""}`}>
              {s.money ? `$${s.value.toFixed(2)}` : <CountUp value={s.value} />}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-5 inline-flex rounded-lg border border-orange-100 bg-white p-0.5">
        {["All", ...statuses].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${filter === f ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((o, i) => (
          <div key={o.id} style={{ animationDelay: `${i * 60}ms` }} className={`animate-rise group overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${o.status === "Cancelled" ? "opacity-70" : ""}`}>
            <div className={`h-1.5 ${o.status === "Pending" ? "bg-amber-500" : o.status === "Served" ? "bg-emerald-500" : "bg-stone-300"}`} />
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-2xl font-bold [font-family:var(--font-display),Georgia,serif]">{o.id}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-stone-500"><Icon name="clock" className="h-3 w-3" />{o.time} · {o.customer}</p>
                </div>
                <StatusBadge status={o.status} />
              </div>
              <p className="mt-3 min-h-10 text-sm text-stone-600">{o.items}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-stone-50 px-2.5 py-1 text-xs text-stone-600">
                <Icon name={o.place.includes("Room") ? "rooms" : "tables"} className="h-3.5 w-3.5 text-stone-400" />{o.place}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
                <span className="font-mono text-lg font-extrabold tabular-nums text-orange-800">${o.total.toFixed(2)}</span>
                <div className="flex items-center gap-1">
                  {o.status === "Pending" && (
                    <>
                      <button onClick={() => setStatus(o.id, "Served")} className="rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110">Mark served</button>
                      <button onClick={() => setStatus(o.id, "Cancelled")} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium hover:bg-stone-50">Cancel</button>
                    </>
                  )}
                  {o.status !== "Pending" && (
                    <button onClick={() => setStatus(o.id, "Pending")} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium hover:bg-stone-50">Reopen</button>
                  )}
                  <button onClick={() => openEdit(o)} aria-label={`Edit ${o.id}`} className="rounded-lg p-2 text-stone-400 opacity-0 transition hover:bg-orange-50 hover:text-orange-700 group-hover:opacity-100"><Icon name="edit" className="h-4 w-4" /></button>
                  <button onClick={() => setOrders(orders.filter((x) => x.id !== o.id))} aria-label={`Delete ${o.id}`} className="rounded-lg p-2 text-stone-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"><Icon name="trash" className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {visible.length === 0 && <p className="rounded-xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500">No orders found.</p>}

      {open && (
        <Drawer title={editingId ? "Edit order" : "New order"} subtitle="Write the dishes the guest ordered." submitLabel={editingId ? "Save changes" : "Create order"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Customer"><input value={form.customer ?? ""} onChange={set("customer")} placeholder="Sokha (leave empty for walk-in)" className={inputClass} /></Field>
          <Field label="Items"><textarea value={form.items ?? ""} onChange={set("items")} rows={3} placeholder="Royal Fish Amok x2, Iced Coffee" className={inputClass} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Total ($)"><input value={form.total ?? ""} onChange={set("total")} type="number" step="0.01" min={0} placeholder="18.75" className={inputClass} /></Field>
            <Field label="Status"><select value={form.status ?? "Pending"} onChange={set("status")} className={inputClass}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></Field>
          </div>
          <Field label="Table / Room"><select value={form.place ?? places[0]} onChange={set("place")} className={inputClass}>{places.map((p) => <option key={p}>{p}</option>)}</select></Field>
        </Drawer>
      )}
    </main>
  );
}
