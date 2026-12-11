"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid, Receipt, Settings, Sparkle } from "./Icons";

export function DashNav({ isAdmin }: { isAdmin: boolean }) {
  const path = usePathname();
  const items = [
    { href: "/dashboard", label: "My Learning", icon: <Grid className="size-4" /> },
    { href: "/dashboard/orders", label: "Orders & Payments", icon: <Receipt className="size-4" /> },
    { href: "/dashboard/profile", label: "Profile", icon: <Settings className="size-4" /> },
    ...(isAdmin ? [{ href: "/admin", label: "Admin Panel", icon: <Sparkle className="size-4" /> }] : []),
  ];
  return (
    <nav className="mt-5 flex gap-1 overflow-x-auto lg:flex-col">
      {items.map((i) => (
        <Link key={i.href} href={i.href} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${path === i.href ? "bg-ink text-white" : "text-ink-2 hover:bg-cream"}`}>
          {i.icon}{i.label}
        </Link>
      ))}
    </nav>
  );
}
