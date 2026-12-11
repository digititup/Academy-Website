import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { cardSelect } from "@/lib/queries";
import { fmtDate } from "@/lib/format";
import { productHref } from "@/lib/products";
import { waLink } from "@/lib/site";
import { CourseArt } from "@/components/CourseArt";
import { ProductCard } from "@/components/ProductCard";
import { Np } from "@/components/Np";
import { ArrowRight, Calendar, Download, Play, Video, WhatsApp } from "@/components/Icons";

export const metadata = { title: "My Learning" };

export default async function Dashboard({ searchParams }: PageProps<"/dashboard">) {
  const user = await requireUser();
  const { welcome } = await searchParams;
  const [enrollments, pending, done] = await Promise.all([
    db.enrollment.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { product: { include: { modules: { include: { lessons: { select: { id: true } } } } } } },
    }),
    db.order.count({ where: { userId: user.id, status: "PENDING" } }),
    db.lessonProgress.findMany({ where: { userId: user.id }, select: { lessonId: true } }),
  ]);
  const doneSet = new Set(done.map((d) => d.lessonId));
  const ownedIds = enrollments.map((e) => e.productId);
  const recommended = await db.product.findMany({
    where: { status: "PUBLISHED", id: { notIn: ownedIds } },
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }],
    take: 3,
    select: cardSelect,
  });

  const courses = enrollments.filter((e) => e.product.type === "COURSE");
  const cohorts = enrollments.filter((e) => e.product.type === "COHORT");
  const skills = enrollments.filter((e) => e.product.type === "SKILL");

  return (
    <div className="space-y-12">
      <div className="relative overflow-hidden rounded-3xl bg-brand-900 p-8 text-white">
        <div className="grain absolute inset-0 opacity-40" />
        <div className="relative">
          <p className="text-3xl font-bold sm:text-4xl"><Np>नमस्ते,</Np> {user.name.split(" ")[0]} 👋</p>
          <p className="np mt-2 text-white/70">
            {enrollments.length ? `तपाईंसँग ${enrollments.length} वटा course/cohort/skill छ। आजै अर्को lesson सक्नुहोस्!` : "अहिलेसम्म कुनै course छैन। तल हेर्नुहोस् र सिक्न सुरु गर्नुहोस्!"}
          </p>
          {typeof welcome === "string" && <p className="mt-4 inline-block rounded-full bg-lime px-4 py-1.5 text-sm font-bold text-ink">🎉 Access unlocked!</p>}
          {pending > 0 && (
            <Link href="/dashboard/orders" className="np mt-4 flex w-fit items-center gap-2 rounded-full bg-sun px-4 py-1.5 text-sm font-bold text-ink">
              ⏳ {pending} payment verification pending <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      </div>

      {courses.length > 0 && (
        <section>
          <h2 className="flex items-center gap-2 text-2xl font-extrabold"><Video className="size-6 text-brand" /> My Courses</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {courses.map(({ product: p }, i) => {
              const ids = p.modules.flatMap((m) => m.lessons.map((l) => l.id));
              const completed = ids.filter((id) => doneSet.has(id)).length;
              const pct = ids.length ? Math.round((completed / ids.length) * 100) : 0;
              return (
                <Link key={p.id} href={`/learn/${p.slug}`} className="card group overflow-hidden transition hover:shadow-xl">
                  <CourseArt title={p.title} titleNp={p.titleNp} type={p.type} accent={p.accent} thumbnail={p.thumbnail} index={i} />
                  <div className="p-5">
                    <h3 className="font-bold">{p.title}</h3>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream"><div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} /></div>
                    <div className="mt-2 flex justify-between text-xs text-muted"><span>{completed}/{ids.length} lessons</span><span>{pct}%</span></div>
                    <span className="btn btn-dark mt-4 w-full"><Play className="size-4" /> {completed ? "Continue" : "Start"} learning</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {cohorts.length > 0 && (
        <section>
          <h2 className="flex items-center gap-2 text-2xl font-extrabold"><Calendar className="size-6 text-brand" /> My Live Cohorts</h2>
          <div className="mt-5 space-y-4">
            {cohorts.map(({ product: p }) => (
              <div key={p.id} className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
                <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-lime text-center leading-none">
                  <span><b className="block font-display text-2xl">{p.startDate ? new Date(p.startDate).getDate() : "—"}</b><span className="text-[10px] font-bold uppercase">{p.startDate ? new Date(p.startDate).toLocaleString("en", { month: "short" }) : ""}</span></span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="np text-sm text-muted">{p.schedule} · {fmtDate(p.startDate)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.liveLink ? <a href={p.liveLink} target="_blank" rel="noopener" className="btn btn-primary">Join live class</a> : <span className="np text-sm text-muted">Link class अघि आउँछ</span>}
                  <a href={waLink(`Hi, I'm enrolled in ${p.title}. Please add me to the WhatsApp group. (${user.email})`)} target="_blank" rel="noopener" className="btn btn-ghost"><WhatsApp className="size-4" /> Group</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="flex items-center gap-2 text-2xl font-extrabold"><Download className="size-6 text-brand" /> My Skills</h2>
          <div className="mt-5 space-y-4">
            {skills.map(({ product: p }) => (
              <div key={p.id} className="card p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div><h3 className="font-bold">{p.title}</h3><p className="np text-sm text-muted">{p.tagline}</p></div>
                  {p.downloadUrl ? (
                    <a href={p.downloadUrl} target="_blank" rel="noopener" className="btn btn-primary"><Download className="size-4" /> Download</a>
                  ) : (
                    <a href={waLink(`Hi, please send me the files for "${p.title}". (${user.email})`)} target="_blank" rel="noopener" className="btn btn-dark"><WhatsApp className="size-4" /> Get files on WhatsApp</a>
                  )}
                </div>
                {p.installGuide && <pre className="np mt-4 whitespace-pre-wrap rounded-2xl bg-cream p-4 text-sm text-ink-2">{p.installGuide}</pre>}
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-extrabold"><Np>तपाईंका लागि सिफारिस</Np></h2>
        <p className="np text-muted">अर्को skill सिक्न तयार हुनुहुन्छ?</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {recommended.map((r, i) => <ProductCard key={r.id} p={r} index={i} />)}
        </div>
        <Link href="/ai-masterclass" className="btn btn-ghost mt-6">Browse everything <ArrowRight className="size-4" /></Link>
      </section>
    </div>
  );
}
