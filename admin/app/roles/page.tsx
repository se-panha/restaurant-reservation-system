"use client";

import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import { access, home, pages, roleInfo, roles, type Role } from "../lib/auth";

const accent: Record<Role, string> = {
  Manager: "bg-orange-100 text-orange-700",
  Reception: "bg-sky-100 text-sky-700",
  Waiter: "bg-emerald-100 text-emerald-700",
  Chef: "bg-rose-100 text-rose-700",
};

const roleIcon: Record<Role, string> = { Manager: "shield", Reception: "reservations", Waiter: "tables", Chef: "foods" };

export default function RolesPage() {
  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Roles" subtitle="What each role can open in the admin panel." />

      <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {roles.map((r, i) => (
          <div key={r} style={{ animationDelay: `${i * 80}ms` }} className="animate-rise rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent[r]}`}>
              <Icon name={roleIcon[r]} className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-2xl font-bold [font-family:var(--font-display),Georgia,serif]">{r}</h3>
            <p className="mt-1 min-h-16 text-sm text-stone-500">{roleInfo[r]}</p>
            <p className="mt-3 border-t border-stone-100 pt-3 text-xs text-stone-500">
              {access[r].length} pages · starts at <span className="font-mono font-semibold text-orange-800">{home[r]}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm">
        <div className="border-b border-orange-100 px-5 py-4">
          <h2 className="font-semibold">Permission matrix</h2>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-orange-50/40 text-xs uppercase tracking-wider text-stone-500">
            <tr className="border-b border-orange-100">
              <th className="px-5 py-3 font-medium">Page</th>
              {roles.map((r) => (
                <th key={r} className="px-5 py-3 text-center font-medium">{r}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {pages.map((p) => (
              <tr key={p.path} className="transition hover:bg-orange-50/40">
                <td className="px-5 py-3 font-medium">{p.label}</td>
                {roles.map((r) => (
                  <td key={r} className="px-5 py-3 text-center">
                    {access[r].includes(p.path) ? (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span className="text-stone-300">-</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
