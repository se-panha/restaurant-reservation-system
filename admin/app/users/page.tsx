"use client";

import { useState } from "react";
import { useAuth } from "../components/AuthProvider";
import Drawer, { Field, inputClass } from "../components/Drawer";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import { roles, type Role } from "../lib/auth";

type Staff = { id: number; name: string; email: string; phone: string; role: Role; active: boolean; lastLogin: string };

const roleStyle: Record<Role, string> = {
  Manager: "bg-orange-100 text-orange-800",
  Reception: "bg-sky-100 text-sky-800",
  Waiter: "bg-emerald-100 text-emerald-800",
  Chef: "bg-rose-100 text-rose-800",
};

const initial: Staff[] = [
  { id: 1, name: "Se Panha", email: "manager@amokbasil.com", phone: "012 345 678", role: "Manager", active: true, lastLogin: "Today, 17:30" },
  { id: 2, name: "Sokha Chan", email: "reception@amokbasil.com", phone: "096 222 111", role: "Reception", active: true, lastLogin: "Today, 09:12" },
  { id: 3, name: "Dara Kim", email: "waiter@amokbasil.com", phone: "077 888 999", role: "Waiter", active: true, lastLogin: "Yesterday, 18:45" },
  { id: 4, name: "Vuthy Lim", email: "chef@amokbasil.com", phone: "010 456 789", role: "Chef", active: true, lastLogin: "Today, 08:05" },
  { id: 5, name: "Chenda Sok", email: "chenda@amokbasil.com", phone: "015 777 333", role: "Waiter", active: false, lastLogin: "Dec 02, 20:10" },
];

export default function UsersPage() {
  const { user } = useAuth();
  const [staff, setStaff] = useState<Staff[]>(initial);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function openAdd() {
    setEditingId(null);
    setForm({ name: "", email: "", phone: "", role: "Waiter", active: "true" });
    setOpen(true);
  }
  function openEdit(s: Staff) {
    setEditingId(s.id);
    setForm({ name: s.name, email: s.email, phone: s.phone, role: s.role, active: String(s.active) });
    setOpen(true);
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name?.trim() || !form.email?.trim()) return;
    const data = { name: form.name.trim(), email: form.email.trim(), phone: (form.phone ?? "").trim(), role: form.role as Role, active: form.active === "true" };
    if (editingId !== null) setStaff(staff.map((s) => (s.id === editingId ? { ...s, ...data } : s)));
    else setStaff([...staff, { id: Date.now(), lastLogin: "Never", ...data }]);
    setOpen(false);
  }
  function toggle(id: number) {
    setStaff(staff.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  }

  const visible = staff.filter((s) => filter === "All" || s.role === filter);

  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <PageHeader title="Staff accounts" subtitle="Create accounts for your team and choose what each person can do." actionLabel="Add staff" onAction={openAdd} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {roles.map((r) => (
          <div key={r} className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyle[r]}`}>{r}</span>
            <p className="mt-3 text-3xl font-semibold tabular-nums">{staff.filter((s) => s.role === r).length}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-orange-100 bg-white shadow-sm">
        <div className="border-b border-orange-100 p-4">
          <div className="inline-flex rounded-lg border border-orange-100 bg-orange-50/50 p-0.5">
            {["All", ...roles].map((r) => (
              <button key={r} onClick={() => setFilter(r)} className={`rounded px-3 py-1.5 text-sm font-medium transition ${filter === r ? "bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-orange-700"}`}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-orange-50/40 text-xs uppercase tracking-wider text-stone-500">
            <tr className="border-b border-orange-100">
              <th className="px-5 py-3 font-medium">Person</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Last sign in</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {visible.map((s) => {
              const me = s.email === user?.email;
              return (
                <tr key={s.id} className="group transition hover:bg-orange-50/40">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">
                        {s.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                      </span>
                      <div>
                        <p className="font-medium">
                          {s.name} {me && <span className="ml-1 rounded bg-stone-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">You</span>}
                        </p>
                        <p className="text-xs text-stone-500">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyle[s.role]}`}>{s.role}</span></td>
                  <td className="px-5 py-3.5 text-stone-600">{s.phone}</td>
                  <td className="px-5 py-3.5 text-stone-600">{s.lastLogin}</td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => !me && toggle(s.id)}
                      disabled={me}
                      aria-label={s.active ? "Disable account" : "Enable account"}
                      title={me ? "You cannot disable your own account" : s.active ? "Click to disable" : "Click to enable"}
                      className={`relative h-6 w-11 rounded-full transition ${s.active ? "bg-emerald-500" : "bg-stone-300"} ${me ? "cursor-not-allowed opacity-60" : ""}`}
                    >
                      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${s.active ? "left-[22px]" : "left-0.5"}`} />
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => openEdit(s)} aria-label={`Edit ${s.name}`} className="rounded-lg p-2 text-stone-400 opacity-0 transition hover:bg-orange-50 hover:text-orange-700 group-hover:opacity-100">
                      <Icon name="edit" className="h-4 w-4" />
                    </button>
                    {!me && (
                      <button onClick={() => setStaff(staff.filter((x) => x.id !== s.id))} aria-label={`Delete ${s.name}`} className="rounded-lg p-2 text-stone-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100">
                        <Icon name="trash" className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {open && (
        <Drawer title={editingId !== null ? "Edit staff" : "Add staff"} subtitle={editingId !== null ? "Update the details, then save." : "The person signs in with this email."} submitLabel={editingId !== null ? "Save changes" : "Create account"} onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Full name">
            <input value={form.name ?? ""} onChange={set("name")} placeholder="Sokha Chan" className={inputClass} />
          </Field>
          <Field label="Email">
            <input value={form.email ?? ""} onChange={set("email")} type="email" placeholder="name@amokbasil.com" className={inputClass} />
          </Field>
          <Field label="Phone">
            <input value={form.phone ?? ""} onChange={set("phone")} placeholder="012 345 678" className={inputClass} />
          </Field>
          <Field label="Role">
            <select value={form.role ?? "Waiter"} onChange={set("role")} className={inputClass}>
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </Field>
          <Field label="Account status">
            <select value={form.active ?? "true"} onChange={set("active")} className={inputClass}>
              <option value="true">Active</option>
              <option value="false">Disabled</option>
            </select>
          </Field>
        </Drawer>
      )}
    </main>
  );
}
