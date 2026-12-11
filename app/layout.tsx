import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque, Mukta } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const mukta = Mukta({ subsets: ["devanagari", "latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-mukta", display: "swap" });
const aakriti = localFont({ src: "./fonts/Aakriti-Bold.ttf", variable: "--font-aakriti-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Pratik Chaudhary Academy — AI Masterclass, Weekly Cohort & AI Skills | नेपाली", template: "%s · Pratik Chaudhary Academy" },
  description:
    "नेपालीमै AI सिक्नुहोस्। AI Masterclass recorded courses, हरेक शनिबार live Weekly Cohort, र Claude Code / Gemini / Codex skills — Pratik Chaudhary (IOE Pulchowk Engineer, DigitItUp) द्वारा।",
  icons: { icon: "/img/academy-icon.png", apple: "/img/academy-icon.png" },
  openGraph: { siteName: site.name, images: ["/img/pratik-hero.png"], locale: "ne_NP", type: "website" },
};

export const viewport: Viewport = { themeColor: "#018d2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ne" className={`${jakarta.variable} ${bricolage.variable} ${mukta.variable} ${aakriti.variable}`}>
      <body>{children}</body>
    </html>
  );
}
