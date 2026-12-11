"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Overview", icon: "◧" },
  { href: "/admin/orders", label: "Orders", icon: "₨" },
  { href: "/admin/products", label: "Products", icon: "▤" },
  { href: "/admin/students", label: "Students", icon: "☺" },
];

export function AdminNav({ pending }: { pending: number }) {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0">
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${active ? "bg-white text-ink" : "text-white/70 hover:bg-white/10"}`}>
            <span className="w-4 text-center">{i.icon}</span>
            {i.label}
            {i.href === "/admin/orders" && pending > 0 && <span className="ml-auto rounded-full bg-sun px-2 text-xs font-bold text-ink">{pending}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
