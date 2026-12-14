// Front-end demo auth. Replace demoAccounts + login() with calls to the NestJS API
// (POST /auth/login) when the backend is ready. Real security must be enforced by the backend.

export type Role = "Manager" | "Reception" | "Waiter";

export const roles: Role[] = ["Manager", "Reception", "Waiter"];

export const pages = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/reports", label: "Reports" },
  { path: "/foods", label: "Foods" },
  { path: "/categories", label: "Categories" },
  { path: "/tables", label: "Tables" },
  { path: "/rooms", label: "Rooms" },
  { path: "/reservations", label: "Reservations" },
  { path: "/orders", label: "Orders" },
  { path: "/events", label: "Events" },
  { path: "/users", label: "Staff accounts" },
  { path: "/roles", label: "Roles and permissions" },
];

export const access: Record<Role, string[]> = {
  Manager: pages.map((p) => p.path),
  Reception: ["/dashboard", "/tables", "/rooms", "/reservations", "/events"],
  Waiter: ["/dashboard", "/tables", "/orders", "/foods"],
};

export const home: Record<Role, string> = {
  Manager: "/dashboard",
  Reception: "/reservations",
  Waiter: "/tables",
};

export const roleInfo: Record<Role, string> = {
  Manager: "Full control of the restaurant: menu, reports, staff and permissions.",
  Reception: "Handles bookings, tables, private rooms and events at the front desk.",
  Waiter: "Serves the floor: tables, customer orders and the menu.",
};

export function canAccess(role: Role, path: string) {
  return access[role].some((p) => path === p || path.startsWith(p + "/"));
}

export type SessionUser = { name: string; email: string; role: Role };

export const demoAccounts: (SessionUser & { password: string })[] = [
  { name: "Se Panha", email: "manager@amokbasil.com", password: "demo1234", role: "Manager" },
  { name: "Sokha Chan", email: "reception@amokbasil.com", password: "demo1234", role: "Reception" },
  { name: "Dara Kim", email: "waiter@amokbasil.com", password: "demo1234", role: "Waiter" },
];

// Who may Add / Edit / Delete on each page (everyone with page access can at least view).
export const manage: Record<Role, string[]> = {
  Manager: pages.map((p) => p.path),
  Reception: ["/reservations", "/tables", "/rooms", "/events"],
  Waiter: ["/orders"],
};

export function canManage(role: Role, path: string) {
  return manage[role].some((p) => path === p || path.startsWith(p + "/"));
}
