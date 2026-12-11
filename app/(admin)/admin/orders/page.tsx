import Link from "next/link";
import { db } from "@/lib/db";
import { OrdersTable } from "@/components/admin/OrderRow";

const tabs = ["PENDING", "PAID", "REJECTED", "REFUNDED", "ALL"];

export default async function AdminOrders({ searchParams }: PageProps<"/admin/orders">) {
  const { status: s } = await searchParams;
  const status = typeof s === "string" && tabs.includes(s) ? s : "PENDING";
  const orders = await db.order.findMany({
    where: status === "ALL" ? {} : { status },
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { user: true, product: true },
  });
  return (
    <div>
      <h1 className="text-3xl font-extrabold">Orders</h1>
      <p className="text-muted">Check the payment in your bank/wallet app, then approve — the student gets access instantly.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link key={t} href={`/admin/orders?status=${t}`} className={`rounded-full px-4 py-2 text-sm font-semibold ${status === t ? "bg-ink text-white" : "border border-line bg-white"}`}>{t}</Link>
        ))}
      </div>
      <div className="card mt-6 overflow-hidden"><OrdersTable orders={orders} /></div>
    </div>
  );
}
