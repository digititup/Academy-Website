import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { adminGrant, adminRevoke, setRole } from "@/app/actions/admin";
import { OrdersTable } from "@/components/admin/OrderRow";

export default async function Student({ params }: PageProps<"/admin/students/[id]">) {
  const { id } = await params;
  const me = await requireAdmin();
  const u = await db.user.findUnique({
    where: { id },
    include: { enrollments: { include: { product: true }, orderBy: { createdAt: "desc" } }, orders: { include: { product: true, user: true }, orderBy: { createdAt: "desc" } } },
  });
  if (!u) notFound();
  const owned = new Set(u.enrollments.map((e) => e.productId));
  const products = await db.product.findMany({ where: { id: { notIn: [...owned] } }, orderBy: [{ type: "asc" }, { sortOrder: "asc" }] });
  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <Link href="/admin/students" className="text-sm font-semibold text-muted">← Students</Link>
        <h1 className="mt-2 text-3xl font-extrabold">{u.name}</h1>
        <p className="text-muted">{u.email} · {u.phone ?? "no phone"} · joined {fmtDate(u.createdAt)}</p>
        {u.phone && <a href={`https://wa.me/${u.phone.replace(/\D/g, "").replace(/^9/, "9779")}`} target="_blank" rel="noopener" className="btn btn-ghost mt-3">WhatsApp student</a>}
      </div>

      <section className="card p-6">
        <h2 className="text-lg font-bold">Access</h2>
        <ul className="mt-4 divide-y divide-line">
          {u.enrollments.map((e) => (
            <li key={e.id} className="flex items-center justify-between py-3 text-sm">
              <span><b>{e.product.title}</b> <span className="text-muted">· {e.product.type} · via {e.source} · {fmtDate(e.createdAt)}</span></span>
              <form action={adminRevoke.bind(null, u.id, e.productId)}><button className="text-xs font-semibold text-coral">Revoke</button></form>
            </li>
          ))}
          {u.enrollments.length === 0 && <li className="py-3 text-sm text-muted">No access yet.</li>}
        </ul>
        <form action={adminGrant.bind(null, u.id)} className="mt-4 flex gap-2">
          <select name="productId" className="input" required defaultValue="">
            <option value="" disabled>Grant free access to…</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.type} — {p.title}</option>)}
          </select>
          <button className="btn btn-primary">Grant</button>
        </form>
      </section>

      <section className="card overflow-hidden">
        <h2 className="p-5 text-lg font-bold">Orders</h2>
        <OrdersTable orders={u.orders} />
      </section>

      {me.id !== u.id && (
        <section className="card flex items-center justify-between p-6">
          <div><b>Role: {u.role}</b><p className="text-sm text-muted">Admins can manage everything in this panel.</p></div>
          <form action={setRole.bind(null, u.id, u.role === "ADMIN" ? "STUDENT" : "ADMIN")}>
            <button className="btn btn-ghost">{u.role === "ADMIN" ? "Make student" : "Make admin"}</button>
          </form>
        </section>
      )}
    </div>
  );
}
