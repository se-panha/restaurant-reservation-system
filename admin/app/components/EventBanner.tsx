"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import StatusBadge from "./StatusBadge";

export type EventItem = {
  id: number;
  title: string;
  date: string;
  time: string;
  description: string;
  seats: number;
  price: number;
  status: string;
  image: string;
};

export default function EventBanner({
  events,
  onEdit,
}: {
  events: EventItem[];
  onEdit?: (e: EventItem) => void;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = events.length;

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), 5500);
    return () => clearTimeout(t);
  }, [index, paused, count]);

  if (count === 0) return null;
  const active = index % count;
  const cur = events[active];

  return (
    <div
      className="group relative mb-8 flex h-80 overflow-hidden rounded-2xl bg-stone-900 shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {events.map((ev, i) =>
        ev.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={ev.id}
            src={ev.image}
            alt={ev.title}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              i === active ? "animate-kenburns opacity-100" : "opacity-0"
            }`}
          />
        ) : null,
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/55 to-stone-950/20" />

      <div key={cur.id} className="animate-rise relative flex max-w-xl flex-1 flex-col justify-center px-10 text-white">
        <span className="mb-3 w-fit rounded-full bg-orange-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
          Featured event
        </span>
        <h2 className="text-5xl font-bold leading-[1.05] tracking-tight [font-family:var(--font-display),Georgia,serif]">
          {cur.title}
        </h2>
        <p className="mt-3 line-clamp-2 text-sm text-stone-200">{cur.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="reservations" className="h-4 w-4 text-orange-300" />
            {cur.date}, {cur.time}
          </span>
          <span>{cur.seats} seats</span>
          <span className="font-mono font-extrabold text-orange-300">${cur.price} / person</span>
          <StatusBadge status={cur.status} />
        </div>
        {onEdit && (
        <button
          onClick={() => onEdit(cur)}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur transition hover:bg-white/30"
        >
          <Icon name="edit" className="h-4 w-4" />
          Edit event
        </button>
        )}
      </div>

      <div className="relative hidden w-72 flex-col justify-center gap-2 p-4 lg:flex">
        {events.map((ev, i) => (
          <button
            key={ev.id}
            onClick={() => setIndex(i)}
            className={`flex items-center gap-3 rounded-xl p-2 text-left text-white backdrop-blur transition ${
              i === active ? "bg-white/25 ring-1 ring-orange-300" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-stone-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {ev.image && <img src={ev.image} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{ev.title}</p>
              <p className="text-xs text-stone-300">{ev.date} · {ev.time}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="absolute bottom-4 left-10 flex gap-2">
        {events.map((ev, i) => (
          <button
            key={ev.id}
            onClick={() => setIndex(i)}
            aria-label={`Show ${ev.title}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-orange-400" : "w-3 bg-white/50 hover:bg-white/80"}`}
          />
        ))}
      </div>
    </div>
  );
}
