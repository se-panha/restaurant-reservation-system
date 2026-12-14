"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";
import Icon from "./Icon";

export default function Topbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const page = pathname.replace("/", "") || "dashboard";
  const title = page.charAt(0).toUpperCase() + page.slice(1);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-orange-100 bg-white px-8">
      <div className="flex items-center gap-2 text-sm text-stone-500">
        <span>Admin</span>
        <span className="text-stone-300">/</span>
        <span className="font-medium text-stone-900">{title}</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 text-stone-500 transition hover:bg-orange-50 hover:text-orange-700">
          <Icon name="bell" className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white" />
        </button>
        <div className="h-6 w-px bg-stone-200" />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 text-xs font-semibold text-white">
            {user?.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-[11px] text-stone-500">{user?.role}</p>
          </div>
        </div>
        <button onClick={logout} className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-sm font-medium text-stone-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600">
          <Icon name="logout" className="h-4 w-4" />
          Log out
        </button>
      </div>
    </header>
  );
}
