import Link from "next/link";
import { CourseArt } from "./CourseArt";
import { npr, discountPct, parseList, fmtDate } from "@/lib/format";
import { productHref } from "@/lib/products";
import { Calendar, Clock, Users, Sparkle } from "./Icons";

export type CardProduct = {
  id: string; slug: string; type: string; status: string; title: string; titleNp: string | null; tagline: string;
  price: number; comparePrice: number | null; thumbnail: string | null; accent: string; duration: string; level: string;
  schedule: string | null; startDate: Date | null; seats: number | null; platforms: string;
  _count?: { modules?: number; enrollments?: number };
};

export function ProductCard({ p, index = 0, owned = false }: { p: CardProduct; index?: number; owned?: boolean }) {
  const off = discountPct(p.price, p.comparePrice);
  const soon = p.status === "COMING_SOON";
  const platforms = parseList(p.platforms);
  return (
    <Link href={productHref(p)} className="group card flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(11,18,16,.35)]">
      <div className="relative">
        <CourseArt title={p.title} titleNp={p.titleNp} type={p.type} accent={p.accent} thumbnail={p.thumbnail} index={index} />
        {soon && <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-bold text-white backdrop-blur">Coming soon</span>}
        {!soon && off > 0 && <span className="absolute right-3 top-3 rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">{off}% OFF</span>}
        {owned && <span className="absolute right-3 top-3 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">✓ Purchased</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug group-hover:text-brand">{p.title}</h3>
        <p className="np mt-1.5 line-clamp-2 text-sm text-muted">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-muted">
          {p.type === "COHORT" && p.schedule && <span className="np flex items-center gap-1.5"><Calendar className="size-3.5" />{p.schedule}</span>}
          {p.type === "COHORT" && p.startDate && <span className="flex items-center gap-1.5"><Sparkle className="size-3.5 text-brand" />Starts {fmtDate(p.startDate)}</span>}
          {p.type === "COHORT" && p.seats && <span className="flex items-center gap-1.5"><Users className="size-3.5" />{p.seats} seats only</span>}
          {p.type === "COURSE" && p.duration && <span className="flex items-center gap-1.5"><Clock className="size-3.5" />{p.duration}</span>}
          {p.type === "COURSE" && <span>{p.level}</span>}
          {p.type === "SKILL" && platforms.slice(0, 3).map((x) => <span key={x} className="rounded-md bg-cream px-2 py-0.5">{x}</span>)}
        </div>
        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            {p.comparePrice && p.comparePrice > p.price && <span className="mr-2 text-sm text-muted line-through">{npr(p.comparePrice)}</span>}
            <span className="font-display text-2xl font-extrabold">{soon ? "—" : npr(p.price)}</span>
          </div>
          <span className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-white transition group-hover:bg-brand">
            {owned ? "Open" : soon ? "Notify me" : p.type === "COHORT" ? "Book seat" : p.type === "SKILL" ? "Get skill" : "Enroll"}
          </span>
        </div>
      </div>
    </Link>
  );
}
