const stats = [
  { label: "Today's Orders", value: "42", icon: "🧾", note: "+12% vs yesterday" },
  { label: "Reservations", value: "18", icon: "📅", note: "5 pending" },
  { label: "Revenue", value: "$1,284", icon: "💵", note: "+8% vs yesterday" },
  { label: "Tables Free", value: "7 / 20", icon: "🪑", note: "2 rooms available" },
];

const recent = [
  { id: "#1042", customer: "Sokha", total: "$24.50", status: "Preparing" },
  { id: "#1041", customer: "Dara", total: "$18.00", status: "Ready" },
  { id: "#1040", customer: "Chenda", total: "$32.75", status: "Served" },
  { id: "#1039", customer: "Vuthy", total: "$9.50", status: "Served" },
];

const statusStyle: Record<string, string> = {
  Preparing: "bg-amber-100 text-amber-700",
  Ready: "bg-sky-100 text-sky-700",
  Served: "bg-emerald-100 text-emerald-700",
};

export default function DashboardPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mb-6 text-sm text-stone-500">Welcome back, Se Panha</p>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-xl">
              {s.icon}
            </div>
            <p className="text-sm text-stone-500">{s.label}</p>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="mt-1 text-xs text-emerald-600">{s.note}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-semibold">Recent Orders</h2>
        <table className="w-full text-left text-sm">
          <thead className="text-stone-500">
            <tr className="border-b border-stone-100">
              <th className="py-2 font-medium">Order</th>
              <th className="py-2 font-medium">Customer</th>
              <th className="py-2 font-medium">Total</th>
              <th className="py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((o) => (
              <tr key={o.id} className="border-b border-stone-100 last:border-0">
                <td className="py-3 font-medium">{o.id}</td>
                <td className="py-3">{o.customer}</td>
                <td className="py-3">{o.total}</td>
                <td className="py-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[o.status]}`}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
