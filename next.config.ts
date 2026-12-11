import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  async redirects() {
    // Keep old static-site URLs working.
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/ai-masterclass.html", destination: "/ai-masterclass", permanent: true },
      { source: "/content-masterclass.html", destination: "/courses/content-masterclass", permanent: true },
      { source: "/weekly-cohort.html", destination: "/cohorts", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/flood-survival-guide.html", destination: "/guides/flood", permanent: true },
      { source: "/heat-survival-guide.html", destination: "/guides/heat", permanent: true },
    ];
  },
};

export default nextConfig;
