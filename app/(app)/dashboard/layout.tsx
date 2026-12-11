import { requireUser } from "@/lib/auth";
import { DashNav } from "@/components/DashNav";
import { logout } from "@/app/actions/auth";
import { Logout } from "@/components/Icons";

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="wrap grid gap-8 py-8 lg:grid-cols-[240px_1fr] lg:py-12">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-brand font-display text-lg font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
            <div className="min-w-0"><b className="block truncate">{user.name}</b><span className="block truncate text-xs text-muted">{user.email}</span></div>
          </div>
          <DashNav isAdmin={user.role === "ADMIN"} />
          <form action={logout} className="mt-2 border-t border-line pt-2">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted hover:bg-cream"><Logout className="size-4" /> Logout</button>
          </form>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
