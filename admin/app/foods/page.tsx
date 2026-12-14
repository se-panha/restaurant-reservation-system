"use client";

import { useState } from "react";
import { useCanManage } from "../components/AuthProvider";
import Icon from "../components/Icon";

type Food = {
  id: number;
  name: string;
  nameKh: string;
  price: number;
  category: string;
  spice: number; // 0 = not spicy, 3 = very spicy
  prepMinutes: number;
  image: string;
};

const IMG = "https://restaurant-app-alpha-two.vercel.app/assets/images/";

const categories = ["Khmer", "Western", "Chinese", "Drinks & Desserts"];
const catEmoji: Record<string, string> = {
  All: "🌟",
  Khmer: "🍲",
  Western: "🍕",
  Chinese: "🥟",
  "Drinks & Desserts": "🍹",
};

const initialFoods: Food[] = [
  { id: 1, name: "Royal Fish Amok", nameKh: "អាម៉ុកត្រីបុរាណ", price: 8.0, category: "Khmer", spice: 2, prepMinutes: 20, image: IMG + "hero_fish_amok_1791008494075.jpg" },
  { id: 2, name: "Kampot Pepper Beef Lok Lak", nameKh: "ឡុកឡាក់សាច់គោម្រេចកំពត", price: 9.5, category: "Khmer", spice: 1, prepMinutes: 15, image: IMG + "food_beef_loklak_1791008513667.jpg" },
  { id: 3, name: "Wok-Fried Kampot Pepper Crab", nameKh: "ក្តាមឆាម្រេចខ្ចីកំពត", price: 14.0, category: "Khmer", spice: 2, prepMinutes: 18, image: IMG + "food_kampot_crab_1791012860768.jpg" },
  { id: 4, name: "Neapolitan Margherita Pizza", nameKh: "ភីហ្សាម៉ាហ្គារីតា", price: 11.5, category: "Western", spice: 0, prepMinutes: 15, image: IMG + "food_woodfired_pizza_1791008525159.jpg" },
  { id: 5, name: "Truffle Wild Mushroom Tagliatelle", nameKh: "", price: 13.5, category: "Western", spice: 0, prepMinutes: 15, image: IMG + "food_truffle_pasta_1791012882536.jpg" },
  { id: 6, name: "Imperial Dim Sum Basket", nameKh: "", price: 8.5, category: "Chinese", spice: 1, prepMinutes: 12, image: IMG + "food_dim_sum_1791008539070.jpg" },
  { id: 7, name: "Crispy Roasted Peking Duck", nameKh: "", price: 18.5, category: "Chinese", spice: 0, prepMinutes: 25, image: IMG + "food_peking_duck_1791012848187.jpg" },
  { id: 8, name: "Royal Mango Sticky Rice", nameKh: "", price: 5.5, category: "Drinks & Desserts", spice: 0, prepMinutes: 8, image: IMG + "food_mango_sticky_rice_1791012871422.jpg" },
  { id: 9, name: "Angkor Sunset Passion Cocktail", nameKh: "", price: 6.5, category: "Drinks & Desserts", spice: 0, prepMinutes: 6, image: IMG + "drinks_signature_cocktail_1791008552489.jpg" },
  { id: 10, name: "Phnom Penh Iced Milk Coffee", nameKh: "", price: 2.75, category: "Drinks & Desserts", spice: 0, prepMinutes: 5, image: "" },
];

