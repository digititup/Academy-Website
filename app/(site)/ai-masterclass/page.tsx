import { listProducts, ownedIds } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { Check } from "@/components/Icons";

export const metadata = { title: "AI Masterclass — Recorded AI courses in Nepali", description: "Exclusive recorded AI courses in Nepali: ChatGPT, Gemini, Claude Code, AI for creators. Lifetime access." };

export default async function Page() {
  const user = await getCurrentUser();
  const [courses, owned] = await Promise.all([listProducts("COURSE"), ownedIds(user?.id)]);
  const ai = courses.filter((c) => c.category === "AI");
  const other = courses.filter((c) => c.category !== "AI");
  return (
    <>
      <PageHero eyebrow="Recorded · Exclusive videos" np="एआई मास्टरक्लास" en="AI Masterclass" sub="YouTube मा नभएका exclusive videos। एकपटक किन्नुहोस्, lifetime हेर्नुहोस् — आफ्नै समयमा, आफ्नै गतिमा।">
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/80">
          {["Lifetime access", "HD videos", "नेपालीमा", "Certificate", "Free updates"].map((x) => <span key={x} className="np flex items-center gap-1.5"><Check className="size-4 text-lime" />{x}</span>)}
        </div>
      </PageHero>
      <section className="wrap py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ai.map((p, i) => <ProductCard key={p.id} p={p} index={i} owned={owned.has(p.id)} />)}
        </div>
        {other.length > 0 && (
          <>
            <h2 className="mt-20 text-3xl font-extrabold">More masterclasses</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {other.map((p, i) => <ProductCard key={p.id} p={p} index={i + 3} owned={owned.has(p.id)} />)}
            </div>
          </>
        )}
      </section>
    </>
  );
}
