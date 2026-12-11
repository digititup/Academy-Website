import "server-only";
import { db } from "./db";

export const cardSelect = {
  id: true, slug: true, type: true, status: true, title: true, titleNp: true, tagline: true, price: true, comparePrice: true,
  thumbnail: true, accent: true, duration: true, level: true, schedule: true, startDate: true, seats: true, platforms: true, category: true,
} as const;

export function listProducts(type?: string, opts: { featured?: boolean; take?: number; category?: string } = {}) {
  return db.product.findMany({
    where: {
      status: { in: ["PUBLISHED", "COMING_SOON"] },
      ...(type ? { type } : {}),
      ...(opts.featured ? { featured: true } : {}),
      ...(opts.category ? { category: opts.category } : {}),
    },
    orderBy: [{ status: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    take: opts.take,
    select: cardSelect,
  });
}

export async function ownedIds(userId?: string) {
  if (!userId) return new Set<string>();
  const e = await db.enrollment.findMany({ where: { userId }, select: { productId: true } });
  return new Set(e.map((x) => x.productId));
}
