import { typePath, type ProductType } from "./site";

export const accents: Record<string, { bg: string; fg: string; chip: string }> = {
  green: { bg: "from-brand-700 via-brand to-[#22c55e]", fg: "text-white", chip: "bg-lime text-ink" },
  ink: { bg: "from-ink via-ink-2 to-brand-900", fg: "text-white", chip: "bg-lime text-ink" },
  lime: { bg: "from-[#a8e04a] via-lime to-[#eaffb0]", fg: "text-ink", chip: "bg-ink text-lime" },
  sun: { bg: "from-[#ffb31a] via-sun to-[#ffe7a1]", fg: "text-ink", chip: "bg-ink text-sun" },
  coral: { bg: "from-[#e8452a] via-coral to-[#ffa38c]", fg: "text-white", chip: "bg-white text-ink" },
  sky: { bg: "from-[#1d6fe0] via-sky to-[#a9d3ff]", fg: "text-white", chip: "bg-white text-ink" },
  grape: { bg: "from-[#5b21b6] via-grape to-[#c4b5fd]", fg: "text-white", chip: "bg-lime text-ink" },
};

export const typeLabel: Record<string, string> = { COURSE: "Recorded Course", COHORT: "Weekly Cohort", SKILL: "AI Skill" };
export const typeLabelNp: Record<string, string> = { COURSE: "रेकर्डेड कोर्स", COHORT: "साप्ताहिक कोहर्ट", SKILL: "स्किल" };

export function productHref(p: { type: string; slug: string }) {
  return `/${typePath[p.type as ProductType] ?? "courses"}/${p.slug}`;
}

export const portraits = ["/img/pratik-tech.png", "/img/pratik-hero.png", "/img/pratik-thinking.png", "/img/pratik-reporting.png", "/img/pratik-walking.png"];

export const statusStyle: Record<string, string> = {
  PENDING: "bg-sun/25 text-[#8a6100]",
  PAID: "bg-brand-50 text-brand-700",
  REJECTED: "bg-coral/15 text-[#c2381f]",
  REFUNDED: "bg-cream text-muted",
};
