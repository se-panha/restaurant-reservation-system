"use client";

import { useState } from "react";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";

const emoji: Record<string, string> = { Khmer: "🍲", Western: "🍕", Chinese: "🥟", "Drinks & Desserts": "🍹" };
const IMG = "https://restaurant-app-alpha-two.vercel.app/assets/images/";

type Category = { id: number; name: string; description: string; dishes: number; image: string };

const initial: Category[] = [
  { id: 1, name: "Khmer", description: "Traditional Cambodian recipes passed through generations", dishes: 6, image: IMG + "hero_fish_amok_1791008494075.jpg" },
  { id: 2, name: "Western", description: "Woodfired pizza, pasta and grilled steaks", dishes: 6, image: IMG + "food_woodfired_pizza_1791008525159.jpg" },
  { id: 3, name: "Chinese", description: "Delicate dim sum, roasted meats and noodles", dishes: 6, image: IMG + "food_dim_sum_1791008539070.jpg" },
  { id: 4, name: "Drinks & Desserts", description: "Tropical blends, sticky rice and Khmer coffee", dishes: 6, image: IMG + "food_mango_sticky_rice_1791012871422.jpg" },
];

export default function CategoriesPage() {
  const [items, setItems] = useState<Category[]>(initial);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setItems([...items, { id: Date.now(), name: name.trim(), description: description.trim(), dishes: 0, image: "" }]);
    setName("");
    setDescription("");
    setAdding(false);
  }

  const input =
    "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20";

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Categories" subtitle="Menu collections shown on the mobile app home screen." actionLabel="Add category" onAction={() => setAdding(true)} />

      {adding && (
        <form onSubmit={add} className="mb-6 flex flex-wrap gap-3 rounded-xl border border-orange-100 bg-white p-4 shadow-sm">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Category name" className={`${input} max-w-xs flex-1`} />
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" className={`${input} min-w-64 flex-[2]`} />
          <button type="submit" className="rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 px-4 py-2 text-sm font-medium text-white hover:brightness-110">Save</button>
          <button type="button" onClick={() => setAdding(false)} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-50">Cancel</button>
        </form>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((c, i) => (
          <div key={c.id} style={{ animationDelay: `${i * 80}ms` }} className="animate-rise group overflow-hidden transition hover:-translate-y-1 rounded-xl hover:shadow-md border border-orange-100 bg-white shadow-sm">
            <div className="relative h-36 bg-orange-50">
              {c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-orange-300">
                  <Icon name="categories" className="h-10 w-10" />
                </div>
              )}
              <button
                onClick={() => setItems(items.filter((i) => i.id !== c.id))}
                aria-label={`Delete ${c.name}`}
                className="absolute right-2 top-2 rounded-lg bg-white/90 p-1.5 text-stone-500 opacity-0 shadow transition hover:text-red-600 group-hover:opacity-100"
              >
                <Icon name="trash" className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold [font-family:var(--font-display),Georgia,serif]">{emoji[c.name] ?? "🍽️"} {c.name}</h3>
              <p className="mt-1 line-clamp-2 min-h-10 text-sm text-stone-500">{c.description}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-wider text-orange-700">{c.dishes} dishes</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
