"use client";

import { useState } from "react";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

type Event = { id: number; title: string; date: string; time: string; description: string; seats: number; price: number; status: string };

const initial: Event[] = [
  { id: 1, title: "Khmer Heritage Tasting Night", date: "Dec 20", time: "18:30", description: "Seven-course tasting menu of royal Khmer classics with live traditional music.", seats: 40, price: 35, status: "Upcoming" },
  { id: 2, title: "New Year's Eve Gala Dinner", date: "Dec 31", time: "19:00", description: "Countdown dinner on the riverside veranda with a welcome cocktail.", seats: 80, price: 60, status: "Upcoming" },
  { id: 3, title: "Weekend Dim Sum Brunch", date: "Every Sat", time: "10:00", description: "Unlimited handcrafted dim sum baskets and Khmer coffee.", seats: 30, price: 18, status: "Active" },
];

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(initial);

  function add() {
    setEvents([...events, { id: Date.now(), title: "New event", date: "TBD", time: "18:00", description: "Describe this event.", seats: 20, price: 25, status: "Upcoming" }]);
  }

  return (
    <main className="mx-auto max-w-7xl p-8">
      <PageHeader title="Events" subtitle="Special dining events promoted in the mobile app." actionLabel="Add event" onAction={add} />

      <div className="grid gap-5 lg:grid-cols-3">
        {events.map((e) => (
          <div key={e.id} className="flex flex-col rounded-lg border border-orange-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-lg bg-orange-100 px-3 py-2 text-center text-orange-700">
                <p className="text-sm font-semibold">{e.date}</p>
                <p className="text-xs">{e.time}</p>
              </div>
              <StatusBadge status={e.status} />
            </div>
            <h3 className="text-2xl font-bold leading-tight [font-family:var(--font-display),Georgia,serif]">{e.title}</h3>
            <p className="mt-2 flex-1 text-sm text-stone-500">{e.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-sm">
              <span className="text-stone-600">{e.seats} seats</span>
              <span className="font-semibold text-orange-700">${e.price} / person</span>
              <button onClick={() => setEvents(events.filter((x) => x.id !== e.id))} className="rounded-md p-2 text-stone-400 hover:bg-red-50 hover:text-red-600" aria-label="Delete event">
                <Icon name="trash" className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
