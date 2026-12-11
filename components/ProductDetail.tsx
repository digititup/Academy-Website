import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { cardSelect } from "@/lib/queries";
import { npr, discountPct, parseList, fmtDate } from "@/lib/format";
import { typeLabel, typeLabelNp } from "@/lib/products";
import { waLink } from "@/lib/site";
import { youtubeId } from "@/lib/video";
import { CourseArt } from "./CourseArt";
import { LiteYouTube } from "./LiteYouTube";
import { ProductCard } from "./ProductCard";
import { Faq } from "./Faq";
import { Np } from "./Np";
import { ArrowRight, Calendar, Check, Clock, Globe, Lock, Play, Users, WhatsApp, Bolt } from "./Icons";

export async function getProduct(slug: string, type: string) {
  return db.product.findFirst({
    where: { slug, type, status: { in: ["PUBLISHED", "COMING_SOON"] } },
    include: {
      modules: {
        orderBy: { sortOrder: "asc" },
        include: { lessons: { orderBy: { sortOrder: "asc" }, select: { id: true, title: true, durationMin: true, isPreview: true } } },
      },
      _count: { select: { enrollments: true } },
    },
  });
}

export async function ProductDetail({ slug, type }: { slug: string; type: string }) {
  const p = await getProduct(slug, type);
  if (!p) notFound();
  const user = await getCurrentUser();
  const [enrollment, pending, related] = await Promise.all([
    user ? db.enrollment.findUnique({ where: { userId_productId: { userId: user.id, productId: p.id } } }) : null,
    user ? db.order.findFirst({ where: { userId: user.id, productId: p.id, status: "PENDING" } }) : null,
    db.product.findMany({ where: { status: "PUBLISHED", id: { not: p.id } }, orderBy: [{ featured: "desc" }, { sortOrder: "asc" }], take: 3, select: cardSelect }),
  ]);
  const owned = !!enrollment;
  const soon = p.status === "COMING_SOON";
  const off = discountPct(p.price, p.comparePrice);
  const lessons = p.modules.flatMap((m) => m.lessons);
  const totalMin = lessons.reduce((a, l) => a + l.durationMin, 0);
  const highlights = parseList(p.highlights);
  const outcomes = parseList(p.outcomes);
  const faqs = parseList<{ q: string; a: string }>(p.faqs);
  const platforms = parseList(p.platforms);
  const preview = youtubeId(p.previewVideo);
  const seatsLeft = p.seats ? Math.max(p.seats - p._count.enrollments, 0) : null;
  const firstPreview = lessons.find((l) => l.isPreview);
  const learnHref = `/learn/${p.slug}`;

  const cta = owned ? (
    <Link href={p.type === "COURSE" ? learnHref : "/dashboard"} className="btn btn-primary btn-lg w-full">
      {p.type === "COURSE" ? "Continue learning" : p.type === "COHORT" ? "Open class details" : "Download skill"} <ArrowRight />
    </Link>
  ) : soon ? (
    <a href={waLink(`Hi Pratik, please notify me when "${p.title}" launches.`)} target="_blank" rel="noopener" className="btn btn-dark btn-lg w-full"><WhatsApp /> Notify me on WhatsApp</a>
  ) : pending ? (
    <Link href="/dashboard/orders" className="btn btn-dark btn-lg w-full">Payment verification pending</Link>
  ) : (
    <Link href={`/checkout/${p.slug}`} className="btn btn-primary btn-lg w-full">
      {p.type === "COHORT" ? "Book my seat" : p.type === "SKILL" ? "Buy skill" : "Enroll now"} <ArrowRight />
    </Link>
  );

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="grain absolute inset-0 opacity-30" />
        <div className="absolute -left-20 top-0 size-[30rem] rounded-full bg-brand/40 blur-[120px]" />
        <div className="wrap relative grid gap-10 py-14 lg:grid-cols-[1fr_400px] lg:py-20">
          <div>
            <nav className="text-sm text-white/55">
              <Link href={p.type === "COURSE" ? "/ai-masterclass" : `/${p.type === "COHORT" ? "cohorts" : "skills"}`} className="hover:text-white">{typeLabel[p.type]}s</Link> / <span className="text-white/80">{p.title}</span>
            </nav>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">{typeLabel[p.type]}</span>
              <span className="np rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">{typeLabelNp[p.type]}</span>
              {soon && <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">Coming soon</span>}
            </div>
            {p.titleNp && <p className="mt-5 text-3xl font-bold text-lime sm:text-4xl"><Np>{p.titleNp}</Np></p>}
            <h1 className="mt-1 text-4xl font-extrabold leading-tight sm:text-5xl">{p.title}</h1>
            <p className="np mt-4 max-w-2xl text-lg text-white/75">{p.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
              {p.type === "COURSE" && lessons.length > 0 && <span className="flex items-center gap-2"><Play className="size-4 text-lime" />{lessons.length} videos · {Math.round(totalMin / 6) / 10} hrs</span>}
              {p.type === "COHORT" && p.schedule && <span className="np flex items-center gap-2"><Calendar className="size-4 text-lime" />{p.schedule}</span>}
              {p.type === "COHORT" && p.startDate && <span className="flex items-center gap-2"><Bolt className="size-4 text-lime" />Next: {fmtDate(p.startDate)}</span>}
              {seatsLeft !== null && <span className="flex items-center gap-2"><Users className="size-4 text-lime" />{seatsLeft} seats left</span>}
              {p.duration && <span className="flex items-center gap-2"><Clock className="size-4 text-lime" />{p.duration}</span>}
              <span className="np flex items-center gap-2"><Globe className="size-4 text-lime" />{p.language}</span>
              {platforms.length > 0 && <span className="flex items-center gap-2"><Bolt className="size-4 text-lime" />{platforms.join(" · ")}</span>}
            </div>
          </div>

          {/* Purchase card */}
          <aside className="lg:row-span-2">
            <div className="overflow-hidden rounded-3xl bg-white text-ink shadow-2xl lg:sticky lg:top-24">
              {preview ? <LiteYouTube id={preview} title={p.title} /> : <CourseArt title={p.title} titleNp={p.titleNp} type={p.type} accent={p.accent} thumbnail={p.thumbnail} />}
              <div className="p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl font-extrabold">{soon ? "Soon" : npr(p.price)}</span>
                  {!soon && p.comparePrice && p.comparePrice > p.price && <s className="text-muted">{npr(p.comparePrice)}</s>}
                  {!soon && off > 0 && <span className="rounded-full bg-coral/10 px-2 py-0.5 text-xs font-bold text-coral">{off}% OFF</span>}
                </div>
                {owned && <p className="mt-2 text-sm font-semibold text-brand">✓ You own this</p>}
                <div className="mt-5">{cta}</div>
                {!owned && firstPreview && p.type === "COURSE" && (
                  <Link href={`${learnHref}?lesson=${firstPreview.id}`} className="btn btn-ghost mt-3 w-full"><Play className="size-4" /> Watch free preview</Link>
                )}
                {highlights.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                    {highlights.map((h) => <li key={h} className="np flex gap-2.5 text-sm"><Check className="size-4 shrink-0 text-brand" />{h}</li>)}
                  </ul>
                )}
                <a href={waLink(`Hi Pratik, I have a question about "${p.title}".`)} target="_blank" rel="noopener" className="np mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-muted hover:text-brand"><WhatsApp className="size-4" /> प्रश्न छ? WhatsApp गर्नुहोस्</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="wrap grid gap-10 py-14 lg:grid-cols-[1fr_400px]">
        <div className="space-y-14">
          {outcomes.length > 0 && (
            <section className="card p-8">
              <h2 className="text-2xl font-extrabold"><Np>तपाईं के सिक्नुहुन्छ</Np></h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {outcomes.map((o) => <li key={o} className="np flex gap-3"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand"><Check className="size-3.5" /></span>{o}</li>)}
              </ul>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-extrabold"><Np>विवरण</Np></h2>
            <div className="np prose-np mt-4 text-lg text-ink-2">{p.description.split(/\n\n+/).map((para, i) => <p key={i}>{para}</p>)}</div>
          </section>

          {p.modules.length > 0 && (
            <section>
              <div className="flex items-end justify-between">
                <h2 className="text-2xl font-extrabold"><Np>पाठ्यक्रम</Np> <span className="text-muted">· Curriculum</span></h2>
                <span className="text-sm text-muted">{p.modules.length} modules · {lessons.length} videos</span>
              </div>
              <div className="mt-6 space-y-3">
                {p.modules.map((m, mi) => (
                  <details key={m.id} open={mi === 0} className="group card overflow-hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="np font-bold">{m.title}</span>
                      <span className="flex items-center gap-3 text-sm text-muted">{m.lessons.length} videos <span className="transition group-open:rotate-180">▾</span></span>
                    </summary>
                    <ul className="divide-y divide-line border-t border-line">
                      {m.lessons.map((l) => (
                        <li key={l.id} className="flex items-center gap-3 px-6 py-3 text-sm">
                          {l.isPreview || owned ? <Play className="size-4 text-brand" /> : <Lock className="size-4 text-muted" />}
                          {l.isPreview || owned ? (
                            <Link href={`${learnHref}?lesson=${l.id}`} className="np flex-1 font-medium hover:text-brand">{l.title}</Link>
                          ) : (
                            <span className="np flex-1">{l.title}</span>
                          )}
                          {l.isPreview && !owned && <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold">Free preview</span>}
                          <span className="text-xs text-muted">{l.durationMin} min</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </section>
          )}

          {faqs.length > 0 && (
            <section>
              <h2 className="text-2xl font-extrabold"><Np>प्रश्नोत्तर</Np> <span className="text-muted">· FAQ</span></h2>
              <Faq className="mt-6" items={faqs} />
            </section>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-cream py-16">
          <div className="wrap">
            <h2 className="text-3xl font-extrabold"><Np>तपाईंलाई यो पनि मन पर्न सक्छ</Np></h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => <ProductCard key={r.id} p={r} index={i + 2} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
