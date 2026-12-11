import Link from "next/link";
import Image from "next/image";
import { site, waLink } from "@/lib/site";
import { Np } from "./Np";

export function Footer() {
  const col = "flex flex-col gap-2.5 text-sm text-white/65";
  const a = "hover:text-white transition";
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image src="/img/academy-logo-white.png" alt="Pratik Chaudhary Academy" width={300} height={110} className="h-10 w-auto" />
          <p className="mt-5 max-w-xs text-2xl font-bold leading-snug"><Np>सिक्नुहोस्, बनाउनुहोस्, अघि बढ्नुहोस्।</Np></p>
          <p className="np mt-3 max-w-sm text-sm text-white/60">
            AI, content र digital skills — नेपालीमै, practical तरिकाले। IOE Pulchowk Engineer तथा DigitItUp का founder प्रतीक चौधरीद्वारा।
          </p>
        </div>
        <div className={col}>
          <b className="mb-1 text-white">Learn</b>
          <Link className={a} href="/ai-masterclass">AI Masterclass</Link>
          <Link className={a} href="/cohorts">Weekly Cohort</Link>
          <Link className={a} href="/skills">Skills (स्किल पसल)</Link>
          <Link className={a} href="/guides/flood">Free Flood Guide</Link>
          <Link className={a} href="/guides/heat">Free Heat Guide</Link>
        </div>
        <div className={col}>
          <b className="mb-1 text-white">Academy</b>
          <Link className={a} href="/about">About Pratik</Link>
          <a className={a} href={site.mediaUrl} target="_blank" rel="noopener">Media</a>
          <Link className={a} href="/dashboard">Student Login</Link>
          <a className={a} href="https://digititup.com" target="_blank" rel="noopener">DigitItUp</a>
        </div>
        <div className={col}>
          <b className="mb-1 text-white">Contact</b>
          <a className={a} href={waLink("Hi Pratik, I have a question about the Academy.")} target="_blank" rel="noopener">WhatsApp {site.phone}</a>
          <a className={a} href={`mailto:${site.email}`}>{site.email}</a>
          <div className="mt-2 flex flex-wrap gap-3">
            {Object.entries(site.socials).map(([k, v]) => (
              <a key={k} href={v} target="_blank" rel="noopener" className="rounded-full border border-white/15 px-3 py-1 text-xs capitalize hover:bg-white/10">{k}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col justify-between gap-2 py-6 text-xs text-white/45 sm:flex-row">
          <span>© {new Date().getFullYear()} Pratik Chaudhary Academy · Kathmandu, Nepal</span>
          <span className="np">नेपालमा बनेको, नेपालीका लागि 🇳🇵</span>
        </div>
      </div>
    </footer>
  );
}
