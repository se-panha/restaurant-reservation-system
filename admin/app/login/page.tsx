"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/AuthProvider";
import Icon from "../components/Icon";
import { photos } from "../components/ImageBox";
import { demoAccounts, home } from "../lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    const res = login(email, password);
    if (!res.ok || !res.user) {
      setError(res.error ?? "Could not sign in.");
      return;
    }
    router.replace(home[res.user.role]);
  }

  const field =
    "w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos.crab} alt="" className="animate-kenburns absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/30" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 font-bold">A</span>
            <span className="text-2xl font-bold [font-family:var(--font-display),Georgia,serif]">Amok &amp; Basil</span>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-orange-300">Restaurant admin</p>
            <h2 className="mt-2 max-w-md text-5xl font-bold leading-tight [font-family:var(--font-display),Georgia,serif]">
              Run the restaurant from one place.
            </h2>
            <p className="mt-3 max-w-md text-sm text-stone-200">Menu, tables, reservations, orders and reports for the whole team.</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-8">
        <div className="animate-rise w-full max-w-sm">
          <h1 className="text-4xl font-bold tracking-tight [font-family:var(--font-display),Georgia,serif]">Welcome back</h1>
          <p className="mt-1 text-sm text-stone-500">Sign in to the admin panel.</p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block text-sm font-medium text-stone-700">
              Email
              <div className="relative mt-1.5">
                <Icon name="mail" className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <input value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} type="email" placeholder="you@amokbasil.com" autoComplete="username" className={field} />
              </div>
            </label>
            <label className="block text-sm font-medium text-stone-700">
              Password
              <div className="relative mt-1.5">
                <Icon name="lock" className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <input value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} type="password" placeholder="Your password" autoComplete="current-password" className={field} />
              </div>
            </label>
            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <button type="submit" className="w-full rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-200 hover:brightness-110">
              Sign in
            </button>
          </form>

          <div className="mt-8 rounded-xl border border-orange-100 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">Demo accounts</p>
            <p className="mt-1 text-xs text-stone-500">Click one to fill the form. Password: demo1234</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {demoAccounts.map((a) => (
                <button
                  key={a.email}
                  type="button"
                  onClick={() => { setEmail(a.email); setPassword(a.password); setError(""); }}
                  className="rounded-lg border border-stone-200 px-3 py-2 text-left transition hover:border-orange-300 hover:bg-orange-50"
                >
                  <p className="text-sm font-semibold">{a.role}</p>
                  <p className="truncate text-xs text-stone-500">{a.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
