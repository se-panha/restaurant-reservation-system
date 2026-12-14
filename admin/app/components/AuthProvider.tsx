"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { canManage, demoAccounts, roles, type SessionUser } from "../lib/auth";

const KEY = "ab_admin_user";

type Ctx = {
  user: SessionUser | null;
  ready: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: SessionUser };
  logout: () => void;
};

const AuthContext = createContext<Ctx | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export function useCanManage() {
  const { user } = useAuth();
  const pathname = usePathname();
  return !!user && canManage(user.role, pathname);
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (roles.includes(saved.role)) setUser(saved);
        else localStorage.removeItem(KEY);
      }
    } catch {}
    setReady(true);
  }, []);

  function login(email: string, password: string) {
    const found = demoAccounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password);
    if (!found) return { ok: false, error: "Wrong email or password." };
    const session: SessionUser = { name: found.name, email: found.email, role: found.role };
    setUser(session);
    try {
      localStorage.setItem(KEY, JSON.stringify(session));
    } catch {}
    return { ok: true, user: session };
  }

  function logout() {
    setUser(null);
    try {
      localStorage.removeItem(KEY);
    } catch {}
    router.replace("/login");
  }

  return <AuthContext.Provider value={{ user, ready, login, logout }}>{children}</AuthContext.Provider>;
}
