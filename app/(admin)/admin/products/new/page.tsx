import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProduct({ searchParams }: PageProps<"/admin/products/new">) {
  const { type } = await searchParams;
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-extrabold">New product</h1>
      <p className="mb-6 text-muted">After creating a course, you can add modules and video lessons.</p>
      <ProductForm defaultType={typeof type === "string" ? type : "COURSE"} />
    </div>
  );
}
