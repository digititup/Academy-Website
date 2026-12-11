import { listProducts, ownedIds } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Skills Shop (स्किल पसल) — Claude Code, Gemini, Codex & ChatGPT skills", description: "Ready-made AI skills: talking-head video editing, real estate video editing, viral clipper, thumbnails and more." };

const platforms = ["Claude Code", "Codex", "Gemini", "Gemini CLI", "ChatGPT", "Claude"];

export default async function Page({ searchParams }: PageProps<"/skills">) {
  const { p } = await searchParams;
  const user = await getCurrentUser();
  const [skills, owned] = await Promise.all([listProducts("SKILL"), ownedIds(user?.id)]);
  const active = typeof p === "string" ? p : null;
  const shown = active ? skills.filter((s) => s.platforms.includes(`"${active}"`)) : skills;
  return (
    <>
      <PageHero tone="lime" eyebrow="Skills Shop" np="स्किल पसल" en="Ready-made AI skills" sub="Claude Code, Gemini, Codex र ChatGPT का लागि बनाइएका skills। Install गर्नुहोस् र AI लाई video edit, thumbnail, clipping जस्ता काम दिनुहोस्।" />
      <section className="wrap py-12">
        <div className="flex flex-wrap gap-2">
          <a href="/skills" className={`rounded-full px-4 py-2 text-sm font-semibold ${!active ? "bg-ink text-white" : "border border-line bg-white"}`}>All</a>
          {platforms.map((x) => (
            <a key={x} href={`/skills?p=${encodeURIComponent(x)}`} className={`rounded-full px-4 py-2 text-sm font-semibold ${active === x ? "bg-ink text-white" : "border border-line bg-white"}`}>{x}</a>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s, i) => <ProductCard key={s.id} p={s} index={i + 1} owned={owned.has(s.id)} />)}
        </div>
        {shown.length === 0 && <p className="np py-20 text-center text-muted">यो platform का लागि skill छिट्टै आउँदैछ।</p>}
      </section>
    </>
  );
}
