import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { npr, fmtDate } from "@/lib/format";
import { productHref, statusStyle } from "@/lib/products";

export const metadata = { title: "Orders & Payments" };

export default async function Orders({ searchParams }: PageProps<"/dashboard/orders">) {
  const user = await requireUser("/dashboard/orders");
  const { submitted } = await searchParams;
  const orders = await db.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, include: { product: true } });
  return (
    <div>
      <h1 className="text-3xl font-extrabold">Orders & Payments</h1>
      {submitted && (
        <div className="np mt-6 rounded-2xl border border-brand/30 bg-brand-50 p-5 text-brand-700">
          <b>धन्यवाद! 🙏</b> तपाईंको payment verification को लागि पठाइयो। Verify भएपछि access आफैं खुल्छ — सामान्यतया केही घण्टाभित्र।
        </div>
      )}
      <div className="card mt-6 overflow-hidden">
        {orders.length === 0 ? (
          <p className="np p-10 text-center text-muted">अहिलेसम्म कुनै order छैन। <Link href="/ai-masterclass" className="font-semibold text-brand">Courses हेर्नुहोस् →</Link></p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-cream text-xs uppercase tracking-wider text-muted">
                <tr><th className="px-5 py-3">Item</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Amount</th><th className="px-5 py-3">Reference</th><th className="px-5 py-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-5 py-4 font-semibold"><Link href={productHref(o.product)} className="hover:text-brand">{o.product.title}</Link></td>
                    <td className="px-5 py-4 text-muted">{fmtDate(o.createdAt)}</td>
                    <td className="px-5 py-4">{npr(o.amount)}</td>
                    <td className="px-5 py-4 font-mono text-xs text-muted">{o.reference ?? "—"}</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusStyle[o.status]}`}>{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
