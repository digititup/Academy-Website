import { AuthForm } from "@/components/AuthForm";
export const metadata = { title: "Create account" };
export default async function Page({ searchParams }: PageProps<"/register">) {
  const { next } = await searchParams;
  return <AuthForm mode="register" next={typeof next === "string" ? next : undefined} />;
}
