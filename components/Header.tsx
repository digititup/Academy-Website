import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/lib/auth";
import { navItems } from "./nav";
import { MobileMenu } from "./MobileMenu";
import { External, User } from "./Icons";

export async function Header() {
  const user = await getCurrentUser();
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/80 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Pratik Chaudhary Academy home">
          <Image src="/img/academy-logo.png" alt="Pratik Chaudhary Academy" width={1024} height={376} priority className="h-9 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navItems.map((n) =>
            n.external ? (
              <a key={n.href} href={n.href} target="_blank" rel="noopener" className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-ink-2 hover:bg-ink/5">
                {n.label} <External className="size-3.5 opacity-60" />
              </a>
            ) : (
              <Link key={n.href} href={n.href} className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-ink-2 hover:bg-ink/5">
                {n.label}
                {n.np && <span className="np text-xs font-medium text-brand">({n.np})</span>}
                {n.badge && <span className="rounded-full bg-lime px-1.5 py-px text-[10px] font-bold uppercase text-ink">{n.badge}</span>}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link href="/admin" className="btn btn-ghost hidden sm:inline-flex">Admin</Link>
              )}
              <Link href="/dashboard" className="btn btn-dark">
                <span className="grid size-6 place-items-center rounded-full bg-lime text-[11px] font-bold text-ink">{user.name.charAt(0).toUpperCase()}</span>
                <span className="hidden sm:inline">My Learning</span>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost hidden sm:inline-flex"><User className="size-4" /> Login</Link>
              <Link href="/register" className="btn btn-primary">Join Free</Link>
            </>
          )}
          <MobileMenu loggedIn={!!user} isAdmin={user?.role === "ADMIN"} />
        </div>
      </div>
    </header>
  );
}
