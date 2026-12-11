/* Seeds the super admin and the starter catalogue. Safe to re-run:
   products are upserted by slug and curricula are only created once. */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();
const J = (v: unknown) => JSON.stringify(v);

function nextSaturday() {
  const d = new Date();
  const diff = (6 - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + diff);
  d.setUTCHours(13, 15, 0, 0); // 7:00 PM Nepal time
  return d;
}
function inWeeks(n: number) {
  const d = nextSaturday();
  d.setDate(d.getDate() + 7 * n);
  return d;
}

type Curriculum = { title: string; lessons: { title: string; min: number; preview?: boolean; video?: string; notes?: string }[] }[];

const aiFaqs = [
  { q: "Coding आउनुपर्छ?", a: "पर्दैन। Course पूरै zero बाट सुरु हुन्छ। Phone वा laptop र internet भए पुग्छ।" },
  { q: "Videos कति समयसम्म हेर्न पाइन्छ?", a: "एकपटक purchase गरेपछि lifetime access। नयाँ update हरू पनि free मा पाउनुहुन्छ।" },
  { q: "Payment कसरी गर्ने?", a: "Checkout मा QR / online payment बाट। Payment verify भएपछि तपाईंको dashboard मा course तुरुन्तै खुल्छ।" },
  { q: "Certificate पाइन्छ?", a: "Course सकेपछि Pratik Chaudhary Academy को completion certificate पाउनुहुन्छ।" },
];

