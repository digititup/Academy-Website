import "server-only";
import { db } from "./db";

// Plain server helpers (NOT server actions) so they can never be invoked from the browser.
export async function grantAccess(userId: string, productId: string, source = "ORDER") {
  await db.enrollment.upsert({
    where: { userId_productId: { userId, productId } },
    update: {},
    create: { userId, productId, source },
  });
}

/** Called by admin approval today, and by the payment gateway callback later. */
export async function markOrderPaid(orderId: string, reference?: string) {
  const order = await db.order.update({
    where: { id: orderId },
    data: { status: "PAID", paidAt: new Date(), ...(reference ? { reference } : {}) },
  });
  await grantAccess(order.userId, order.productId);
  return order;
}