export default function FoodsPage() {
  const canManage = useCanManage();
  const [foods, setFoods] = useState<Food[]>(initialFoods);
  const [name, setName] = useState("");
  const [nameKh, setNameKh] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [spice, setSpice] = useState("0");
  const [prepMinutes, setPrepMinutes] = useState("");
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  function resetForm() {
    setEditingId(null);
    setName("");
    setNameKh("");
    setPrice("");
    setCategory(categories[0]);
    setSpice("0");
    setPrepMinutes("");
    setImage("");
  }

  function openAdd() {
    resetForm();
    setShowForm(true);
  }

  function openEdit(f: Food) {
    setEditingId(f.id);
    setName(f.name);
    setNameKh(f.nameKh);
    setPrice(String(f.price));
    setCategory(f.category);
    setSpice(String(f.spice));
    setPrepMinutes(f.prepMinutes ? String(f.prepMinutes) : "");
    setImage(f.image);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    resetForm();
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !price) return;
    const data = {
      name: name.trim(),
      nameKh: nameKh.trim(),
      price: Number(price),
      category,
      spice: Number(spice),
      prepMinutes: Number(prepMinutes) || 0,
      image: image.trim(),
    };
    if (editingId !== null) {
      setFoods(foods.map((f) => (f.id === editingId ? { ...f, ...data } : f)));
    } else {
      setFoods([...foods, { id: Date.now(), ...data }]);
    }
    closeForm();
  }

  function handleDelete(id: number) {
    setFoods(foods.filter((food) => food.id !== id));
  }

  const input =
    "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20";

  const dot: Record<string, string> = {
    Khmer: "bg-orange-500",
    Western: "bg-sky-500",
    Chinese: "bg-rose-500",
    "Drinks & Desserts": "bg-emerald-500",
  };

  const visible = foods.filter(
    (f) =>
      (filter === "All" || f.category === filter) &&
      (f.name + f.nameKh).toLowerCase().includes(search.toLowerCase()),
  );
  const avg = foods.length ? foods.reduce((sum, f) => sum + f.price, 0) / foods.length : 0;
  const stats = [
    { label: "Total dishes", value: String(foods.length), icon: "foods" },
    { label: "Average price", value: `$${avg.toFixed(2)}`, icon: "dollar" },
    { label: "Categories", value: String(categories.length), icon: "categories" },
  ];

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight [font-family:var(--font-display),Georgia,serif]">Foods</h1>
          <p className="mt-1 text-sm text-stone-500">Manage the dishes shown in the mobile app.</p>
        </div>
        {canManage && (
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-orange-200 transition hover:brightness-110"
        >
          <Icon name="plus" className="h-4 w-4" />
          Add dish
        </button>
        )}
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((st, i) => (
          <div key={st.label} style={{ animationDelay: `${i * 90}ms` }} className="animate-rise rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-stone-500">{st.label}</p>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-orange-600"><Icon name={st.icon} className="h-4 w-4" /></span>
            </div>
            <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{st.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-orange-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 p-4">
          <div className="relative w-72">
            <Icon name="search" className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes"
              className={`${input} pl-9`}
            />
          </div>
          <div className="inline-flex rounded-lg border border-orange-100 bg-orange-50/50 p-0.5">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded px-3 py-1.5 text-sm font-medium transition ${
                  filter === c ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"
                }`}
              >
                {catEmoji[c]} {c}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full text-left text-sm">
          <thead className="text-xs font-medium uppercase tracking-wider text-stone-500">
            <tr className="border-b border-stone-200 bg-orange-50/40">
              <th className="px-5 py-3 font-medium">Dish</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 text-right font-medium">Price</th>
              <th className="px-5 py-3 font-medium">Spice</th>
              <th className="px-5 py-3 font-medium">Prep time</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {visible.map((food, i) => (
              <tr key={food.id} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }} className="animate-rise group transition hover:bg-orange-50/40">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-orange-50 text-orange-600">
                      {food.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={food.image} alt={food.name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-xl">{catEmoji[food.category] ?? "🍽️"}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-stone-900">{food.name}</p>
                      {food.nameKh && <p className="truncate text-xs text-stone-500">{food.nameKh}</p>}
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700">
                    {catEmoji[food.category]} {food.category}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right font-mono font-extrabold tabular-nums text-orange-800">${food.price.toFixed(2)}</td>
                <td className="px-5 py-3.5">
                  {food.spice ? <span className="text-sm">{"🌶️".repeat(food.spice)}</span> : <span className="text-stone-300">-</span>}
                </td>
                <td className="px-5 py-3.5 text-stone-600">
                  {food.prepMinutes ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="clock" className="h-4 w-4 text-stone-400" />
                      {food.prepMinutes} min
                    </span>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="px-5 py-3.5 text-right">
                  {canManage && (<>
                  <button
                    onClick={() => openEdit(food)}
                    aria-label={`Edit ${food.name}`}
                    className="rounded-lg p-2 text-stone-400 opacity-0 transition hover:bg-orange-50 hover:text-orange-700 group-hover:opacity-100"
                  >
                    <Icon name="edit" className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(food.id)}
                    aria-label={`Delete ${food.name}`}
                    className="rounded-lg p-2 text-stone-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
                  >
                    <Icon name="trash" className="h-4 w-4" />
                  </button>
                  </>)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visible.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-medium text-stone-900">No dishes found</p>
            <p className="mt-1 text-sm text-stone-500">Try a different search or filter.</p>
          </div>
        )}

        <div className="border-t border-stone-200 px-5 py-3 text-sm text-stone-500">
          Showing {visible.length} of {foods.length} dishes
        </div>
      </div>

      {showForm && (
        <div className="animate-fade fixed inset-0 z-50 flex justify-end bg-stone-950/40 backdrop-blur-[2px]" onClick={closeForm}>
          <form
            onSubmit={handleAdd}
            onClick={(e) => e.stopPropagation()}
            className="animate-slide-in flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold">{editingId !== null ? "Edit dish" : "Add dish"}</h2>
                <p className="text-sm text-stone-500">{editingId !== null ? "Update the details, then save." : "Fill in the details below."}</p>
              </div>
              <button type="button" onClick={closeForm} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-900">
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              <label className="block text-sm font-medium text-stone-700">
                Name (English)
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Royal Fish Amok" className={`${input} mt-1.5`} />
              </label>
              <label className="block text-sm font-medium text-stone-700">
                Name (Khmer)
                <input value={nameKh} onChange={(e) => setNameKh(e.target.value)} placeholder="អាម៉ុកត្រីបុរាណ" className={`${input} mt-1.5`} />
              </label>
              <label className="block text-sm font-medium text-stone-700">
                Image URL
                <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." className={`${input} mt-1.5`} />
                {image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={image} alt="Preview" className="mt-3 h-32 w-full rounded-xl object-cover" />
                )}
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="block text-sm font-medium text-stone-700">
                  Price (USD)
                  <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" step="0.01" min="0" placeholder="0.00" className={`${input} mt-1.5`} />
                </label>
                <label className="block text-sm font-medium text-stone-700">
                  Prep time (min)
                  <input value={prepMinutes} onChange={(e) => setPrepMinutes(e.target.value)} type="number" min="0" placeholder="15" className={`${input} mt-1.5`} />
                </label>
              </div>
              <label className="block text-sm font-medium text-stone-700">
                Category
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={`${input} mt-1.5`}>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium text-stone-700">
                Spice level
                <select value={spice} onChange={(e) => setSpice(e.target.value)} className={`${input} mt-1.5`}>
                  <option value="0">Not spicy</option>
                  <option value="1">Mild</option>
                  <option value="2">Medium</option>
                  <option value="3">Hot</option>
                </select>
              </label>
            </div>

            <div className="flex gap-3 border-t border-stone-200 bg-stone-50 px-6 py-4">
              <button type="button" onClick={closeForm} className="flex-1 rounded-lg border border-stone-300 bg-white py-2 text-sm font-medium text-stone-700 shadow-sm hover:bg-stone-50">
                Cancel
              </button>
              <button type="submit" className="flex-1 rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 py-2 text-sm font-medium text-white shadow-sm hover:brightness-110">
                {editingId !== null ? "Save changes" : "Save dish"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
