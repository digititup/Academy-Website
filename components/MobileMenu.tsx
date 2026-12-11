"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navItems } from "./nav";
import { Menu, X, External } from "./Icons";

export function MobileMenu({ loggedIn, isAdmin }: { loggedIn: boolean; isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <button className="grid size-10 place-items-center rounded-full border border-line bg-white lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
        <Menu />
      </button>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-paper p-5 shadow-2xl animate-fade-up">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold">Menu</span>
              <button className="grid size-10 place-items-center rounded-full border border-line" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            </div>
            <nav className="mt-6 flex flex-col gap-1">
              {navItems.map((n) => {
                const inner = (
                  <>
                    <span className="flex items-center gap-2 font-display text-lg font-bold">
                      {n.label} {n.np && <span className="np text-sm font-medium text-brand">{n.np}</span>}
                      {n.external && <External className="size-4 opacity-60" />}
                    </span>
                    <span className="np text-sm text-muted">{n.sub}</span>
                  </>
                );
                return n.external ? (
                  <a key={n.href} href={n.href} target="_blank" rel="noopener" className="rounded-2xl px-4 py-3 hover:bg-white">{inner}</a>
                ) : (
                  <Link key={n.href} href={n.href} className="rounded-2xl px-4 py-3 hover:bg-white">{inner}</Link>
                );
              })}
            </nav>
            <div className="mt-auto flex flex-col gap-2">
              {loggedIn ? (
                <>
                  <Link href="/dashboard" className="btn btn-dark btn-lg">My Learning</Link>
                  {isAdmin && <Link href="/admin" className="btn btn-ghost btn-lg">Admin Panel</Link>}
                </>
              ) : (
                <>
                  <Link href="/register" className="btn btn-primary btn-lg">Create free account</Link>
                  <Link href="/login" className="btn btn-ghost btn-lg">Login</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
