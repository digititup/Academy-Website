"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { grantAccess } from "@/lib/enroll";

export type OrderState = { error?: string } | undefined;

export async function createOrder(_: OrderState, fd: FormData): Promise<OrderState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const productId = String(fd.get("productId") ?? "");
  const reference = String(fd.get("reference") ?? "").trim().slice(0, 120);
  const note = String(fd.get("note") ?? "").trim().slice(0, 500);
  const product = await db.product.findUnique({ where: { id: productId } });
  if (!product || product.status !== "PUBLISHED") return { error: "यो product अहिले उपलब्ध छैन।" };

  const owned = await db.enrollment.findUnique({ where: { userId_productId: { userId: user.id, productId } } });
  if (owned) redirect("/dashboard");

  if (product.price === 0) {
    await db.order.create({ data: { userId: user.id, productId, amount: 0, status: "PAID", method: "FREE", paidAt: new Date() } });
    await grantAccess(user.id, productId, "FREE");
    redirect(`/dashboard?welcome=${product.slug}`);
  }

  if (reference.length < 4) return { error: "Payment गरेपछि transaction ID / reference number लेख्नुहोस्।" };

  if (product.type === "COHORT" && product.seats) {
    const taken = await db.enrollment.count({ where: { productId } });
    if (taken >= product.seats) return { error: "माफ गर्नुहोस्, यो cohort को seats भरिइसक्यो।" };
  }

  const existing = await db.order.findFirst({ where: { userId: user.id, productId, status: "PENDING" } });
  if (existing) {
    await db.order.update({ where: { id: existing.id }, data: { reference, note } });
  } else {
    await db.order.create({ data: { userId: user.id, productId, amount: product.price, method: "MANUAL", reference, note } });
  }
  revalidatePath("/dashboard/orders");
  redirect("/dashboard/orders?submitted=1");
}
