"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/foods", label: "Foods", icon: "🍲" },
  { href: "/categories", label: "Categories", icon: "🗂️" },
  { href: "/tables", label: "Tables", icon: "🪑" },
  { href: "/rooms", label: "Rooms", icon: "🚪" },
  { href: "/reservations", label: "Reservations", icon: "📅" },
  { href: "/orders", label: "Orders", icon: "🧾" },
  { href: "/events", label: "Events", icon: "🎉" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-stone-200 bg-white p-4">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 font-bold text-white">
          A
        </div>
        <div>
          <p className="font-bold leading-tight text-stone-900">Amok &amp; Basil</p>
          <p className="text-xs text-stone-500">Admin Panel</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-orange-600 text-white shadow-sm"
                  : "text-stone-600 hover:bg-orange-50 hover:text-orange-700"
              }`}
            >
              <span className="text-base">{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-xl bg-stone-50 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
          SP
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Se Panha</p>
          <p className="text-xs text-stone-500">Manager</p>
        </div>
      </div>
    </aside>
  );
}
