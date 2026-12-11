"use server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { createSession, deleteSession } from "@/lib/session";

export type AuthState = { error?: string; fields?: Record<string, string> } | undefined;

const safeNext = (n: FormDataEntryValue | null) => {
  const s = typeof n === "string" ? n : "";
  return s.startsWith("/") && !s.startsWith("//") ? s : "/dashboard";
};

const RegisterSchema = z.object({
  name: z.string().trim().min(2, "नाम कम्तीमा २ अक्षरको हुनुपर्छ"),
  email: z.email("Valid email लेख्नुहोस्").trim().toLowerCase(),
  phone: z.string().trim().regex(/^(\+?977)?9\d{9}$/, "Valid Nepali mobile number (98XXXXXXXX) लेख्नुहोस्"),
  password: z.string().min(8, "Password कम्तीमा ८ character को हुनुपर्छ"),
});

export async function register(_: AuthState, fd: FormData): Promise<AuthState> {
  const raw = Object.fromEntries(["name", "email", "phone", "password"].map((k) => [k, String(fd.get(k) ?? "")]));
  const parsed = RegisterSchema.safeParse(raw);
  const fields = { name: raw.name, email: raw.email, phone: raw.phone };
  if (!parsed.success) return { error: parsed.error.issues[0].message, fields };
  const { name, email, phone, password } = parsed.data;
  if (await db.user.findUnique({ where: { email } })) {
    return { error: "यो email पहिले नै registered छ। Login गर्नुहोस्।", fields };
  }
  const user = await db.user.create({
    data: { name, email, phone, passwordHash: await bcrypt.hash(password, 10) },
  });
  await createSession({ userId: user.id, role: user.role });
  redirect(safeNext(fd.get("next")));
}

export async function login(_: AuthState, fd: FormData): Promise<AuthState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return { error: "Email वा password मिलेन।", fields: { email } };
  }
  await createSession({ userId: user.id, role: user.role });
  const next = safeNext(fd.get("next"));
  redirect(user.role === "ADMIN" && next === "/dashboard" ? "/admin" : next);
}

export async function logout() {
  await deleteSession();
  redirect("/");
}
