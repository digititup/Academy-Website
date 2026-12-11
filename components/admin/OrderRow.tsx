import Link from "next/link";
import { approveOrder, rejectOrder, refundOrder } from "@/app/actions/admin";
import { npr, fmtDate } from "@/lib/format";
import { statusStyle } from "@/lib/products";

type O = {
  id: string; amount: number; status: string; method: string; reference: string | null; note: string | null; createdAt: Date;
  user: { id: string; name: string; email: string; phone: string | null };
  product: { title: string; type: string };
};

export function OrderRow({ o }: { o: O }) {
  return (
    <tr className="align-top">
      <td className="px-5 py-4">
        <Link href={`/admin/students/${o.user.id}`} className="font-semibold hover:text-brand">{o.user.name}</Link>
        <span className="block text-xs text-muted">{o.user.email}</span>
        {o.user.phone && <a href={`https://wa.me/${o.user.phone.replace(/\D/g, "").replace(/^9/, "9779")}`} target="_blank" rel="noopener" className="text-xs font-semibold text-brand">{o.user.phone}</a>}
      </td>
      <td className="px-5 py-4"><b className="block">{o.product.title}</b><span className="text-xs text-muted">{o.product.type}</span></td>
      <td className="px-5 py-4 font-semibold">{npr(o.amount)}</td>
      <td className="px-5 py-4"><span className="font-mono text-xs">{o.reference ?? "—"}</span>{o.note && <span className="np mt-1 block max-w-48 text-xs text-muted">{o.note}</span>}<span className="block text-[11px] text-muted">{o.method}</span></td>
      <td className="px-5 py-4 text-xs text-muted">{fmtDate(o.createdAt, true)}</td>
      <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusStyle[o.status]}`}>{o.status}</span></td>
      <td className="px-5 py-4">
        <div className="flex gap-2">
          {o.status === "PENDING" && (
            <>
              <form action={approveOrder.bind(null, o.id)}><button className="btn btn-primary px-3 py-1.5 text-xs">Approve</button></form>
              <form action={rejectOrder.bind(null, o.id)}><button className="btn btn-ghost px-3 py-1.5 text-xs">Reject</button></form>
            </>
          )}
          {o.status === "PAID" && o.amount > 0 && <form action={refundOrder.bind(null, o.id)}><button className="btn btn-ghost px-3 py-1.5 text-xs">Refund & revoke</button></form>}
          {o.status === "REJECTED" && <form action={approveOrder.bind(null, o.id)}><button className="btn btn-ghost px-3 py-1.5 text-xs">Approve anyway</button></form>}
        </div>
      </td>
    </tr>
  );
}

export function OrdersTable({ orders }: { orders: O[] }) {
  if (!orders.length) return <p className="p-10 text-center text-muted">No orders here.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-cream text-xs uppercase tracking-wider text-muted">
          <tr><th className="px-5 py-3">Student</th><th className="px-5 py-3">Item</th><th className="px-5 py-3">Amount</th><th className="px-5 py-3">Reference</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Action</th></tr>
        </thead>
        <tbody className="divide-y divide-line">{orders.map((o) => <OrderRow key={o.id} o={o} />)}</tbody>
      </table>
    </div>
  );
}
