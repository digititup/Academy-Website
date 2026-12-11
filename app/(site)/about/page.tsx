import Image from "next/image";
import { site, waLink, channelVideos } from "@/lib/site";
import { Np } from "@/components/Np";
import { LiteYouTube } from "@/components/LiteYouTube";
import { WhatsApp, YouTube } from "@/components/Icons";

export const metadata = { title: "About Pratik Chaudhary", description: "Engineer (IOE Pulchowk), content creator, educator and founder of DigitItUp." };

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="grain absolute inset-0 opacity-40" />
        <div className="wrap relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
          <div>
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-lime">Your instructor</span>
            <h1 className="mt-5 text-5xl font-extrabold sm:text-6xl"><Np>प्रतीक चौधरी</Np></h1>
            <p className="mt-2 font-display text-2xl font-bold text-white/80">Pratik Chaudhary (Pratik Tharu)</p>
            <p className="np mt-5 max-w-xl text-lg text-white/75">
              Engineer (IOE Pulchowk Campus), content creator, educator र DigitItUp Agency का founder। Kathmandu मा बसेर tech, AI, अर्थतन्त्र, भूराजनीति र public policy का videos बनाउँछन् — जसले ४ वर्षमा <b className="text-white">5 Million+ views</b> र <b className="text-white">150,000+</b> सिक्ने community बनाएको छ।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.socials.youtube} target="_blank" rel="noopener" className="btn bg-[#ff0000] text-white"><YouTube /> YouTube</a>
              <a href={waLink("Hi Pratik, I would like to connect with you!")} target="_blank" rel="noopener" className="btn btn-ghost-dark"><WhatsApp /> WhatsApp</a>
              <a href="https://pratiktharu.com.np" target="_blank" rel="noopener" className="btn btn-ghost-dark">pratiktharu.com.np</a>
            </div>
          </div>
          <Image src="/img/pratik-thinking.png" alt="Pratik Chaudhary" width={436} height={436} className="mx-auto w-full max-w-sm rounded-[2.5rem] border-4 border-white/10" priority />
        </div>
      </section>

      <section className="wrap grid gap-5 py-20 md:grid-cols-3">
        {[
          ["🎓", "IOE Pulchowk", "नेपालको अग्रणी engineering campus बाट — जटिल systems लाई first principles मा तोडेर बुझाउने सीप।"],
          ["🎬", "DigitItUp Agency", "Founder & CEO — brands र creators का लागि viral scripting, video engines र retention-focused editing।"],
          ["🛡️", "Family-safe & transparent", "Gambling, अपशब्द, alcohol वा party sponsorship बिनाको content। हरेक दाबीको source सहित।"],
        ].map(([e, t, d]) => (
          <div key={t} className="card p-8">
            <span className="text-4xl">{e}</span>
            <h2 className="mt-4 text-xl font-bold">{t}</h2>
            <p className="np mt-2 text-muted">{d}</p>
          </div>
        ))}
      </section>

      <section className="bg-cream py-20">
        <div className="wrap">
          <h2 className="text-4xl font-extrabold"><Np>फिल्ड र स्टुडियोमा</Np></h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {["pratik-reporting", "pratik-walking", "pratik-tech", "pratik-hero"].map((i) => (
              <Image key={i} src={`/img/${i}.png`} alt="Pratik Chaudhary" width={436} height={436} className="aspect-square rounded-3xl object-cover" />
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {channelVideos.slice(0, 3).map((v) => (
              <div key={v.id} className="card overflow-hidden"><LiteYouTube id={v.id} title={v.title} /><p className="np p-4 text-sm font-semibold">{v.title}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
