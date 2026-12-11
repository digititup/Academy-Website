"use server";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentUser, hasAccess } from "@/lib/auth";

export async function toggleLesson(lessonId: string, slug: string) {
  const user = await getCurrentUser();
  if (!user) return;
  const lesson = await db.lesson.findUnique({ where: { id: lessonId }, include: { module: true } });
  if (!lesson) return;
  if (user.role !== "ADMIN" && !(await hasAccess(user.id, lesson.module.productId))) return;
  const key = { userId_lessonId: { userId: user.id, lessonId } };
  const done = await db.lessonProgress.findUnique({ where: key });
  if (done) await db.lessonProgress.delete({ where: key });
  else await db.lessonProgress.create({ data: { userId: user.id, lessonId } });
  revalidatePath(`/learn/${slug}`);
}

export type ProfileState = { ok?: string; error?: string } | undefined;

export async function updateProfile(_: ProfileState, fd: FormData): Promise<ProfileState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Login required" };
  const name = String(fd.get("name") ?? "").trim();
  const phone = String(fd.get("phone") ?? "").trim();
  if (name.length < 2) return { error: "नाम लेख्नुहोस्।" };
  await db.user.update({ where: { id: user.id }, data: { name, phone } });
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("password") ?? "");
  if (next) {
    if (next.length < 8) return { error: "नयाँ password कम्तीमा ८ character।" };
    const full = await db.user.findUniqueOrThrow({ where: { id: user.id } });
    if (!(await bcrypt.compare(current, full.passwordHash))) return { error: "Current password मिलेन।" };
    await db.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(next, 10) } });
  }
  revalidatePath("/dashboard");
  return { ok: "Profile saved ✓" };
}
