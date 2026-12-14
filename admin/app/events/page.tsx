"use client";

import { useState } from "react";
import Drawer, { Field, inputClass } from "../components/Drawer";
import EventBanner from "../components/EventBanner";
import { useCanManage } from "../components/AuthProvider";
import Icon from "../components/Icon";
import ImageBox, { photos } from "../components/ImageBox";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Event = { id: number; title: string; date: string; time: string; description: string; seats: number; price: number; status: string; image: string };

const statuses = ["Upcoming", "Active", "Cancelled"];

const initial: Event[] = [
  { id: 1, title: "Khmer Heritage Tasting Night", date: "Dec 20", time: "18:30", description: "Seven-course tasting menu of royal Khmer classics with live traditional music.", seats: 40, price: 35, status: "Upcoming", image: photos.amok },
  { id: 2, title: "New Year's Eve Gala Dinner", date: "Dec 31", time: "19:00", description: "Countdown dinner on the riverside veranda with a welcome cocktail.", seats: 80, price: 60, status: "Upcoming", image: photos.cocktail },
  { id: 3, title: "Weekend Dim Sum Brunch", date: "Every Sat", time: "10:00", description: "Unlimited handcrafted dim sum baskets and Khmer coffee.", seats: 30, price: 18, status: "Active", image: photos.dimsum },
];

export default function EventsPage() {
  const canManage = useCanManage();
  const [events, setEvents] = useState<Event[]>(initial);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function openAdd() {
    setEditingId(null);
    setForm({ title: "", date: "", time: "18:00", description: "", seats: "20", price: "25", status: "Upcoming", image: "" });
    setOpen(true);
  }
  function openEdit(ev: Event) {
    setEditingId(ev.id);
    setForm({ title: ev.title, date: ev.date, time: ev.time, description: ev.description, seats: String(ev.seats), price: String(ev.price), status: ev.status, image: ev.image });
    setOpen(true);
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title?.trim()) return;
    const data = {
      title: form.title.trim(),
      date: (form.date ?? "").trim() || "TBD",
      time: form.time ?? "",
      description: (form.description ?? "").trim(),
      seats: Number(form.seats) || 0,
      price: Number(form.price) || 0,
      status: form.status,
      image: (form.image ?? "").trim(),
    };
    if (editingId !== null) setEvents(events.map((x) => (x.id === editingId ? { ...x, ...data } : x)));
    else setEvents([...events, { id: Date.now(), ...data }]);
    setOpen(false);
  }

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Events" subtitle="Special dining events promoted in the mobile app." actionLabel={canManage ? "Add event" : undefined} onAction={openAdd} />

      <EventBanner events={events.filter((x) => x.status !== "Cancelled")} onEdit={canManage ? openEdit : undefined} />

      <h2 className="mb-4 text-lg font-semibold">All events</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {events.map((e, i) => (
          <div key={e.id} style={{ animationDelay: `${i * 100}ms` }} className="animate-rise flex flex-col overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <ImageBox src={e.image} alt={e.title} className="h-44" />
            <div className="flex flex-1 flex-col p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-orange-100 px-3 py-2 text-center text-orange-700">
                  <p className="text-sm font-semibold">{e.date}</p>
                  <p className="text-xs">{e.time}</p>
                </div>
                <StatusBadge status={e.status} />
              </div>
              <h3 className="text-2xl font-bold leading-tight [font-family:var(--font-display),Georgia,serif]">{e.title}</h3>
              <p className="mt-2 flex-1 text-sm text-stone-500">{e.description}</p>
              <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-sm">
                <span className="text-stone-600">{e.seats} seats</span>
                <span className="font-mono font-extrabold text-orange-800">${e.price} / person</span>
                {canManage && (<div className="flex">
                  <button onClick={() => openEdit(e)} className="rounded-lg p-2 text-stone-400 hover:bg-orange-50 hover:text-orange-700" aria-label="Edit event">
                    <Icon name="edit" className="h-4 w-4" />
                  </button>
                  <button onClick={() => setEvents(events.filter((x) => x.id !== e.id))} className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600" aria-label="Delete event">
                    <Icon name="trash" className="h-4 w-4" />
                  </button>
                </div>)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <Drawer title={editingId !== null ? "Edit event" : "Add event"} subtitle={editingId !== null ? "Update the details, then save." : "Fill in the details below."} submitLabel={editingId !== null ? "Save changes" : "Add event"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Event title">
            <input value={form.title ?? ""} onChange={set("title")} placeholder="Khmer Heritage Tasting Night" className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Date">
              <input value={form.date ?? ""} onChange={set("date")} placeholder="Dec 20" className={inputClass} />
            </Field>
            <Field label="Time">
              <input value={form.time ?? ""} onChange={set("time")} type="time" className={inputClass} />
            </Field>
          </div>
          <Field label="Description">
            <textarea value={form.description ?? ""} onChange={set("description")} rows={3} className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Seats">
              <input value={form.seats ?? ""} onChange={set("seats")} type="number" min="0" className={inputClass} />
            </Field>
            <Field label="Price (USD / person)">
              <input value={form.price ?? ""} onChange={set("price")} type="number" min="0" step="0.01" className={inputClass} />
            </Field>
          </div>
          <Field label="Status">
            <select value={form.status ?? "Upcoming"} onChange={set("status")} className={inputClass}>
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
