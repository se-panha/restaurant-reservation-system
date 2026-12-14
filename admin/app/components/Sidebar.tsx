import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/foods", label: "Foods" },
  { href: "/categories", label: "Categories" },
  { href: "/tables", label: "Tables" },
  { href: "/rooms", label: "Rooms" },
  { href: "/reservations", label: "Reservations" },
  { href: "/orders", label: "Orders" },
  { href: "/events", label: "Events" },
];

export default function Sidebar() {
  return (
    <aside className="w-60 border-r p-4">
      <h2 className="mb-4 text-lg font-bold">Restaurant Admin</h2>
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded px-3 py-2 hover:bg-zinc-500/10"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}