const colors: Record<string, string> = {
  Available: "bg-emerald-500",
  Occupied: "bg-rose-500",
  Reserved: "bg-amber-500",
  Pending: "bg-amber-500",
  Confirmed: "bg-emerald-500",
  Cancelled: "bg-stone-400",
  Preparing: "bg-amber-500",
  Ready: "bg-sky-500",
  Served: "bg-emerald-500",
  Upcoming: "bg-sky-500",
  Active: "bg-emerald-500",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700">
      <span className={`h-1.5 w-1.5 rounded-full ${colors[status] ?? "bg-stone-400"}`} />
      {status}
    </span>
  );
}
