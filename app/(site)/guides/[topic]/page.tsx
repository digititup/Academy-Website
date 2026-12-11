import { notFound } from "next/navigation";
import { Np } from "@/components/Np";
import { Download, WhatsApp, Check } from "@/components/Icons";
import { waLink } from "@/lib/site";

const guides = {
  flood: {
    emoji: "🌊", title: "Flood Survival Guide", np: "बाढी विपद् पूर्वतयारी तथा जीवनरक्षा पुस्तिका",
    desc: "Engineer-tested, जीवन बचाउने emergency handbook — मनसुनी बाढी, flash flood र सहरी डुबानका बेला परिवार, विद्यालय र समुदायका लागि।",
    points: ["72-hour survival go-bag checklist", "पानी शुद्धीकरण र disinfection", "बिजुली सुरक्षा र evacuation नियम", "Verified Nepal emergency hotlines"],
    np_pdf: "/docs/Flood-Survival-Guide-Nepali.pdf", en_pdf: "/docs/Flood-Survival-Guide-English.pdf", tone: "from-[#0b4f8a] to-sky",
  },
  heat: {
    emoji: "☀️", title: "Heat Survival Guide", np: "गर्मी तथा लू सुरक्षा पुस्तिका",
    desc: "तराईको चर्को गर्मी र लूबाट आफू र परिवारलाई कसरी बचाउने — लक्षण, प्राथमिक उपचार र घर चिसो राख्ने उपाय।",
    points: ["Heatstroke का लक्षण र प्राथमिक उपचार", "पानी र ORS — कति, कहिले", "घर र कोठा चिसो राख्ने उपाय", "बालबालिका र वृद्धको विशेष हेरचाह"],
    np_pdf: "/docs/Heat-Survival-Guide-Nepali.pdf", en_pdf: "/docs/Heat-Survival-Guide-English.pdf", tone: "from-[#c2410c] to-sun",
  },
};

export function generateStaticParams() {
  return Object.keys(guides).map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[topic]">) {
  const g = guides[(await params).topic as keyof typeof guides];
  return g ? { title: `${g.title} — Free PDF`, description: g.desc } : {};
}

export default async function Guide({ params }: PageProps<"/guides/[topic]">) {
  const g = guides[(await params).topic as keyof typeof guides];
  if (!g) notFound();
  return (
    <section className="wrap py-16">
      <div className={`relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br ${g.tone} p-10 text-white sm:p-16`}>
        <div className="grain absolute inset-0 opacity-40" />
        <div className="relative max-w-2xl">
          <span className="text-6xl">{g.emoji}</span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-white/80">Free public resource · Pratik Chaudhary</p>
          <h1 className="mt-2 text-5xl font-extrabold">{g.title}</h1>
          <p className="mt-3 text-2xl font-bold"><Np>{g.np}</Np></p>
          <p className="np mt-4 text-lg text-white/85">{g.desc}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {g.points.map((p) => <li key={p} className="np flex gap-2"><Check className="size-5 shrink-0" />{p}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={g.np_pdf} download className="btn bg-white text-ink"><Download /> नेपालीमा PDF</a>
            <a href={g.en_pdf} download className="btn btn-ghost-dark"><Download /> English PDF</a>
            <a href={waLink(`Hi Pratik, please send me the ${g.title} PDF!`)} target="_blank" rel="noopener" className="btn btn-ghost-dark"><WhatsApp /> WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
