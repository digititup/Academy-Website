import { Np } from "./Np";

export function SectionHead({ eyebrow, title, np, sub, center, dark }: { eyebrow?: string; title?: string; np?: string; sub?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className={dark ? "inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-lime" : "eyebrow"}>{eyebrow}</span>}
      {np && <h2 className={`mt-4 text-4xl font-extrabold leading-[1.1] sm:text-5xl ${dark ? "text-white" : ""}`}><Np>{np}</Np></h2>}
      {title && <p className={`mt-2 font-display text-xl font-bold ${dark ? "text-white/80" : "text-ink-2"}`}>{title}</p>}
      {sub && <p className={`np mt-3 text-base leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}
