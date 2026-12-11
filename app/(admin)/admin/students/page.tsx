import Link from "next/link";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/format";

export default async function Students({ searchParams }: PageProps<"/admin/students">) {
  const { q: rq } = await searchParams;
  const q = typeof rq === "string" ? rq.trim() : "";
  const users = await db.user.findMany({
    where: q ? { OR: [{ name: { contains: q } }, { email: { contains: q } }, { phone: { contains: q } }] } : {},
    orderBy: { createdAt: "desc" },
    take: 300,
    include: { _count: { select: { enrollments: true, orders: true } } },
  });
  return (
    <div>
      <h1 className="text-3xl font-extrabold">Students</h1>
      <form className="mt-6 flex max-w-md gap-2">
        <input name="q" defaultValue={q} placeholder="Search name, email or phone" className="input" />
        <button className="btn btn-dark">Search</button>
      </form>
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-5 py-3">Name</th><th className="px-5 py-3">Phone</th><th className="px-5 py-3">Joined</th><th className="px-5 py-3">Owns</th><th className="px-5 py-3">Orders</th><th className="px-5 py-3">Role</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-4"><Link href={`/admin/students/${u.id}`} className="font-semibold hover:text-brand">{u.name}</Link><span className="block text-xs text-muted">{u.email}</span></td>
                <td className="px-5 py-4">{u.phone ?? "—"}</td>
                <td className="px-5 py-4 text-muted">{fmtDate(u.createdAt)}</td>
                <td className="px-5 py-4">{u._count.enrollments}</td>
                <td className="px-5 py-4">{u._count.orders}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${u.role === "ADMIN" ? "bg-ink text-lime" : "bg-cream"}`}>{u.role}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="p-10 text-center text-muted">No students found.</p>}
      </div>
    </div>
  );
}
