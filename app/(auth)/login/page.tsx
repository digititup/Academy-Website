import { AuthForm } from "@/components/AuthForm";
export const metadata = { title: "Login" };
export default async function Page({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  return <AuthForm mode="login" next={typeof next === "string" ? next : undefined} />;
}
