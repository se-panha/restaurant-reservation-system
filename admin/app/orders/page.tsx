"use client";

import { useState } from "react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Order = { id: string; customer: string; items: string; total: number; place: string; status: string };

const flow = ["Pending", "Preparing", "Ready", "Served"];

const initial: Order[] = [
  { id: "#1042", customer: "Sokha", items: "Royal Fish Amok x2, Iced Coffee", total: 18.75, place: "Table T-03", status: "Preparing" },
  { id: "#1041", customer: "Dara", items: "Beef Lok Lak, Mango Sticky Rice", total: 15.0, place: "Table T-07", status: "Ready" },
  { id: "#1040", customer: "Chenda", items: "Peking Duck, Dim Sum Basket", total: 27.0, place: "Royal Private Room", status: "Pending" },
  { id: "#1039", customer: "Vuthy", items: "Margherita Pizza", total: 11.5, place: "Table T-05", status: "Served" },
  { id: "#1038", customer: "Sreyleak", items: "Kampot Crab, Coconut x2", total: 20.0, place: "Table T-04", status: "Served" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initial);
  const [filter, setFilter] = useState("All");

  function advance(id: string) {
    setOrders(orders.map((o) => (o.id === id && o.status !== "Served" ? { ...o, status: flow[flow.indexOf(o.status) + 1] } : o)));
  }

  const visible = orders.filter((o) => filter === "All" || o.status === filter);
  const nextLabel: Record<string, string> = { Pending: "Start preparing", Preparing: "Mark ready", Ready: "Mark served" };

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Orders" subtitle="Track food orders from the kitchen to the table." />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {flow.map((s) => (
          <div key={s} className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <StatusBadge status={s} />
            <p className="mt-3 text-3xl font-semibold tabular-nums">{orders.filter((o) => o.status === s).length}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-orange-100 bg-white shadow-sm">
        <div className="border-b border-orange-100 p-4">
          <div className="inline-flex rounded-lg border border-orange-100 bg-orange-50/50 p-0.5">
            {["All", ...flow].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${filter === f ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-orange-50/40 text-xs uppercase tracking-wider text-stone-500">
            <tr className="border-b border-orange-100">
              <th className="px-5 py-3 font-medium">Order</th>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">Items</th>
              <th className="px-5 py-3 font-medium">Table / Room</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium">Total</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {visible.map((o) => (
              <tr key={o.id} className="transition hover:bg-orange-50/40">
                <td className="px-5 py-3.5 font-medium">{o.id}</td>
                <td className="px-5 py-3.5">{o.customer}</td>
                <td className="max-w-xs px-5 py-3.5 text-stone-600">{o.items}</td>
                <td className="px-5 py-3.5 text-stone-600">{o.place}</td>
                <td className="px-5 py-3.5"><StatusBadge status={o.status} /></td>
                <td className="px-5 py-3.5 text-right font-mono font-extrabold tabular-nums text-orange-800">${o.total.toFixed(2)}</td>
                <td className="px-5 py-3.5 text-right">
                  {o.status !== "Served" && (
                    <button onClick={() => advance(o.id)} className="rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110">
                      {nextLabel[o.status]}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
