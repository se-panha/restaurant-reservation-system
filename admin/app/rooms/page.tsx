"use client";

import { useState } from "react";
import Drawer, { Field, inputClass } from "../components/Drawer";
import { useCanManage } from "../components/AuthProvider";
import Icon from "../components/Icon";
import ImageBox from "../components/ImageBox";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Room = { id: number; name: string; capacity: number; price: number; features: string[]; status: string; image: string };

const statuses = ["Available", "Reserved", "Occupied"];

const initial: Room[] = [
  { id: 1, name: "Royal Private Room", capacity: 12, price: 60, features: ["Karaoke", "Projector", "Air-con"], status: "Available", image: "" },
  { id: 2, name: "Lotus Room", capacity: 8, price: 40, features: ["Round table", "Air-con"], status: "Reserved", image: "" },
  { id: 3, name: "Mekong View Suite", capacity: 20, price: 100, features: ["River view", "Stage", "Sound system"], status: "Available", image: "" },
  { id: 4, name: "Garden Pavilion", capacity: 16, price: 80, features: ["Outdoor", "Fans", "Lighting"], status: "Occupied", image: "" },
];

export default function RoomsPage() {
  const canManage = useCanManage();
  const [rooms, setRooms] = useState<Room[]>(initial);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function cycle(id: number) {
    setRooms(rooms.map((r) => (r.id === id ? { ...r, status: statuses[(statuses.indexOf(r.status) + 1) % statuses.length] } : r)));
  }
  function openAdd() {
    setEditingId(null);
    setForm({ name: "", capacity: "10", price: "50", features: "", status: "Available", image: "" });
    setOpen(true);
  }
  function openEdit(r: Room) {
    setEditingId(r.id);
    setForm({ name: r.name, capacity: String(r.capacity), price: String(r.price), features: r.features.join(", "), status: r.status, image: r.image });
    setOpen(true);
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name?.trim()) return;
    const data = {
      name: form.name.trim(),
      capacity: Number(form.capacity) || 1,
      price: Number(form.price) || 0,
      features: (form.features ?? "").split(",").map((f) => f.trim()).filter(Boolean),
      status: form.status,
      image: (form.image ?? "").trim(),
    };
    if (editingId !== null) setRooms(rooms.map((r) => (r.id === editingId ? { ...r, ...data } : r)));
    else setRooms([...rooms, { id: Date.now(), ...data }]);
    setOpen(false);
  }

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Rooms" subtitle="Private rooms and floor spaces for group bookings." actionLabel={canManage ? "Add room" : undefined} onAction={openAdd} />

      <div className="grid gap-5 md:grid-cols-2">
        {rooms.map((r, i) => (
          <div key={r.id} style={{ animationDelay: `${i * 90}ms` }} className="animate-rise overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <ImageBox src={r.image} alt={r.name} className="h-40" />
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
                  <p className="font-mono text-lg font-extrabold text-orange-800">${r.price}/hour</p>
                </div>
              </div>
              <div className="mb-5 flex flex-wrap gap-2">
                {r.features.map((f) => (
                  <span key={f} className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700">{f}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t border-stone-100 pt-4">
                <button onClick={() => cycle(r.id)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-50">Change status</button>
                {canManage && (<>
                <button onClick={() => openEdit(r)} className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-orange-50 hover:text-orange-700">
                  <Icon name="edit" className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button onClick={() => setRooms(rooms.filter((x) => x.id !== r.id))} className="ml-auto rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600" aria-label="Delete room">
                  <Icon name="trash" className="h-4 w-4" />
                </button>
                </>)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <Drawer title={editingId !== null ? "Edit room" : "Add room"} subtitle={editingId !== null ? "Update the details, then save." : "Fill in the details below."} submitLabel={editingId !== null ? "Save changes" : "Add room"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Room name">
            <input value={form.name ?? ""} onChange={set("name")} placeholder="Royal Private Room" className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Capacity (guests)">
              <input value={form.capacity ?? ""} onChange={set("capacity")} type="number" min="1" className={inputClass} />
            </Field>
            <Field label="Price (USD / hour)">
              <input value={form.price ?? ""} onChange={set("price")} type="number" min="0" step="0.01" className={inputClass} />
            </Field>
          </div>
          <Field label="Features (separate with commas)">
            <input value={form.features ?? ""} onChange={set("features")} placeholder="Karaoke, Projector, Air-con" className={inputClass} />
          </Field>
          <Field label="Status">
            <select value={form.status ?? "Available"} onChange={set("status")} className={inputClass}>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Image URL">
            <input value={form.image ?? ""} onChange={set("image")} placeholder="https://..." className={inputClass} />
          </Field>
          {form.image && <ImageBox src={form.image} alt="Preview" className="h-32 rounded-lg" />}
        </Drawer>
      )}
    </main>
  );
}
