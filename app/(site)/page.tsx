import Link from "next/link";
import Image from "next/image";
import { listProducts, ownedIds } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { channelVideos, site, waLink } from "@/lib/site";
import { npr, fmtDate, parseList } from "@/lib/format";
import { productHref } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { LiteYouTube } from "@/components/LiteYouTube";
import { SectionHead } from "@/components/Section";
import { Np } from "@/components/Np";
import { Faq } from "@/components/Faq";
import { ArrowRight, Calendar, Check, Play, Sparkle, Users, Video, Wand, WhatsApp, YouTube, Download } from "@/components/Icons";
import { db } from "@/lib/db";

export const revalidate = 300;

const tools = ["ChatGPT", "Gemini", "Claude", "Claude Code", "Codex", "Nano Banana", "ElevenLabs", "CapCut", "Canva AI", "Perplexity", "NotebookLM", "Midjourney"];

export default async function Home() {
  const user = await getCurrentUser();
  const [courses, cohorts, skills, owned, flagship] = await Promise.all([
    listProducts("COURSE", { take: 4 }),
    listProducts("COHORT", { take: 3 }),
    listProducts("SKILL", { take: 4 }),
    ownedIds(user?.id),
    db.product.findUnique({ where: { slug: "ai-masterclass" }, include: { modules: { include: { _count: { select: { lessons: true } } } } } }),
  ]);
  const nextCohort = cohorts.find((c) => c.status === "PUBLISHED");

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="grain absolute inset-0 opacity-40" />
        <div className="absolute -left-40 -top-40 size-[36rem] rounded-full bg-brand/40 blur-[120px]" />
        <div className="absolute -bottom-40 right-0 size-[30rem] rounded-full bg-lime/20 blur-[120px]" />
        <div className="wrap relative grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.1fr_.9fr] lg:pb-28 lg:pt-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-lime" /></span>
              <span className="np">नयाँ: AI Masterclass अब उपलब्ध · हरेक शनिबार Live Cohort</span>
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
              <Np>एआई सिक्ने बेला</Np>
              <span className="mt-1 block text-lime"><Np>यही हो।</Np></span>
            </h1>
            <p className="np mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              ChatGPT, Gemini, Claude Code देखि AI agents सम्म — <b className="text-white">नेपालीमै, practical तरिकाले</b>। Recorded masterclass, शनिबारको live cohort, र ready-made AI skills — सबै एकै ठाउँमा।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ai-masterclass" className="btn btn-lime btn-lg">AI Masterclass हेर्नुहोस् <ArrowRight /></Link>
              <Link href="/cohorts" className="btn btn-ghost-dark btn-lg"><Calendar /> शनिबारको Live Class</Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[["5M+", "Video views"], ["150K+", "Community"], ["IOE", "Pulchowk Engineer"]].map(([n, l]) => (
                <div key={l}><dt className="font-display text-3xl font-extrabold text-white">{n}</dt><dd className="text-xs text-white/60">{l}</dd></div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:.15s]">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2.5rem] bg-lime" />
            <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-white/10 shadow-2xl">
              <Image src="/img/pratik-hero.png" alt="Pratik Chaudhary" width={436} height={436} priority className="w-full" />
            </div>
            {nextCohort && (
              <Link href={productHref(nextCohort)} className="absolute -bottom-8 -left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-2xl animate-float sm:-left-10">
                <span className="grid size-11 place-items-center rounded-xl bg-brand text-white"><Calendar /></span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-brand">Next live class</span>
                  <span className="block text-sm font-bold">{nextCohort.title}</span>
                  <span className="block text-xs text-muted">{fmtDate(nextCohort.startDate)} · 7 PM</span>
                </span>
              </Link>
            )}
            <div className="absolute -right-3 top-8 hidden rounded-2xl bg-ink/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <span className="flex items-center gap-2 text-sm font-bold"><YouTube className="size-5 text-[#ff3d3d]" /> @PratikkChaudhary</span>
            </div>
          </div>
        </div>

        {/* tool marquee */}
        <div className="relative border-t border-white/10 bg-black/20 py-4">
          <div className="flex w-max animate-marquee gap-10">
            {[...tools, ...tools].map((t, i) => (
              <span key={i} className="flex items-center gap-10 font-display text-lg font-bold text-white/50">{t}<Sparkle className="size-3 text-lime" /></span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 3 WAYS ───────── */}
      <section className="wrap py-20 lg:py-28">
        <SectionHead center eyebrow="३ तरिका, १ लक्ष्य" np="तपाईंलाई मिल्ने तरिकाले सिक्नुहोस्" sub="आफ्नै समयमा recorded videos, शनिबार live class, वा ready-made AI skill किनेर सिधै काम सुरु।" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            { href: "/ai-masterclass", icon: <Video />, np: "एआई मास्टरक्लास", en: "AI Masterclass", d: "Exclusive recorded videos। Lifetime access, आफ्नै गतिमा सिक्नुहोस्।", tag: "Recorded", cls: "bg-brand text-white", chip: "bg-lime text-ink" },
            { href: "/cohorts", icon: <Users />, np: "साप्ताहिक कोहर्ट", en: "Weekly Cohort", d: "हरेक शनिबार Pratik सँग live class — AI, content र अरू धेरै।", tag: "Live · शनिबार", cls: "bg-lime text-ink", chip: "bg-ink text-lime" },
            { href: "/skills", icon: <Wand />, np: "स्किल पसल", en: "Skills Shop", d: "Claude Code, Gemini, Codex, ChatGPT का लागि ready-made skills।", tag: "Plug & play", cls: "bg-ink text-white", chip: "bg-sun text-ink" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className={`group relative flex min-h-80 flex-col overflow-hidden rounded-[2rem] p-8 transition hover:-translate-y-1 ${c.cls}`}>
              <div className="grain absolute inset-0 opacity-30" />
              <div className="relative flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/15 backdrop-blur">{c.icon}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.chip}`}>{c.tag}</span>
              </div>
              <div className="relative mt-auto">
                <p className="text-4xl font-bold"><Np>{c.np}</Np></p>
                <p className="mt-1 font-display text-lg font-bold opacity-80">{c.en}</p>
                <p className="np mt-3 opacity-75">{c.d}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold">Explore <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── FLAGSHIP ───────── */}
      {flagship && (
        <section className="bg-cream py-20 lg:py-28">
          <div className="wrap grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="eyebrow"><Sparkle className="size-3.5" /> Flagship course</span>
              <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl"><Np>एआई मास्टरक्लास</Np><span className="block text-2xl text-brand sm:text-3xl">Zero to Pro</span></h2>
              <p className="np mt-4 text-lg text-muted">{flagship.tagline}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {parseList(flagship.outcomes).slice(0, 6).map((o) => (
                  <li key={o} className="np flex gap-2.5 text-sm font-medium"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="size-3" /></span>{o}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link href={productHref(flagship)} className="btn btn-primary btn-lg">Enroll now · {npr(flagship.price)} <ArrowRight /></Link>
                {flagship.comparePrice && <span className="text-muted"><s>{npr(flagship.comparePrice)}</s> <b className="text-coral">Launch offer</b></span>}
              </div>
              <p className="mt-4 text-sm text-muted">{flagship.modules.length} modules · {flagship.modules.reduce((a, m) => a + m._count.lessons, 0)} videos · Lifetime access</p>
            </div>
            <div className="relative">
              <div className="absolute -inset-3 -rotate-2 rounded-[2rem] bg-brand" />
              <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-white shadow-2xl">
                <LiteYouTube id={flagship.previewVideo ?? "agO9_PnPO9g"} title="AI Masterclass preview" />
              </div>
              <p className="np mt-6 flex items-center justify-center gap-2 text-sm font-medium text-muted"><Play className="size-4 text-brand" /> Free preview हेर्नुहोस्</p>
            </div>
          </div>
        </section>
      )}

      {/* ───────── COURSES ───────── */}
      <section className="wrap py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Recorded courses" np="एआई मास्टरक्लास सिरिज" sub="हरेक course मा exclusive videos — YouTube मा नभएका, यहीँ मात्र।" />
          <Link href="/ai-masterclass" className="btn btn-ghost">सबै courses <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((p, i) => <ProductCard key={p.id} p={p} index={i} owned={owned.has(p.id)} />)}
        </div>
      </section>

      {/* ───────── WEEKLY COHORT ───────── */}
      <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
        <div className="grain absolute inset-0 opacity-30" />
        <div className="wrap relative">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <SectionHead dark eyebrow="Weekly Cohort · Live" np="हप्ताभरि तयारी, शनिबार लाइभ" sub="हरेक हप्ता एउटा practical topic। शनिबार Pratik सँग live — सँगै बनाउने, प्रश्न सोध्ने, recording पनि पाउने।" />
              <ol className="mt-10 space-y-4">
                {[
                  ["आइत–शुक्र", "Topic announce, seat booking र pre-class material"],
                  ["शनिबार", "२–३ घण्टा live class + Q&A"],
                  ["आइतबार", "Recording, homework र WhatsApp support"],
                ].map(([d, t], i) => (
                  <li key={d} className="flex items-start gap-4">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full font-bold ${i === 1 ? "bg-lime text-ink" : "bg-white/10"}`}>{i + 1}</span>
                    <span><b className="np block text-white">{d}</b><span className="np text-sm text-white/60">{t}</span></span>
                  </li>
                ))}
              </ol>
              <Link href="/cohorts" className="btn btn-lime btn-lg mt-10">सबै cohorts हेर्नुहोस् <ArrowRight /></Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {cohorts.map((c, i) => (
                <div key={c.id} className={i === 0 ? "sm:col-span-2" : ""}><ProductCard p={c} index={i + 2} owned={owned.has(c.id)} /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── SKILLS ───────── */}
      <section className="wrap py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Skills Shop" np="स्किल पसल" title="Ready-made AI skills for Claude Code, Gemini, Codex & ChatGPT" sub="Video editing, thumbnails, clipping — install गर्नुहोस्, AI लाई काम दिनुहोस्।" />
          <Link href="/skills" className="btn btn-ghost">सबै skills <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((p, i) => <ProductCard key={p.id} p={p} index={i + 1} owned={owned.has(p.id)} />)}
        </div>
      </section>

      {/* ───────── YOUTUBE ───────── */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="From the channel" np="युट्युबबाट ताजा" sub="Free मा सिक्नुहोस् — Pratik Chaudhary YouTube channel का पछिल्ला videos।" />
            <a href={site.socials.youtube} target="_blank" rel="noopener" className="btn bg-[#ff0000] text-white hover:brightness-110"><YouTube /> Subscribe</a>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {channelVideos.map((v) => (
              <article key={v.id} className="card overflow-hidden">
                <LiteYouTube id={v.id} title={v.title} />
                <div className="p-4">
                  <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-bold uppercase text-brand-700">{v.tag}</span>
                  <h3 className="np mt-2 line-clamp-2 font-sans text-base font-semibold leading-snug">{v.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── ABOUT ───────── */}
      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="relative mx-auto grid max-w-md grid-cols-2 gap-4">
          <Image src="/img/pratik-thinking.png" alt="Pratik Chaudhary" width={436} height={436} className="mt-10 rounded-3xl" />
          <Image src="/img/pratik-reporting.png" alt="Pratik Chaudhary reporting" width={436} height={436} className="rounded-3xl" />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl bg-ink px-5 py-3 text-center text-white shadow-xl">
            <b className="font-display text-2xl text-lime">5M+</b><span className="block text-xs text-white/70">views across platforms</span>
          </div>
        </div>
        <div>
          <span className="eyebrow">Your instructor</span>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl"><Np>नमस्ते, म प्रतीक।</Np></h2>
          <p className="np mt-5 text-lg leading-relaxed text-muted">
            IOE Pulchowk बाट Engineering, DigitItUp को founder र YouTube मा <b className="text-ink">Pratik Chaudhary</b> नामले चिनिने creator। मेरो लक्ष्य एउटै हो — जटिल कुरा सरल नेपालीमा बुझाउने, र नेपालीलाई AI युगमा पछि पर्न नदिने।
          </p>
          <ul className="mt-6 space-y-3">
            {["Hype होइन, practical काम आउने कुरा मात्र", "हरेक lesson नेपालीमा, real examples सहित", "Course किनेपछि पनि support र updates"].map((x) => (
              <li key={x} className="np flex items-center gap-3 font-medium"><Check className="size-5 text-brand" />{x}</li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-dark btn-lg mt-8">Pratik को बारेमा थप <ArrowRight /></Link>
        </div>
      </section>

      {/* ───────── HOW IT WORKS ───────── */}
      <section className="bg-brand py-20 text-white lg:py-24">
        <div className="wrap">
          <SectionHead dark center eyebrow="How it works" np="३ स्टेपमा सुरु गर्नुहोस्" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["Free account बनाउनुहोस्", "Email र phone number ले १ मिनेटमा।"],
              ["Course / cohort / skill छान्नुहोस्", "QR वा online payment गर्नुहोस्।"],
              ["Dashboard मा तुरुन्तै सिक्नुहोस्", "Videos, live links, downloads — सबै एकै ठाउँमा।"],
            ].map(([t, d], i) => (
              <div key={t} className="rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur">
                <span className="font-display text-5xl font-extrabold text-lime">0{i + 1}</span>
                <h3 className="np mt-4 font-sans text-xl font-bold">{t}</h3>
                <p className="np mt-2 text-white/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FREE GUIDES + FAQ ───────── */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[.8fr_1.2fr] lg:py-28">
        <div>
          <SectionHead eyebrow="Free resources" np="निःशुल्क गाइड" sub="बाढी र गर्मीबाट बच्ने practical handbook — नेपाली र English दुवैमा।" />
          <div className="mt-8 grid gap-4">
            {[["/guides/flood", "🌊", "Flood Survival Guide", "बाढी सुरक्षा गाइड"], ["/guides/heat", "☀️", "Heat Survival Guide", "गर्मी सुरक्षा गाइड"]].map(([h, e, t, n]) => (
              <Link key={h} href={h} className="card flex items-center gap-4 p-5 transition hover:border-brand">
                <span className="grid size-12 place-items-center rounded-2xl bg-cream text-2xl">{e}</span>
                <span className="flex-1"><b className="block">{t}</b><span className="np text-sm text-muted">{n} · Free PDF</span></span>
                <Download className="size-5 text-brand" />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <SectionHead eyebrow="FAQ" np="धेरै सोधिने प्रश्न" />
          <Faq
            className="mt-8"
            items={[
              { q: "Course नेपालीमा हो?", a: "हो। सबै videos नेपालीमा, technical शब्दहरू English मा — जसरी हामी साँच्चै बोल्छौं।" },
              { q: "Payment कसरी गर्ने?", a: "Checkout मा QR बाट pay गर्नुहोस्। Verify भएपछि तपाईंको dashboard मा तुरुन्तै access खुल्छ। छिट्टै online gateway पनि जोडिँदैछ।" },
              { q: "Weekly Cohort कहिले हुन्छ?", a: "हरेक शनिबार। Time र topic cohort page मा हेर्नुहोस्। Seat limited हुन्छ।" },
              { q: "Skill भनेको के हो?", a: "Claude Code, Gemini, Codex वा ChatGPT मा install गर्ने ready-made instructions/tools — जसले AI लाई specific काम (जस्तै video edit) गर्न सिकाउँछ।" },
              { q: "Laptop चाहिन्छ?", a: "Recorded course mobile मै हेर्न सकिन्छ। Claude Code र skills का लागि laptop राम्रो।" },
            ]}
          />
        </div>
      </section>

      {/* ───────── FINAL CTA ───────── */}
      <section className="wrap pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand to-[#22c55e] p-10 text-white sm:p-16">
          <div className="grain absolute inset-0 opacity-40" />
          <Image src="/img/pratik-walking.png" alt="" width={436} height={436} className="absolute -bottom-10 right-0 hidden w-80 opacity-90 lg:block [mask-image:linear-gradient(to_top,transparent,black_30%)]" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl font-extrabold leading-tight sm:text-6xl"><Np>भोलि होइन, आजै सुरु गरौं।</Np></h2>
            <p className="np mt-4 text-lg text-white/80">Free account बनाउनुहोस् र पहिलो free lessons अहिल्यै हेर्नुहोस्।</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={user ? "/dashboard" : "/register"} className="btn btn-lime btn-lg">{user ? "Go to my dashboard" : "Join free"} <ArrowRight /></Link>
              <a href={waLink("Hi Pratik, I want to know more about the Academy courses.")} target="_blank" rel="noopener" className="btn btn-ghost-dark btn-lg"><WhatsApp /> WhatsApp मा सोध्नुहोस्</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
