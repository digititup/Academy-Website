"use client";
import Link from "next/link";
import { useActionState } from "react";
import { login, register, type AuthState } from "@/app/actions/auth";

export function AuthForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? login : register, undefined);
  const f = state?.fields ?? {};
  const q = next ? `?next=${encodeURIComponent(next)}` : "";
  return (
    <form action={action} className="w-full max-w-md">
      <h1 className="text-3xl font-extrabold">{mode === "login" ? "Welcome back 👋" : "Create your free account"}</h1>
      <p className="np mt-2 text-muted">
        {mode === "login" ? "आफ्नो account मा login गर्नुहोस्।" : "Free account बनाउनुहोस् — courses, cohorts र skills एकै ठाउँमा।"}
      </p>
      <input type="hidden" name="next" value={next ?? ""} />
      <div className="mt-8 space-y-4">
        {mode === "register" && (
          <div>
            <label className="label" htmlFor="name">Full name</label>
            <input className="input" id="name" name="name" defaultValue={f.name} required autoComplete="name" placeholder="तपाईंको नाम" />
          </div>
        )}
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" defaultValue={f.email} required autoComplete="email" placeholder="you@gmail.com" />
        </div>
        {mode === "register" && (
          <div>
            <label className="label" htmlFor="phone">Mobile (WhatsApp)</label>
            <input className="input" id="phone" name="phone" defaultValue={f.phone} required inputMode="tel" placeholder="98XXXXXXXX" />
          </div>
        )}
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input className="input" id="password" name="password" type="password" required minLength={mode === "register" ? 8 : 1} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="••••••••" />
        </div>
      </div>
      {state?.error && <p className="np mt-4 rounded-xl bg-coral/10 px-4 py-3 text-sm font-medium text-[#c2381f]" role="alert">{state.error}</p>}
      <button className="btn btn-primary btn-lg mt-6 w-full" disabled={pending}>
        {pending ? "Please wait…" : mode === "login" ? "Login" : "Create account"}
      </button>
      <p className="np mt-6 text-center text-sm text-muted">
        {mode === "login" ? (
          <>Account छैन? <Link href={`/register${q}`} className="font-semibold text-brand">Free मा join गर्नुहोस्</Link></>
        ) : (
          <>पहिले नै account छ? <Link href={`/login${q}`} className="font-semibold text-brand">Login</Link></>
        )}
      </p>
      {mode === "login" && (
        <p className="np mt-3 text-center text-xs text-muted">Password बिर्सनुभयो? WhatsApp +977 9812414094 मा सम्पर्क गर्नुहोस्।</p>
      )}
    </form>
  );
}
