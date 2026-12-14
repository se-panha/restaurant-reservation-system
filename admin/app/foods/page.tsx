"use client";

import { useState } from "react";

type Food = {
  id: number;
  name: string;
  nameKh: string;
  price: number;
  category: string;
  spice: number; // 0 = not spicy, 3 = very spicy
  prepMinutes: number;
};

const categories = ["Khmer", "Western", "Chinese", "Drinks & Desserts"];

const initialFoods: Food[] = [
  { id: 1, name: "Royal Fish Amok", nameKh: "អាម៉ុកត្រីបុរាណ", price: 8.0, category: "Khmer", spice: 2, prepMinutes: 20 },
  { id: 2, name: "Kampot Pepper Beef Lok Lak", nameKh: "ឡុកឡាក់សាច់គោម្រេចកំពត", price: 9.5, category: "Khmer", spice: 1, prepMinutes: 15 },
  { id: 3, name: "Neapolitan Margherita Pizza", nameKh: "ភីហ្សាម៉ាហ្គារីតា", price: 11.5, category: "Western", spice: 0, prepMinutes: 15 },
  { id: 4, name: "Imperial Dim Sum Basket", nameKh: "", price: 8.5, category: "Chinese", spice: 1, prepMinutes: 12 },
  { id: 5, name: "Phnom Penh Iced Milk Coffee", nameKh: "", price: 2.75, category: "Drinks & Desserts", spice: 0, prepMinutes: 5 },
];

export default function FoodsPage() {
  const [foods, setFoods] = useState<Food[]>(initialFoods);
  const [name, setName] = useState("");
  const [nameKh, setNameKh] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [spice, setSpice] = useState("0");
  const [prepMinutes, setPrepMinutes] = useState("");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !price) return;
    const newFood: Food = {
      id: Date.now(),
      name: name.trim(),
      nameKh: nameKh.trim(),
      price: Number(price),
      category,
      spice: Number(spice),
      prepMinutes: Number(prepMinutes) || 0,
    };
    setFoods([...foods, newFood]);
    setName("");
    setNameKh("");
    setPrice("");
    setPrepMinutes("");
    setSpice("0");
  }

  function handleDelete(id: number) {
    setFoods(foods.filter((food) => food.id !== id));
  }

  const input =
    "rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200";

  const badge: Record<string, string> = {
    Khmer: "bg-orange-100 text-orange-700",
    Western: "bg-sky-100 text-sky-700",
    Chinese: "bg-red-100 text-red-700",
    "Drinks & Desserts": "bg-emerald-100 text-emerald-700",
  };

  return (
    <main className="p-8">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold">Foods</h1>
          <p className="text-sm text-stone-500">Manage the menu shown in the mobile app</p>
        </div>
        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700">
          {foods.length} dishes
        </span>
      </div>

      <form onSubmit={handleAdd} className="mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 font-semibold">Add new dish</h2>
        <div className="flex flex-wrap gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Food name (English)" className={`min-w-56 flex-1 ${input}`} />
          <input value={nameKh} onChange={(e) => setNameKh(e.target.value)} placeholder="Khmer name" className={`min-w-56 flex-1 ${input}`} />
          <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price ($)" type="number" step="0.01" min="0" className={`w-28 ${input}`} />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select value={spice} onChange={(e) => setSpice(e.target.value)} className={input}>
            <option value="0">Not spicy</option>
            <option value="1">Mild 🌶️</option>
            <option value="2">Medium 🌶️🌶️</option>
            <option value="3">Hot 🌶️🌶️🌶️</option>
          </select>
          <input value={prepMinutes} onChange={(e) => setPrepMinutes(e.target.value)} placeholder="Prep (min)" type="number" min="0" className={`w-28 ${input}`} />
          <button type="submit" className="rounded-lg bg-orange-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700">
            + Add Food
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-stone-500">
            <tr>
              <th className="px-5 py-3 font-medium">Dish</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Price</th>
              <th className="px-5 py-3 font-medium">Spice</th>
              <th className="px-5 py-3 font-medium">Prep</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {foods.map((food) => (
              <tr key={food.id} className="border-t border-stone-100 transition hover:bg-orange-50/40">
                <td className="px-5 py-4">
                  <p className="font-medium">{food.name}</p>
                  {food.nameKh && <p className="text-xs text-stone-500">{food.nameKh}</p>}
                </td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${badge[food.category] ?? "bg-stone-100 text-stone-700"}`}>
                    {food.category}
                  </span>
                </td>
                <td className="px-5 py-4 font-semibold">${food.price.toFixed(2)}</td>
                <td className="px-5 py-4">{food.spice ? "🌶️".repeat(food.spice) : "-"}</td>
                <td className="px-5 py-4">{food.prepMinutes ? `${food.prepMinutes} min` : "-"}</td>
                <td className="px-5 py-4 text-right">
                  <button onClick={() => handleDelete(food.id)} className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {foods.length === 0 && <p className="p-8 text-center text-stone-500">No dishes yet. Add one above.</p>}
      </div>
    </main>
  );
}
