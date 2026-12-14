"use client";

import { useState } from "react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Reservation = { id: string; guest: string; phone: string; date: string; time: string; guests: number; place: string; status: string };

const initial: Reservation[] = [
  { id: "R-2031", guest: "Sokha Chan", phone: "012 345 678", date: "Dec 14", time: "18:30", guests: 4, place: "Table T-03", status: "Pending" },
  { id: "R-2030", guest: "Dara Kim", phone: "096 222 111", date: "Dec 14", time: "19:00", guests: 2, place: "Table T-07", status: "Confirmed" },
  { id: "R-2029", guest: "Chenda Sok", phone: "077 888 999", date: "Dec 15", time: "12:30", guests: 12, place: "Royal Private Room", status: "Pending" },
  { id: "R-2028", guest: "Vuthy Lim", phone: "010 456 789", date: "Dec 15", time: "20:00", guests: 6, place: "Table T-05", status: "Confirmed" },
  { id: "R-2027", guest: "Sreyleak Pen", phone: "015 777 333", date: "Dec 16", time: "18:00", guests: 3, place: "Table T-04", status: "Cancelled" },
];

export default function ReservationsPage() {
  const [items, setItems] = useState<Reservation[]>(initial);
  const [filter, setFilter] = useState("All");

  function setStatus(id: string, status: string) {
    setItems(items.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  const visible = items.filter((r) => filter === "All" || r.status === filter);

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Reservations" subtitle="Review and confirm table and room bookings." />

      <div className="rounded-xl border border-orange-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-orange-100 p-4">
          <div className="inline-flex rounded-lg border border-orange-100 bg-orange-50/50 p-0.5">
            {["All", "Pending", "Confirmed", "Cancelled"].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${filter === f ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}>
                {f}
              </button>
            ))}
          </div>
          <span className="text-sm text-stone-500">{visible.length} reservations</span>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-orange-50/40 text-xs uppercase tracking-wider text-stone-500">
            <tr className="border-b border-orange-100">
              <th className="px-5 py-3 font-medium">ID</th>
              <th className="px-5 py-3 font-medium">Guest</th>
              <th className="px-5 py-3 font-medium">Date &amp; time</th>
              <th className="px-5 py-3 font-medium">Guests</th>
              <th className="px-5 py-3 font-medium">Table / Room</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {visible.map((r) => (
              <tr key={r.id} className="transition hover:bg-orange-50/40">
                <td className="px-5 py-3.5 font-medium">{r.id}</td>
                <td className="px-5 py-3.5">
                  <p className="font-medium">{r.guest}</p>
                  <p className="text-xs text-stone-500">{r.phone}</p>
                </td>
                <td className="px-5 py-3.5 text-stone-600">{r.date}, {r.time}</td>
                <td className="px-5 py-3.5 tabular-nums">{r.guests}</td>
                <td className="px-5 py-3.5 text-stone-600">{r.place}</td>
                <td className="px-5 py-3.5"><StatusBadge status={r.status} /></td>
                <td className="px-5 py-3.5 text-right">
                  {r.status === "Pending" && (
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setStatus(r.id, "Confirmed")} className="rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110">Confirm</button>
                      <button onClick={() => setStatus(r.id, "Cancelled")} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium hover:bg-stone-50">Decline</button>
                    </div>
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
