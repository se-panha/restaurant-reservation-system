import Icon from "../components/Icon";
import CountUp from "../components/CountUp";
import HeroSlider from "../components/HeroSlider";
import ImageBox, { photos } from "../components/ImageBox";

const stats = [
  { label: "Today's orders", value: 42, prefix: "", suffix: "", icon: "orders", change: "+12%" },
  { label: "Reservations", value: 18, prefix: "", suffix: "", icon: "reservations", change: "+4%" },
  { label: "Revenue", value: 1284, prefix: "$", suffix: "", icon: "dollar", change: "+8%" },
  { label: "Tables available", value: 7, prefix: "", suffix: " / 20", icon: "tables", change: "-2" },
];

const recent = [
  { id: "#1042", customer: "Sokha", total: "$24.50", status: "Preparing" },
  { id: "#1041", customer: "Dara", total: "$18.00", status: "Ready" },
  { id: "#1040", customer: "Chenda", total: "$32.75", status: "Served" },
  { id: "#1039", customer: "Vuthy", total: "$9.50", status: "Served" },
];

const top = [
  { name: "Royal Fish Amok", sold: 64, price: "$8.00", image: photos.amok },
  { name: "Kampot Pepper Beef Lok Lak", sold: 51, price: "$9.50", image: photos.loklak },
  { name: "Imperial Dim Sum Basket", sold: 43, price: "$8.50", image: photos.dimsum },
  { name: "Wood-Fired Pizza", sold: 38, price: "$11.50", image: photos.pizza },
];

const statusDot: Record<string, string> = {
  Preparing: "bg-amber-500",
  Ready: "bg-sky-500",
  Served: "bg-emerald-500",
};

export default function DashboardPage() {
  return (
    <main className="animate-rise mx-auto max-w-7xl p-8">
      <HeroSlider />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{ animationDelay: `${i * 90}ms` }}
            className="animate-rise rounded-xl border border-orange-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-stone-500">{s.label}</p>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Icon name={s.icon} className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-stone-500">
              <Icon name="trend" className="h-3.5 w-3.5 text-emerald-600" />
              <span className="font-medium text-emerald-600">{s.change}</span> vs yesterday
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-orange-100 bg-white shadow-sm lg:col-span-2">
          <div className="border-b border-orange-100 px-5 py-4">
            <h2 className="font-semibold">Recent orders</h2>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-orange-50/40 text-xs uppercase tracking-wider text-stone-500">
              <tr className="border-b border-orange-100">
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {recent.map((o) => (
                <tr key={o.id} className="transition hover:bg-orange-50/40">
                  <td className="px-5 py-3.5 font-medium">{o.id}</td>
                  <td className="px-5 py-3.5 text-stone-600">{o.customer}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700">
                      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[o.status]}`} />
                      {o.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono font-extrabold tabular-nums text-orange-800">{o.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-orange-100 bg-white shadow-sm">
          <div className="border-b border-orange-100 px-5 py-4">
            <h2 className="font-semibold">Top dishes</h2>
          </div>
          <ul className="divide-y divide-stone-100">
            {top.map((d, i) => (
              <li key={d.name} style={{ animationDelay: `${300 + i * 90}ms` }} className="animate-rise flex items-center gap-3 px-5 py-3 transition hover:bg-orange-50/40">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                  <ImageBox src={d.image} alt={d.name} className="h-12" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{d.name}</p>
                  <p className="text-xs text-stone-500">{d.sold} sold this week</p>
                </div>
                <span className="font-mono text-sm font-extrabold text-orange-800">{d.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
