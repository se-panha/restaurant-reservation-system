"use client";

import { useState } from "react";
import Drawer, { Field, inputClass } from "../components/Drawer";
import { useCanManage } from "../components/AuthProvider";
import Icon from "../components/Icon";
import ImageBox, { photos } from "../components/ImageBox";
import PageHeader from "../components/PageHeader";

type Category = { id: number; name: string; description: string; dishes: number; image: string };

const emoji: Record<string, string> = { Khmer: "🍲", Western: "🍕", Chinese: "🥟", "Drinks & Desserts": "🍹" };

const initial: Category[] = [
  { id: 1, name: "Khmer", description: "Traditional Cambodian recipes passed through generations", dishes: 6, image: photos.amok },
  { id: 2, name: "Western", description: "Woodfired pizza, pasta and grilled steaks", dishes: 6, image: photos.pizza },
  { id: 3, name: "Chinese", description: "Delicate dim sum, roasted meats and noodles", dishes: 6, image: photos.dimsum },
  { id: 4, name: "Drinks & Desserts", description: "Tropical blends, sticky rice and Khmer coffee", dishes: 6, image: photos.mango },
];

export default function CategoriesPage() {
  const canManage = useCanManage();
  const [items, setItems] = useState<Category[]>(initial);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function openAdd() {
    setEditingId(null);
    setForm({ name: "", description: "", image: "" });
    setOpen(true);
  }
  function openEdit(c: Category) {
    setEditingId(c.id);
    setForm({ name: c.name, description: c.description, image: c.image });
    setOpen(true);
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name?.trim()) return;
    const data = { name: form.name.trim(), description: (form.description ?? "").trim(), image: (form.image ?? "").trim() };
    if (editingId !== null) setItems(items.map((c) => (c.id === editingId ? { ...c, ...data } : c)));
    else setItems([...items, { id: Date.now(), dishes: 0, ...data }]);
    setOpen(false);
  }

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Categories" subtitle="Menu collections shown on the mobile app home screen." actionLabel={canManage ? "Add category" : undefined} onAction={openAdd} />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((c, i) => (
          <div key={c.id} style={{ animationDelay: `${i * 80}ms` }} className="animate-rise group overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="relative">
              <ImageBox src={c.image} alt={c.name} className="h-36" />
              {canManage && (<div className="absolute right-2 top-2 flex gap-1 opacity-0 transition group-hover:opacity-100">
                <button onClick={() => openEdit(c)} aria-label={`Edit ${c.name}`} className="rounded-lg bg-white/90 p-1.5 text-stone-500 shadow hover:text-orange-700">
                  <Icon name="edit" className="h-4 w-4" />
                </button>
                <button onClick={() => setItems(items.filter((x) => x.id !== c.id))} aria-label={`Delete ${c.name}`} className="rounded-lg bg-white/90 p-1.5 text-stone-500 shadow hover:text-red-600">
                  <Icon name="trash" className="h-4 w-4" />
                </button>
              </div>)}
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold [font-family:var(--font-display),Georgia,serif]">{emoji[c.name] ?? "🍽️"} {c.name}</h3>
              <p className="mt-1 line-clamp-2 min-h-10 text-sm text-stone-500">{c.description}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-wider text-orange-700">{c.dishes} dishes</p>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <Drawer title={editingId !== null ? "Edit category" : "Add category"} subtitle={editingId !== null ? "Update the details, then save." : "Fill in the details below."} submitLabel={editingId !== null ? "Save changes" : "Add category"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Category name">
            <input value={form.name ?? ""} onChange={set("name")} placeholder="Khmer" className={inputClass} />
          </Field>
          <Field label="Description">
            <textarea value={form.description ?? ""} onChange={set("description")} rows={3} className={inputClass} />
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
