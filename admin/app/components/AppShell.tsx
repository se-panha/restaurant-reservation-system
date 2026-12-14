"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { canAccess, home } from "../lib/auth";
import { useAuth } from "./AuthProvider";
import Icon from "./Icon";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready } = useAuth();
  const isLogin = pathname === "/login";

  useEffect(() => {
    if (!ready) return;
    if (!user && !isLogin) router.replace("/login");
    else if (user && (isLogin || pathname === "/")) router.replace(home[user.role]);
  }, [ready, user, isLogin, pathname, router]);

  let content: React.ReactNode;
  if (isLogin) {
    content = children;
  } else if (!ready || !user || pathname === "/") {
    content = <div className="flex min-h-screen items-center justify-center text-sm text-stone-400">Loading...</div>;
  } else {
    const allowed = canAccess(user.role, pathname);
    content = (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Topbar />
          {allowed ? (
            children
          ) : (
            <main className="animate-rise mx-auto flex max-w-xl flex-col items-center p-16 text-center">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <Icon name="lock" className="h-6 w-6" />
              </span>
              <h1 className="text-3xl font-bold [font-family:var(--font-display),Georgia,serif]">No access</h1>
              <p className="mt-2 text-sm text-stone-500">
                Your role ({user.role}) cannot open this page. Ask a Manager if you need access.
              </p>
              <button onClick={() => router.replace(home[user.role])} className="mt-6 rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 px-4 py-2 text-sm font-medium text-white shadow-sm hover:brightness-110">
                Go to my page
              </button>
            </main>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 antialiased" style={{ fontFamily: FONT }}>
      {content}
    </div>
  );
}
