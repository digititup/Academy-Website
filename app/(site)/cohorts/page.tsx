import { listProducts, ownedIds } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { Np } from "@/components/Np";

export const metadata = { title: "Weekly Cohort — Live classes every Saturday", description: "हरेक शनिबार Pratik Chaudhary सँग live class — AI, Claude Code, content creation." };

export default async function Page() {
  const user = await getCurrentUser();
  const [cohorts, owned] = await Promise.all([listProducts("COHORT"), ownedIds(user?.id)]);
  const cats = [...new Set(cohorts.map((c) => c.category))];
  const catName: Record<string, string> = { AI: "AI Cohorts", CONTENT: "Content Cohorts", VIDEO: "Video Cohorts", DESIGN: "Design Cohorts", BUSINESS: "Business Cohorts" };
  return (
    <>
      <PageHero tone="ink" eyebrow="Live · हरेक शनिबार" np="साप्ताहिक कोहर्ट" en="Weekly Cohort" sub="हप्ताभरि तयारी, शनिबार live class। Pratik सँग सिधै सिक्नुहोस्, सँगै बनाउनुहोस्, प्रश्न सोध्नुहोस्। Seats limited।">
        <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {[["शनिबार", "Live class"], ["२–३ घण्टा", "Hands-on"], ["Recording", "Dashboard मा"], ["WhatsApp", "Support group"]].map(([a, b]) => (
            <div key={a} className="rounded-2xl border border-white/10 bg-white/5 p-4"><b className="np block text-lime">{a}</b><span className="np text-sm text-white/65">{b}</span></div>
          ))}
        </div>
      </PageHero>
      <section className="wrap py-16">
        {cats.map((cat) => (
          <div key={cat} className="mb-16">
            <h2 className="text-3xl font-extrabold">{catName[cat] ?? cat}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cohorts.filter((c) => c.category === cat).map((p, i) => <ProductCard key={p.id} p={p} index={i + 1} owned={owned.has(p.id)} />)}
            </div>
          </div>
        ))}
        <div className="rounded-3xl bg-cream p-8 text-center">
          <p className="text-2xl font-bold"><Np>तपाईंलाई कुन विषयमा cohort चाहियो?</Np></p>
          <p className="np mt-2 text-muted">WhatsApp मा topic suggest गर्नुहोस् — धेरैले माग गरेको topic अर्को शनिबार!</p>
        </div>
      </section>
    </>
  );
}
