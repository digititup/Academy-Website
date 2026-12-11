import Link from "next/link";
import { db } from "@/lib/db";
import { npr, fmtDate } from "@/lib/format";
import { OrdersTable } from "@/components/admin/OrderRow";

export default async function AdminHome() {
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const [revenue, monthRevenue, students, pendingOrders, enrollments, products, recentUsers, top] = await Promise.all([
    db.order.aggregate({ where: { status: "PAID" }, _sum: { amount: true } }),
    db.order.aggregate({ where: { status: "PAID", paidAt: { gte: monthStart } }, _sum: { amount: true } }),
    db.user.count({ where: { role: "STUDENT" } }),
    db.order.findMany({ where: { status: "PENDING" }, orderBy: { createdAt: "desc" }, take: 8, include: { user: true, product: true } }),
    db.enrollment.count(),
    db.product.count({ where: { status: "PUBLISHED" } }),
    db.user.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    db.product.findMany({ orderBy: { enrollments: { _count: "desc" } }, take: 5, include: { _count: { select: { enrollments: true } } } }),
  ]);
  const stats = [
    { label: "Total revenue", value: `Rs ${(revenue._sum.amount ?? 0).toLocaleString("en-IN")}`, tone: "bg-brand text-white" },
    { label: "This month", value: `Rs ${(monthRevenue._sum.amount ?? 0).toLocaleString("en-IN")}`, tone: "bg-lime" },
    { label: "Students", value: students, tone: "bg-white" },
    { label: "Enrollments", value: enrollments, tone: "bg-white" },
    { label: "Pending payments", value: pendingOrders.length, tone: pendingOrders.length ? "bg-sun" : "bg-white" },
    { label: "Live products", value: products, tone: "bg-white" },
  ];
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-extrabold">Dashboard</h1><p className="text-muted">Pratik Chaudhary Academy at a glance.</p></div>
        <Link href="/admin/products/new" className="btn btn-primary">+ New product</Link>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-2xl border border-line p-5 ${s.tone}`}>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-70">{s.label}</p>
            <p className="mt-2 font-display text-2xl font-extrabold">{s.value}</p>
          </div>
        ))}
      </div>
      <section className="card overflow-hidden">
        <div className="flex items-center justify-between p-5"><h2 className="text-lg font-bold">Payments waiting for approval</h2><Link href="/admin/orders" className="text-sm font-semibold text-brand">All orders →</Link></div>
        <OrdersTable orders={pendingOrders} />
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="text-lg font-bold">Newest students</h2>
          <ul className="mt-4 divide-y divide-line">
            {recentUsers.map((u) => (
              <li key={u.id} className="flex items-center justify-between py-3 text-sm">
                <Link href={`/admin/students/${u.id}`} className="font-semibold hover:text-brand">{u.name} <span className="font-normal text-muted">· {u.email}</span></Link>
                <span className="text-xs text-muted">{fmtDate(u.createdAt)}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5">
          <h2 className="text-lg font-bold">Top products</h2>
          <ul className="mt-4 divide-y divide-line">
            {top.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-3 text-sm">
                <Link href={`/admin/products/${p.id}`} className="font-semibold hover:text-brand">{p.title}</Link>
                <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-bold">{p._count.enrollments} enrolled</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
