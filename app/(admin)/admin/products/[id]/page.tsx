import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { productHref } from "@/lib/products";
import { ProductForm } from "@/components/admin/ProductForm";
import { Curriculum } from "@/components/admin/Curriculum";
import { deleteProduct } from "@/app/actions/admin";

export default async function EditProduct({ params, searchParams }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const { saved } = await searchParams;
  const p = await db.product.findUnique({
    where: { id },
    include: { modules: { orderBy: { sortOrder: "asc" }, include: { lessons: { orderBy: { sortOrder: "asc" } } } }, _count: { select: { enrollments: true } } },
  });
  if (!p) notFound();
  return (
    <div className="max-w-4xl">
      <Link href="/admin/products" className="text-sm font-semibold text-muted">← Products</Link>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-extrabold">{p.title}</h1><p className="text-muted">{p.type} · {p._count.enrollments} enrolled</p></div>
        <Link href={productHref(p)} target="_blank" className="btn btn-ghost">View live page ↗</Link>
      </div>
      {saved && <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">Saved ✓</p>}
      {p.type === "COURSE" && (
        <div className="mt-6">
          <Curriculum productId={p.id} modules={p.modules} />
        </div>
      )}
      <div className="mt-8"><ProductForm p={p} /></div>
      <form action={deleteProduct.bind(null, p.id)} className="card mt-10 flex items-center justify-between border-coral/40 p-6">
        <div><b>Delete product</b><p className="text-sm text-muted">Removes it with all lessons, orders and enrollments. Prefer setting status to Draft.</p></div>
        <button className="btn border border-coral text-coral hover:bg-coral hover:text-white">Delete</button>
      </form>
    </div>
  );
}
