"use client";

import { useState } from "react";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import ImageBox from "../components/ImageBox";
import StatusBadge from "../components/StatusBadge";

type Room = { id: number; name: string; capacity: number; price: number; features: string[]; status: string };

const initial: Room[] = [
  { id: 1, name: "Royal Private Room", capacity: 12, price: 60, features: ["Karaoke", "Projector", "Air-con"], status: "Available" },
  { id: 2, name: "Lotus Room", capacity: 8, price: 40, features: ["Round table", "Air-con"], status: "Reserved" },
  { id: 3, name: "Mekong View Suite", capacity: 20, price: 100, features: ["River view", "Stage", "Sound system"], status: "Available" },
  { id: 4, name: "Garden Pavilion", capacity: 16, price: 80, features: ["Outdoor", "Fans", "Lighting"], status: "Occupied" },
];

const statuses = ["Available", "Reserved", "Occupied"];

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>(initial);

  function cycle(id: number) {
    setRooms(rooms.map((r) => (r.id === id ? { ...r, status: statuses[(statuses.indexOf(r.status) + 1) % statuses.length] } : r)));
  }
  function add() {
    setRooms([...rooms, { id: Date.now(), name: `New Room ${rooms.length + 1}`, capacity: 10, price: 50, features: ["Air-con"], status: "Available" }]);
  }

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Rooms" subtitle="Private rooms and floor spaces for group bookings." actionLabel="Add room" onAction={add} />

      <div className="grid gap-5 md:grid-cols-2">
        {rooms.map((r, i) => (
          <div key={r.id} style={{ animationDelay: `${i * 90}ms` }} className="animate-rise overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <ImageBox alt={r.name} className="h-40" />
            <div className="p-6">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <Icon name="rooms" className="h-5 w-5" />
                </span>
                <h3 className="text-2xl font-bold [font-family:var(--font-display),Georgia,serif]">{r.name}</h3>
              </div>
              <StatusBadge status={r.status} />
            </div>
            <div className="mb-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-stone-500">Capacity</p>
                <p className="text-lg font-semibold">{r.capacity} guests</p>
              </div>
              <div>
                <p className="text-stone-500">Price</p>
                <p className="text-lg font-mono font-extrabold text-orange-800">${r.price}/hour</p>
              </div>
            </div>
            <div className="mb-5 flex flex-wrap gap-2">
              {r.features.map((f) => (
                <span key={f} className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700">{f}</span>
              ))}
            </div>
            <div className="flex gap-2 border-t border-stone-100 pt-4">
              <button onClick={() => cycle(r.id)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-50">Change status</button>
              <button onClick={() => setRooms(rooms.filter((x) => x.id !== r.id))} className="ml-auto rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600" aria-label="Delete room">
                <Icon name="trash" className="h-4 w-4" />
              </button>
            </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
