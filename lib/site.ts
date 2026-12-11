export const site = {
  name: "Pratik Chaudhary Academy",
  nameNp: "प्रतीक चौधरी एकेडेमी",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "digititup@gmail.com",
  phone: "+977 9812414094",
  whatsapp: "9779812414094",
  mediaUrl: "https://media.digititup.com",
  socials: {
    youtube: "https://www.youtube.com/@PratikkChaudhary",
    facebook: "https://www.facebook.com/pratikchaudhary6",
    instagram: "https://www.instagram.com/pratikkchaudhary/",
    tiktok: "https://www.tiktok.com/@pratikkchaudhary",
    linkedin: "https://www.linkedin.com/in/pratikchaudhary1/",
  },
};

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Recent videos from youtube.com/@PratikkChaudhary */
export const channelVideos = [
  { id: "agO9_PnPO9g", title: "AI को युगमा कसरी जित्ने? watch to win in 2027!", tag: "AI" },
  { id: "1aZPqDfLEvE", title: "AI ले Nepal मा यी Jobs खाइसक्यो! तपाईंको पालो कहिले? (2026)", tag: "AI" },
  { id: "clV7OGvSolA", title: "आफैंले बनाएको AI देखेर CEO नै डराए! (Claude Update Explained)", tag: "AI" },
  { id: "5WomGTbovjw", title: "1 lakh → 45 lakh? Buffett ले सिकाएको compounding", tag: "Money" },
  { id: "8HDRIomCrkQ", title: "टेबल छैन, कुर्सी छैन, तर रेस्टुरेन्ट? Cloud Kitchen को गोप्य खेल", tag: "Business" },
  { id: "Sxfic1k8VXs", title: "Why Pilots NEVER Land During an Earthquake", tag: "Explainer" },
];

export const typePath = { COURSE: "courses", COHORT: "cohorts", SKILL: "skills" } as const;
export type ProductType = keyof typeof typePath;
