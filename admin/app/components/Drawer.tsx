"use client";

import Icon from "./Icon";

export const inputClass =
  "mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20";

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-stone-700">
      {label}
      {children}
    </label>
  );
}

export default function Drawer({
  title,
  subtitle,
  submitLabel,
  onClose,
  onSubmit,
  children,
}: {
  title: string;
  subtitle: string;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="animate-fade fixed inset-0 z-50 flex justify-end bg-stone-950/40 backdrop-blur-[2px]" onClick={onClose}>
      <form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="animate-slide-in flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-stone-500">{subtitle}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-900">
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto p-6">{children}</div>
        <div className="flex gap-3 border-t border-stone-200 bg-stone-50 px-6 py-4">
          <button type="button" onClick={onClose} className="flex-1 rounded-lg border border-stone-300 bg-white py-2 text-sm font-medium text-stone-700 shadow-sm hover:bg-stone-50">
            Cancel
          </button>
          <button type="submit" className="flex-1 rounded-lg bg-gradient-to-br from-orange-700 via-orange-600 to-amber-700 py-2 text-sm font-medium text-white shadow-sm hover:brightness-110">
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
