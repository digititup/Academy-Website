import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, hasAccess } from "@/lib/auth";
import { npr } from "@/lib/format";
import { youtubeId } from "@/lib/video";
import { toggleLesson } from "@/app/actions/student";
import { Check, Lock, Play, ArrowRight } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/learn/[slug]">) {
  const p = await db.product.findUnique({ where: { slug: (await params).slug }, select: { title: true } });
  return { title: p ? `Learn · ${p.title}` : "Learn", robots: { index: false } };
}

export default async function Learn({ params, searchParams }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const { lesson: lessonParam } = await searchParams;
  const user = await requireUser(`/learn/${slug}`);
  const product = await db.product.findUnique({
    where: { slug },
    include: { modules: { orderBy: { sortOrder: "asc" }, include: { lessons: { orderBy: { sortOrder: "asc" } } } } },
  });
  if (!product || product.type !== "COURSE") notFound();

  const access = user.role === "ADMIN" || (await hasAccess(user.id, product.id));
  const lessons = product.modules.flatMap((m) => m.lessons);
  const progress = await db.lessonProgress.findMany({ where: { userId: user.id, lessonId: { in: lessons.map((l) => l.id) } } });
  const done = new Set(progress.map((p) => p.lessonId));

  const firstOpen = lessons.find((l) => access || l.isPreview);
  const current = lessons.find((l) => l.id === lessonParam) ?? (access ? lessons.find((l) => !done.has(l.id)) ?? lessons[0] : firstOpen);
  if (!current) notFound();
  const canWatch = access || current.isPreview;
  const idx = lessons.findIndex((l) => l.id === current.id);
  const next = lessons[idx + 1];
  const yt = canWatch ? youtubeId(current.videoUrl) : null;
  const pct = lessons.length ? Math.round((done.size / lessons.length) * 100) : 0;
  const toggle = toggleLesson.bind(null, current.id, slug);

  return (
    <div className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1fr_380px]">
        <div className="min-w-0">
          <div className="relative aspect-video w-full bg-black">
            {!canWatch ? (
              <div className="absolute inset-0 grid place-items-center p-6 text-center">
                <div>
                  <Lock className="mx-auto size-10 text-lime" />
                  <p className="np mt-4 text-xl font-bold">यो lesson हेर्न course enroll गर्नुहोस्</p>
                  <Link href={`/checkout/${slug}`} className="btn btn-lime btn-lg mt-6">Enroll · {npr(product.price)}</Link>
                </div>
              </div>
            ) : yt ? (
              <iframe
                key={current.id}
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${yt}?rel=0&modestbranding=1`}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : current.videoUrl ? (
              <video key={current.id} src={current.videoUrl} controls controlsList="nodownload" className="absolute inset-0 size-full" />
            ) : (
              <div className="absolute inset-0 grid place-items-center p-6 text-center">
                <div>
                  <Play className="mx-auto size-10 text-lime" />
                  <p className="np mt-4 text-xl font-bold">यो video छिट्टै upload हुँदैछ</p>
                  <p className="np mt-1 text-white/60">Upload भएपछि यहीँ देखिन्छ। धन्यवाद धैर्यका लागि 🙏</p>
                </div>
              </div>
            )}
          </div>
          <div className="p-6 lg:p-8">
            <p className="text-sm font-semibold text-lime">Lesson {idx + 1} of {lessons.length}</p>
            <h1 className="np mt-1 font-sans text-2xl font-bold sm:text-3xl">{current.title}</h1>
            <div className="mt-5 flex flex-wrap gap-3">
              {access && (
                <form action={toggle}>
                  <button className={`btn ${done.has(current.id) ? "btn-ghost-dark" : "btn-lime"}`}>
                    <Check className="size-4" /> {done.has(current.id) ? "Completed — undo" : "Mark as complete"}
                  </button>
                </form>
              )}
              {next && (access || next.isPreview) && (
                <Link href={`/learn/${slug}?lesson=${next.id}`} className="btn btn-ghost-dark">Next lesson <ArrowRight className="size-4" /></Link>
              )}
              {!access && <Link href={`/checkout/${slug}`} className="btn btn-lime">Unlock full course · {npr(product.price)}</Link>}
            </div>
            {current.notes && canWatch && <div className="np mt-8 whitespace-pre-wrap rounded-2xl bg-white/5 p-5 text-white/80">{current.notes}</div>}
          </div>
        </div>

        <aside className="border-l border-white/10 bg-ink-2 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto">
          <div className="sticky top-0 z-10 border-b border-white/10 bg-ink-2 p-5">
            <Link href={`/courses/${slug}`} className="text-xs font-semibold text-white/50 hover:text-white">← Course page</Link>
            <h2 className="mt-1 font-bold">{product.title}</h2>
            {access && (
              <>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-lime" style={{ width: `${pct}%` }} /></div>
                <p className="mt-1.5 text-xs text-white/50">{done.size}/{lessons.length} completed · {pct}%</p>
              </>
            )}
          </div>
          {product.modules.map((m) => (
            <div key={m.id}>
              <p className="np bg-black/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white/50">{m.title}</p>
              <ul>
                {m.lessons.map((l) => {
                  const open = access || l.isPreview;
                  const active = l.id === current.id;
                  const inner = (
                    <>
                      <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[10px] ${done.has(l.id) ? "bg-lime text-ink" : active ? "bg-white text-ink" : "bg-white/10"}`}>
                        {done.has(l.id) ? <Check className="size-3" /> : open ? <Play className="size-2.5" /> : <Lock className="size-3" />}
                      </span>
                      <span className="np flex-1 text-sm leading-snug">{l.title}</span>
                      <span className="text-[11px] text-white/40">{l.durationMin}m</span>
                    </>
                  );
                  return (
                    <li key={l.id}>
                      {open ? (
                        <Link href={`/learn/${slug}?lesson=${l.id}`} className={`flex items-center gap-3 px-5 py-3 transition ${active ? "bg-brand/30" : "hover:bg-white/5"}`}>{inner}</Link>
                      ) : (
                        <span className="flex items-center gap-3 px-5 py-3 text-white/45">{inner}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
