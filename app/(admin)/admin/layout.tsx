import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { AdminNav } from "@/components/admin/AdminNav";
import { logout } from "@/app/actions/auth";

export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const pending = await db.order.count({ where: { status: "PENDING" } });
  return (
    <div className="min-h-screen bg-[#f6f5f1] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="bg-ink text-white lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center justify-between p-5 lg:block">
          <Link href="/admin"><Image src="/img/academy-logo-white.png" alt="Academy" width={300} height={110} className="h-9 w-auto" /></Link>
          <span className="mt-3 hidden w-fit rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-bold uppercase text-ink lg:block">Super Admin</span>
        </div>
        <AdminNav pending={pending} />
        <div className="hidden border-t border-white/10 p-5 text-sm lg:absolute lg:bottom-0 lg:block lg:w-full">
          <p className="truncate font-semibold">{admin.name}</p>
          <p className="truncate text-xs text-white/50">{admin.email}</p>
          <div className="mt-3 flex gap-2">
            <Link href="/" className="rounded-full bg-white/10 px-3 py-1 text-xs hover:bg-white/20">View site</Link>
            <form action={logout}><button className="rounded-full bg-white/10 px-3 py-1 text-xs hover:bg-white/20">Logout</button></form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}
