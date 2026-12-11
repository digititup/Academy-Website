import Link from "next/link";
import { db } from "@/lib/db";
import { npr } from "@/lib/format";
import { productHref } from "@/lib/products";

export default async function AdminProducts({ searchParams }: PageProps<"/admin/products">) {
  const { type: t } = await searchParams;
  const type = typeof t === "string" ? t : undefined;
  const products = await db.product.findMany({
    where: type ? { type } : {},
    orderBy: [{ type: "asc" }, { sortOrder: "asc" }],
    include: { _count: { select: { enrollments: true, modules: true } } },
  });
  const statusTone: Record<string, string> = { PUBLISHED: "bg-brand-50 text-brand-700", COMING_SOON: "bg-sun/25 text-[#8a6100]", DRAFT: "bg-cream text-muted" };
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-extrabold">Products</h1><p className="text-muted">Courses, weekly cohorts and skills.</p></div>
        <Link href="/admin/products/new" className="btn btn-primary">+ New product</Link>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {[undefined, "COURSE", "COHORT", "SKILL"].map((x) => (
          <Link key={x ?? "all"} href={x ? `/admin/products?type=${x}` : "/admin/products"} className={`rounded-full px-4 py-2 text-sm font-semibold ${type === x ? "bg-ink text-white" : "border border-line bg-white"}`}>{x ?? "All"}</Link>
        ))}
      </div>
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-5 py-3">Title</th><th className="px-5 py-3">Type</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Price</th><th className="px-5 py-3">Enrolled</th><th className="px-5 py-3" /></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-4"><Link href={`/admin/products/${p.id}`} className="font-semibold hover:text-brand">{p.title}</Link>{p.featured && <span className="ml-2 text-xs">⭐</span>}<span className="block text-xs text-muted">/{p.slug}</span></td>
                <td className="px-5 py-4 text-xs font-bold">{p.type}{p.type === "COURSE" && <span className="block font-normal text-muted">{p._count.modules} modules</span>}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusTone[p.status]}`}>{p.status}</span></td>
                <td className="px-5 py-4 font-semibold">{npr(p.price)}</td>
                <td className="px-5 py-4">{p._count.enrollments}</td>
                <td className="px-5 py-4 text-right"><Link href={productHref(p)} target="_blank" className="text-xs font-semibold text-brand">View ↗</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
