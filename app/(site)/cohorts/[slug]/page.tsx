import type { Metadata } from "next";
import { ProductDetail, getProduct } from "@/components/ProductDetail";

export async function generateMetadata({ params }: PageProps<"/cohorts/[slug]">): Promise<Metadata> {
  const p = await getProduct((await params).slug, "COHORT");
  return p ? { title: p.title, description: p.tagline, openGraph: { images: [p.thumbnail ?? "/img/pratik-hero.png"] } } : {};
}

export default async function Page({ params }: PageProps<"/cohorts/[slug]">) {
  return <ProductDetail slug={(await params).slug} type="COHORT" />;
}
