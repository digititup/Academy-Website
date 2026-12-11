import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { npr } from "@/lib/format";
import { typeLabel, productHref } from "@/lib/products";
import { manualPayment, paymentProviders } from "@/lib/payments";
import { site, waLink } from "@/lib/site";
import { CourseArt } from "@/components/CourseArt";
import { CheckoutForm } from "@/components/CheckoutForm";
import { Lock, WhatsApp } from "@/components/Icons";

export const metadata = { title: "Checkout", robots: { index: false } };

export default async function Page({ params }: PageProps<"/checkout/[slug]">) {
  const { slug } = await params;
  const user = await requireUser(`/checkout/${slug}`);
  const p = await db.product.findUnique({ where: { slug } });
  if (!p || p.status !== "PUBLISHED") notFound();
  const owned = await db.enrollment.findUnique({ where: { userId_productId: { userId: user.id, productId: p.id } } });
  if (owned) redirect("/dashboard");

  return (
    <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_420px] lg:py-16">
      <div>
        <Link href={productHref(p)} className="text-sm font-semibold text-muted hover:text-ink">← Back</Link>
        <h1 className="mt-4 text-4xl font-extrabold">Checkout</h1>
        <p className="np mt-2 text-muted">Logged in as <b className="text-ink">{user.email}</b></p>

        {p.price > 0 ? (
          <div className="mt-8 space-y-5">
            <div className="card p-6">
              <h2 className="font-display text-lg font-bold">1. Payment method</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {paymentProviders.map((m) => (
                  <div key={m.id} className={`rounded-2xl border-2 p-4 ${m.live ? "border-brand bg-brand-50" : "border-line opacity-60"}`}>
                    <b className="block text-sm">{m.name}</b>
                    <span className="text-xs text-muted">{m.live ? "Available now" : "Connecting soon"}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-6">
              <h2 className="font-display text-lg font-bold">2. Scan & pay {npr(p.price)}</h2>
              <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="grid size-48 shrink-0 place-items-center overflow-hidden rounded-2xl border border-line bg-cream">
                  {manualPayment.qrImage ? (
                    <Image src={manualPayment.qrImage} alt="Payment QR" width={192} height={192} />
                  ) : (
                    <span className="np p-4 text-center text-sm text-muted">QR छिट्टै राखिँदैछ। अहिलेलाई WhatsApp बाट payment details लिनुहोस्।</span>
                  )}
                </div>
                <ul className="np space-y-2 text-sm text-ink-2">
                  <li>• Account: <b>{manualPayment.accountName}</b></li>
                  <li>• Amount: <b>{npr(p.price)}</b></li>
                  <li>• {manualPayment.note}</li>
                  <li>• Payment पछि transaction ID तल लेख्नुहोस्।</li>
                  <li>
                    <a href={waLink(`Hi, I want to pay for "${p.title}" (${npr(p.price)}). My account email: ${user.email}`)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 font-semibold text-brand">
                      <WhatsApp className="size-4" /> WhatsApp {site.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card p-6">
              <h2 className="font-display text-lg font-bold">3. Confirm payment</h2>
              <div className="mt-4"><CheckoutForm productId={p.id} free={false} /></div>
              <p className="np mt-4 text-xs text-muted">Verify भएपछि (सामान्यतया केही घण्टाभित्र) तपाईंको dashboard मा access तुरुन्तै खुल्छ।</p>
            </div>
          </div>
        ) : (
          <div className="card mt-8 p-6"><CheckoutForm productId={p.id} free /></div>
        )}
      </div>

      <aside>
        <div className="card overflow-hidden lg:sticky lg:top-24">
          <CourseArt title={p.title} titleNp={p.titleNp} type={p.type} accent={p.accent} thumbnail={p.thumbnail} />
          <div className="p-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">{typeLabel[p.type]}</span>
            <h2 className="mt-1 text-xl font-bold">{p.title}</h2>
            <dl className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
              {p.comparePrice && p.comparePrice > p.price && (
                <div className="flex justify-between"><dt className="text-muted">Regular price</dt><dd><s>{npr(p.comparePrice)}</s></dd></div>
              )}
              <div className="flex justify-between text-lg font-bold"><dt>Total</dt><dd>{npr(p.price)}</dd></div>
            </dl>
            <p className="mt-5 flex items-center gap-2 text-xs text-muted"><Lock className="size-3.5" /> Secure · Lifetime access after verification</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
