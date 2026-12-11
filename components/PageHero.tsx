import { Np } from "./Np";

export function PageHero({ eyebrow, np, en, sub, tone = "brand", children }: { eyebrow: string; np: string; en: string; sub: string; tone?: "brand" | "ink" | "lime"; children?: React.ReactNode }) {
  const bg = tone === "ink" ? "bg-ink text-white" : tone === "lime" ? "bg-lime text-ink" : "bg-brand-900 text-white";
  return (
    <section className={`relative overflow-hidden ${bg}`}>
      <div className="grain absolute inset-0 opacity-40" />
      <div className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-brand/40 blur-[110px]" />
      <div className="wrap relative py-16 lg:py-24">
        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[.14em] ${tone === "lime" ? "border-ink/15 bg-ink/5" : "border-white/15 bg-white/5 text-lime"}`}>{eyebrow}</span>
        <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl"><Np>{np}</Np></h1>
        <p className="mt-2 font-display text-2xl font-bold opacity-80">{en}</p>
        <p className="np mt-4 max-w-2xl text-lg opacity-75">{sub}</p>
        {children}
      </div>
    </section>
  );
}
