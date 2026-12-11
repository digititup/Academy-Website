"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { grantAccess, markOrderPaid } from "@/lib/enroll";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const optStr = (fd: FormData, k: string) => str(fd, k) || null;
const int = (fd: FormData, k: string) => (str(fd, k) === "" ? null : Math.max(0, Math.round(Number(str(fd, k)) || 0)));
const lines = (fd: FormData, k: string) => JSON.stringify(str(fd, k).split("\n").map((s) => s.trim()).filter(Boolean));

function revalidateAll() {
  revalidatePath("/", "layout");
}

// ───────── Orders ─────────
export async function approveOrder(orderId: string) {
  await requireAdmin();
  await markOrderPaid(orderId);
  revalidateAll();
}

export async function rejectOrder(orderId: string) {
  await requireAdmin();
  await db.order.update({ where: { id: orderId }, data: { status: "REJECTED" } });
  revalidateAll();
}

export async function refundOrder(orderId: string) {
  await requireAdmin();
  const o = await db.order.update({ where: { id: orderId }, data: { status: "REFUNDED" } });
  await db.enrollment.deleteMany({ where: { userId: o.userId, productId: o.productId } });
  revalidateAll();
}

// ───────── Students ─────────
export async function adminGrant(userId: string, fd: FormData) {
  await requireAdmin();
  const productId = str(fd, "productId");
  if (!productId) return;
  await grantAccess(userId, productId, "ADMIN");
  revalidateAll();
}

export async function adminRevoke(userId: string, productId: string) {
  await requireAdmin();
  await db.enrollment.deleteMany({ where: { userId, productId } });
  revalidateAll();
}

export async function setRole(userId: string, role: "ADMIN" | "STUDENT") {
  const me = await requireAdmin();
  if (me.id === userId) return; // never demote yourself
  await db.user.update({ where: { id: userId }, data: { role } });
  revalidateAll();
}

// ───────── Products ─────────
export async function saveProduct(id: string | null, fd: FormData) {
  await requireAdmin();
  const type = str(fd, "type");
  const slug = str(fd, "slug").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  if (!slug || !str(fd, "title") || !["COURSE", "COHORT", "SKILL"].includes(type)) {
    throw new Error("Title, slug and type are required");
  }
  const faqs = str(fd, "faqs")
    .split(/\n\s*\n/)
    .map((b) => b.split("\n"))
    .filter((b) => b[0]?.trim())
    .map(([q, ...a]) => ({ q: q.replace(/^Q:\s*/i, "").trim(), a: a.join(" ").replace(/^A:\s*/i, "").trim() }));
  const start = str(fd, "startDate");
  const data = {
    type,
    slug,
    title: str(fd, "title"),
    titleNp: optStr(fd, "titleNp"),
    tagline: str(fd, "tagline"),
    description: str(fd, "description"),
    category: str(fd, "category") || "AI",
    status: str(fd, "status") || "DRAFT",
    price: int(fd, "price") ?? 0,
    comparePrice: int(fd, "comparePrice"),
    thumbnail: optStr(fd, "thumbnail"),
    accent: str(fd, "accent") || "green",
    previewVideo: optStr(fd, "previewVideo"),
    level: str(fd, "level"),
    duration: str(fd, "duration"),
    language: str(fd, "language") || "नेपाली + English",
    highlights: lines(fd, "highlights"),
    outcomes: lines(fd, "outcomes"),
    faqs: JSON.stringify(faqs),
    featured: fd.get("featured") === "on",
    sortOrder: int(fd, "sortOrder") ?? 0,
    startDate: start ? new Date(`${start}:00+05:45`) : null,
    schedule: optStr(fd, "schedule"),
    seats: int(fd, "seats"),
    liveLink: optStr(fd, "liveLink"),
    platforms: JSON.stringify(str(fd, "platforms").split(",").map((s) => s.trim()).filter(Boolean)),
    downloadUrl: optStr(fd, "downloadUrl"),
    installGuide: optStr(fd, "installGuide"),
  };
  const saved = id ? await db.product.update({ where: { id }, data }) : await db.product.create({ data });
  revalidateAll();
  redirect(`/admin/products/${saved.id}?saved=1`);
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await db.product.delete({ where: { id } });
  revalidateAll();
  redirect("/admin/products");
}

// ───────── Curriculum ─────────
export async function addModule(productId: string, fd: FormData) {
  await requireAdmin();
  const title = str(fd, "title");
  if (!title) return;
  const count = await db.module.count({ where: { productId } });
  await db.module.create({ data: { productId, title, sortOrder: count } });
  revalidateAll();
}

export async function renameModule(moduleId: string, fd: FormData) {
  await requireAdmin();
  await db.module.update({ where: { id: moduleId }, data: { title: str(fd, "title"), sortOrder: int(fd, "sortOrder") ?? 0 } });
  revalidateAll();
}

export async function deleteModule(moduleId: string) {
  await requireAdmin();
  await db.module.delete({ where: { id: moduleId } });
  revalidateAll();
}

export async function saveLesson(moduleId: string, lessonId: string | null, fd: FormData) {
  await requireAdmin();
  const data = {
    title: str(fd, "title"),
    videoUrl: optStr(fd, "videoUrl"),
    durationMin: int(fd, "durationMin") ?? 0,
    isPreview: fd.get("isPreview") === "on",
    notes: str(fd, "notes"),
    sortOrder: int(fd, "sortOrder") ?? 0,
  };
  if (!data.title) return;
  if (lessonId) await db.lesson.update({ where: { id: lessonId }, data });
  else {
    const count = await db.lesson.count({ where: { moduleId } });
    await db.lesson.create({ data: { ...data, moduleId, sortOrder: data.sortOrder || count } });
  }
  revalidateAll();
}

export async function deleteLesson(lessonId: string) {
  await requireAdmin();
  await db.lesson.delete({ where: { id: lessonId } });
  revalidateAll();
}
