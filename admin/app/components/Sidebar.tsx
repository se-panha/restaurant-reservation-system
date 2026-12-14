"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const sections = [
  {
    title: "Overview",
    links: [
      { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
      { href: "/reports", label: "Reports", icon: "chart" },
    ],
  },
  {
    title: "Menu",
    links: [
      { href: "/foods", label: "Foods", icon: "foods" },
      { href: "/categories", label: "Categories", icon: "categories" },
    ],
  },
  {
    title: "Dining",
    links: [
      { href: "/tables", label: "Tables", icon: "tables" },
      { href: "/rooms", label: "Rooms", icon: "rooms" },
      { href: "/reservations", label: "Reservations", icon: "reservations" },
      { href: "/orders", label: "Orders", icon: "orders" },
      { href: "/events", label: "Events", icon: "events" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-orange-100 bg-white text-stone-600 lg:flex">
      <div className="flex h-16 items-center gap-3 border-b border-orange-100 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-sm font-bold text-white shadow-sm">
          A
        </div>
        <span className="text-xl font-bold tracking-wide text-stone-900 [font-family:var(--font-display),Georgia,serif]">Amok &amp; Basil</span>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              {section.title}
            </p>
            <div className="space-y-0.5">
              {section.links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-orange-50 text-orange-700"
                        : "text-stone-600 hover:bg-orange-50/60 hover:text-orange-700"
                    }`}
                  >
                    {active && (
                      <span className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r bg-orange-500" />
                    )}
                    <Icon
                      name={link.icon}
                      className={`h-[18px] w-[18px] ${active ? "text-orange-600" : "text-stone-400 group-hover:text-orange-600"}`}
                    />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-orange-100 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-xs font-semibold text-orange-700">
            SP
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-stone-900">Se Panha</p>
            <p className="truncate text-xs text-stone-500">Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
