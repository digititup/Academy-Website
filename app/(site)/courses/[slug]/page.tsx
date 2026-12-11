import type { Metadata } from "next";
import { ProductDetail, getProduct } from "@/components/ProductDetail";

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const p = await getProduct((await params).slug, "COURSE");
  return p ? { title: p.title, description: p.tagline, openGraph: { images: [p.thumbnail ?? "/img/pratik-hero.png"] } } : {};
}

export default async function Page({ params }: PageProps<"/courses/[slug]">) {
  return <ProductDetail slug={(await params).slug} type="COURSE" />;
}