const products = [
  // ───────────────────────── AI MASTERCLASS (recorded) ─────────────────────────
  {
    slug: "ai-masterclass",
    type: "COURSE",
    category: "AI",
    title: "AI Masterclass: Zero to Pro",
    titleNp: "एआई मास्टरक्लास",
    tagline: "ChatGPT, Gemini, Claude देखि AI Agents सम्म — नेपालीमै, step-by-step। काम २x छिटो, quality २x राम्रो।",
    description:
      "यो Pratik Chaudhary Academy को flagship recorded course हो। AI ले Nepal मा jobs परिवर्तन गरिरहेको छ — डराउने होइन, सिकेर अघि बढ्ने बेला हो।\n\nयस masterclass मा तपाईंले AI ले कसरी सोच्छ भन्ने कुरा बुझ्नुहुन्छ, professional-level prompting सिक्नुहुन्छ, image/voice/video बनाउनुहुन्छ, र अन्त्यमा आफ्नै AI workflow र agents बनाउनुहुन्छ — कुनै coding बिना।\n\nसबै videos exclusive छन् — YouTube मा नभएका, यही course का लागि मात्र record गरिएका।",
    price: 4999,
    comparePrice: 9999,
    accent: "green",
    previewVideo: "agO9_PnPO9g",
    level: "Beginner → Advanced",
    duration: "8+ hours · 32 videos",
    featured: true,
    sortOrder: 1,
    highlights: J(["32 exclusive HD videos", "Lifetime access + free updates", "Prompt library (200+ prompts)", "Private student community", "Completion certificate", "नेपालीमै सजिलो भाषामा"]),
    outcomes: J([
      "ChatGPT, Gemini र Claude बीचको फरक बुझेर सही tool छान्न",
      "Professional prompt engineering — chain-of-thought, roles, templates",
      "AI बाट thumbnails, posters, voiceover र video बनाउन",
      "Excel / Google Sheets, email र WhatsApp काम automate गर्न",
      "Claude Code र AI agents बाट आफ्नै tools बनाउन",
      "AI लाई freelancing / business मा प्रयोग गरेर कमाउन",
    ]),
    faqs: J(aiFaqs),
    curriculum: [
      { title: "Module 1 · AI Foundations", lessons: [
        { title: "AI को युगमा कसरी जित्ने? (Course intro)", min: 12, preview: true, video: "agO9_PnPO9g" },
        { title: "LLM भनेको के हो? AI ले कसरी सोच्छ", min: 18 },
        { title: "ChatGPT vs Gemini vs Claude — कुन कहिले?", min: 16 },
        { title: "Account setup, custom instructions र memory", min: 14 },
      ] },
      { title: "Module 2 · Prompt Engineering", lessons: [
        { title: "Perfect prompt को ५ भाग", min: 15, preview: true },
        { title: "Role, context र examples (few-shot)", min: 17 },
        { title: "Chain-of-thought र self-critique prompts", min: 19 },
        { title: "PDF, tables र लामो documents बाट काम निकाल्ने", min: 21 },
        { title: "आफ्नै prompt library बनाउने", min: 12 },
      ] },
      { title: "Module 3 · Creative AI (Image, Voice, Video)", lessons: [
        { title: "AI image generation — Gemini (Nano Banana) र अरू", min: 22 },
        { title: "YouTube thumbnail र poster AI बाट", min: 18 },
        { title: "Nepali voiceover र voice cloning", min: 16 },
        { title: "AI video र B-roll बनाउने", min: 20 },
        { title: "Subtitles र captions automatic", min: 11 },
      ] },
      { title: "Module 4 · Productivity & Automation", lessons: [
        { title: "AI ले Nepal मा यी jobs खाइसक्यो — तपाईंको plan", min: 14, preview: true, video: "1aZPqDfLEvE" },
        { title: "Email, report र proposal ५ मिनेटमा", min: 15 },
        { title: "Google Sheets / Excel + AI", min: 23 },
        { title: "WhatsApp र inquiry auto-reply workflow", min: 19 },
        { title: "Research र news summary automation", min: 17 },
      ] },
      { title: "Module 5 · Claude Code & AI Agents", lessons: [
        { title: "Claude Code के हो? (Explained)", min: 16, video: "clV7OGvSolA" },
        { title: "Install र पहिलो project", min: 20 },
        { title: "Skills भनेको के हो र कसरी प्रयोग गर्ने", min: 18 },
        { title: "आफ्नै website AI बाट बनाउने", min: 28 },
        { title: "Video editing agent — talking head edit", min: 24 },
      ] },
      { title: "Module 6 · AI बाट कमाइ", lessons: [
        { title: "Freelancing मा AI services", min: 17 },
        { title: "Local business लाई AI सेवा बेच्ने", min: 15 },
        { title: "Content creator का लागि AI workflow", min: 19 },
        { title: "Final project र certificate", min: 10 },
      ] },
    ] as Curriculum,
  },
  {
    slug: "claude-code-bootcamp",
    type: "COURSE",
    category: "AI",
    title: "Claude Code Bootcamp",
    titleNp: "क्लड कोड बुटक्याम्प",
    tagline: "Coding नजानीकनै website, tools र automation बनाउनुहोस् — Claude Code सँग।",
    description:
      "Claude Code AI को सबैभन्दा powerful tool मध्ये एक हो। यस bootcamp मा install देखि आफ्नै skills बनाउनेसम्म सिकिन्छ।\n\nतपाईंले यो course सकेपछि आफ्नै website, landing page, automation scripts र video-editing pipelines बनाउन सक्नुहुन्छ।",
    price: 2999,
    comparePrice: 5999,
    accent: "ink",
    level: "Beginner",
    duration: "4 hours · 14 videos",
    featured: true,
    sortOrder: 2,
    highlights: J(["14 exclusive videos", "Ready-made starter skills", "Website project included", "Lifetime access"]),
    outcomes: J(["Claude Code install र setup", "Prompt बाट पूरा website बनाउने", "Skills बनाउने र share गर्ने", "Files, PDFs र videos automate गर्ने"]),
    faqs: J(aiFaqs),
    curriculum: [
      { title: "Getting started", lessons: [
        { title: "Claude Code किन? (Intro)", min: 9, preview: true, video: "clV7OGvSolA" },
        { title: "Windows / Mac मा install", min: 14 },
        { title: "Terminal डराउनु पर्दैन — basics", min: 12 },
      ] },
      { title: "Build real things", lessons: [
        { title: "पहिलो website १ घण्टामा", min: 26 },
        { title: "Website online publish गर्ने", min: 15 },
        { title: "PDF / Excel automate", min: 18 },
        { title: "Images र videos batch edit", min: 20 },
      ] },
      { title: "Skills & agents", lessons: [
        { title: "Skill भनेको के हो?", min: 11 },
        { title: "आफ्नै skill बनाउने", min: 22 },
        { title: "MCP connectors", min: 17 },
        { title: "Final project", min: 15 },
      ] },
    ] as Curriculum,
  },
  {
    slug: "ai-for-content-creators",
    type: "COURSE",
    category: "AI",
    title: "AI for Content Creators",
    titleNp: "कन्टेन्ट क्रियटरका लागि एआई",
    tagline: "Script, thumbnail, edit, captions — एक्लैले पूरा YouTube/Reels channel चलाउने AI system।",
    description:
      "5M+ views ल्याएको workflow। Idea देखि upload सम्म हरेक step मा AI कसरी प्रयोग गर्ने भन्ने Pratik को आफ्नै system।",
    price: 1999,
    comparePrice: 3999,
    accent: "coral",
    level: "Beginner",
    duration: "3 hours · 12 videos",
    sortOrder: 3,
    highlights: J(["Pratik को actual workflow", "Thumbnail prompt templates", "Nepali captions workflow", "Lifetime access"]),
    outcomes: J(["Viral hook र script AI बाट", "Click हुने thumbnail बनाउने", "Long video बाट shorts/reels", "Nepali captions automatic"]),
    faqs: J(aiFaqs),
    curriculum: [
      { title: "Ideas & scripts", lessons: [
        { title: "Viral idea कसरी खोज्ने", min: 14, preview: true },
        { title: "Hook र script AI सँग", min: 18 },
      ] },
      { title: "Production", lessons: [
        { title: "Thumbnail system", min: 20 },
        { title: "AI editing र captions", min: 22 },
        { title: "Long video → 10 shorts", min: 19 },
      ] },
    ] as Curriculum,
  },
  {
    slug: "content-masterclass",
    type: "COURSE",
    category: "CONTENT",
    status: "COMING_SOON",
    title: "Content Masterclass",
    titleNp: "कन्टेन्ट मास्टरक्लास",
    tagline: "Storytelling, camera, editing र growth — 0 बाट 5M+ views सम्मको पूरा journey।",
    description: "छिट्टै आउँदैछ। Notify गर्न WhatsApp मा message गर्नुहोस्।",
    price: 5999,
    accent: "sun",
    level: "All levels",
    duration: "Coming 2027",
    sortOrder: 9,
    highlights: J(["Storytelling frameworks", "Camera & lighting at home", "Editing for retention", "Growth & monetisation"]),
    outcomes: J([]),
    faqs: J([]),
    curriculum: [] as Curriculum,
  },

  // ───────────────────────── WEEKLY COHORTS (live, Saturday) ─────────────────────────
  {
    slug: "ai-weekly-cohort",
    type: "COHORT",
    category: "AI",
    title: "AI Weekly Cohort",
    titleNp: "एआई साप्ताहिक कोहर्ट",
    tagline: "हरेक शनिबार live class — Pratik सँग सिधै सिक्नुहोस्, प्रश्न सोध्नुहोस्, सँगै बनाउनुहोस्।",
    description:
      "हप्ताभरि marketing, शनिबार live class। हरेक cohort मा एउटा practical AI topic लाई २ घण्टामा पूरा गरिन्छ — सँगै बनाइन्छ, homework दिइन्छ, र recording पनि पाइन्छ।\n\nSeats limited छन् ताकि सबैको प्रश्नको जवाफ दिन सकियोस्।",
    price: 1499,
    comparePrice: 2499,
    accent: "lime",
    level: "All levels",
    duration: "2 hours live",
    featured: true,
    sortOrder: 1,
    schedule: "हरेक शनिबार · 7:00–9:00 PM",
    seats: 40,
    startDate: nextSaturday(),
    liveLink: "https://meet.google.com/",
    highlights: J(["Live on Zoom / Google Meet", "Class recording पाइन्छ", "Q&A with Pratik", "Practice homework", "WhatsApp support group"]),
    outcomes: J(["यो हप्ताको topic: AI बाट काम २x छिटो", "ChatGPT + Gemini + Claude live demo", "आफ्नै prompt templates", "अर्को हप्ताको लागि action plan"]),
    faqs: J([
      { q: "Class छुट्यो भने?", a: "Recording तपाईंको dashboard मा राखिन्छ।" },
      { q: "Live link कहाँ पाइन्छ?", a: "Payment verify भएपछि dashboard मा र WhatsApp मा।" },
    ]),
    curriculum: [] as Curriculum,
  },
  {
    slug: "claude-code-live-cohort",
    type: "COHORT",
    category: "AI",
    title: "Claude Code Live Build",
    titleNp: "क्लड कोड लाइभ बिल्ड",
    tagline: "शनिबार बिहान — Claude Code बाट live मा website र automation बनाउने hands-on class।",
    description: "Laptop लिएर आउनुहोस्। Class सकिँदा तपाईंसँग आफ्नै website live हुनेछ।",
    price: 1999,
    accent: "ink",
    level: "Beginner",
    duration: "3 hours live",
    sortOrder: 2,
    schedule: "शनिबार · 10:00 AM–1:00 PM",
    seats: 25,
    startDate: inWeeks(1),
    liveLink: "https://meet.google.com/",
    highlights: J(["Hands-on, laptop required", "Website live by end of class", "Recording included"]),
    outcomes: J(["Claude Code setup", "Website build & publish", "Custom skill"]),
    faqs: J([]),
    curriculum: [] as Curriculum,
  },
  {
    slug: "content-creation-cohort",
    type: "COHORT",
    category: "CONTENT",
    status: "COMING_SOON",
    title: "Content Creation Cohort",
    titleNp: "कन्टेन्ट क्रियसन कोहर्ट",
    tagline: "Phone बाट professional video — shoot, edit, post। Live feedback सहित।",
    description: "छिट्टै आउँदैछ।",
    price: 1499,
    accent: "sun",
    level: "All levels",
    duration: "2 hours live",
    sortOrder: 3,
    schedule: "शनिबार · 4:00–6:00 PM",
    seats: 40,
    startDate: inWeeks(3),
    highlights: J(["Live video critique", "Editing walkthrough"]),
    outcomes: J([]),
    faqs: J([]),
    curriculum: [] as Curriculum,
  },

  // ───────────────────────── SKILLS (स्किल पसल) ─────────────────────────
  {
    slug: "talking-head-video-editing-skill",
    type: "SKILL",
    category: "VIDEO",
    title: "Talking-Head Video Editing Skill",
    titleNp: "टकिङ हेड भिडियो एडिट",
    tagline: "Raw video दिनुहोस् — silence काट्ने, 9:16 crop, designed captions सहित reel तयार। ५ style सहित।",
    description:
      "Claude Code मा install गर्ने ready-made skill। Raw talking-head footage बाट silences र retakes काट्छ, face-tracking crop गर्छ, word-synced captions राख्छ र render गर्छ।\n\nStyles: Editorial Gold, Minimal Paper, Neon Quote, Listicle Pop, Brand Glow।",
    price: 1499,
    comparePrice: 2999,
    accent: "grape",
    level: "Plug & play",
    duration: "Install in 5 min",
    featured: true,
    sortOrder: 1,
    platforms: J(["Claude Code", "Codex"]),
    downloadUrl: "",
    installGuide: "1. Zip download गर्नुहोस्।\n2. ~/.claude/skills/ भित्र extract गर्नुहोस्।\n3. Claude Code खोलेर भन्नुहोस्: \"edit this talking head video\"।",
    highlights: J(["5 premium caption styles", "Auto silence & retake cut", "Face-tracked 9:16 crop", "Free updates"]),
    outcomes: J(["Raw → ready reel in minutes", "Consistent brand look", "No manual editing"]),
    faqs: J([{ q: "कुन software चाहिन्छ?", a: "Claude Code (वा Codex) र free tools। Install guide दिइन्छ।" }]),
    curriculum: [] as Curriculum,
  },
  {
    slug: "real-estate-video-editing-skill",
    type: "SKILL",
    category: "VIDEO",
    title: "Real Estate Video Editing Skill",
    titleNp: "रियल इस्टेट भिडियो एडिट",
    tagline: "घर/जग्गाको clips दिनुहोस् — price, location र features सहित luxury property reel तयार।",
    description: "Property walkthrough clips बाट premium real-estate reel: location title, price tags, room labels, music र CTA।",
    price: 1999,
    accent: "sky",
    level: "Plug & play",
    duration: "Install in 5 min",
    sortOrder: 2,
    platforms: J(["Claude Code", "Gemini CLI"]),
    downloadUrl: "",
    installGuide: "Download पछि dashboard मा install guide हेर्नुहोस्।",
    highlights: J(["Price & location overlays", "Room labels", "Music + CTA end card"]),
    outcomes: J(["Agents का लागि छिटो listing videos"]),
    faqs: J([]),
    curriculum: [] as Curriculum,
  },
  {
    slug: "viral-clipper-skill",
    type: "SKILL",
    category: "VIDEO",
    title: "Viral Clipper — Nepali Captions",
    titleNp: "भाइरल क्लिपर",
    tagline: "YouTube/Podcast link दिनुहोस् — Aakriti font मा Nepali captions सहित 9:16 shorts तयार।",
    description: "लामो video बाट viral moments खोजेर face-tracked vertical shorts, animated Nepali captions, hook headline र posting kit बनाउँछ।",
    price: 1499,
    comparePrice: 2499,
    accent: "coral",
    level: "Plug & play",
    duration: "Install in 5 min",
    featured: true,
    sortOrder: 3,
    platforms: J(["Claude Code"]),
    downloadUrl: "",
    installGuide: "Download पछि dashboard मा install guide हेर्नुहोस्।",
    highlights: J(["Nepali Aakriti captions", "Auto viral-moment finder", "Titles + hashtags kit"]),
    outcomes: J(["1 podcast → 10 shorts"]),
    faqs: J([]),
    curriculum: [] as Curriculum,
  },
  {
    slug: "youtube-thumbnail-skill",
    type: "SKILL",
    category: "DESIGN",
    title: "YouTube Thumbnail Skill",
    titleNp: "थम्बनेल स्किल",
    tagline: "News-explainer style thumbnails — red box headline, real people & places, Nepali/English text।",
    description: "Topic दिनुहोस्, skill ले image prompts लेख्छ, Gemini (Nano Banana) बाट generate गर्छ र headline stamp गर्छ।",
    price: 999,
    accent: "sun",
    level: "Plug & play",
    duration: "Install in 5 min",
    sortOrder: 4,
    platforms: J(["Claude Code", "Gemini"]),
    downloadUrl: "",
    installGuide: "Download पछि dashboard मा install guide हेर्नुहोस्।",
    highlights: J(["Explainer-style layouts", "Nepali headline support", "Title suggestions"]),
    outcomes: J(["High-CTR thumbnails in minutes"]),
    faqs: J([]),
    curriculum: [] as Curriculum,
  },
  {
    slug: "chatgpt-business-prompt-pack",
    type: "SKILL",
    category: "BUSINESS",
    title: "Nepali Business Prompt Pack",
    titleNp: "बिजनेस प्रम्प्ट प्याक",
    tagline: "Shop, restaurant, consultancy का लागि 200+ ready prompts — ChatGPT/Gemini मा copy-paste।",
    description: "Marketing post, customer reply, menu, offer letter, social media calendar — नेपाली business का लागि बनाइएका prompts।",
    price: 499,
    accent: "green",
    level: "Copy & paste",
    duration: "Instant",
    sortOrder: 5,
    platforms: J(["ChatGPT", "Gemini", "Claude"]),
    downloadUrl: "",
    installGuide: "PDF download गरेर prompt copy गर्नुहोस्।",
    highlights: J(["200+ prompts", "Nepali + English", "Notion & PDF"]),
    outcomes: J([]),
    faqs: J([]),
    curriculum: [] as Curriculum,
  },
];

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "digititup@gmail.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error("Set ADMIN_PASSWORD in .env before seeding");
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    await db.user.update({ where: { email }, data: { role: "ADMIN" } });
  } else {
    await db.user.create({ data: { email, name: "Pratik Chaudhary", role: "ADMIN", passwordHash: await bcrypt.hash(password, 10) } });
  }
  console.log(`Super admin ready: ${email}`);

  for (const { curriculum, ...p } of products) {
    const prod = await db.product.upsert({ where: { slug: p.slug }, update: {}, create: p });
    const count = await db.module.count({ where: { productId: prod.id } });
    if (count === 0 && curriculum.length) {
      for (const [mi, m] of curriculum.entries()) {
        await db.module.create({
          data: {
            productId: prod.id,
            title: m.title,
            sortOrder: mi,
            lessons: {
              create: m.lessons.map((l, li) => ({
                title: l.title, durationMin: l.min, isPreview: !!l.preview, videoUrl: l.video ?? null, notes: l.notes ?? "", sortOrder: li,
              })),
            },
          },
        });
      }
    }
  }
  console.log(`Catalogue ready: ${products.length} products`);
}

main().finally(() => db.$disconnect());
