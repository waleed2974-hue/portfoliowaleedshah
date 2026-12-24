import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/require-admin";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <main className="shell max-w-xl py-14">
      <h1 className="text-3xl font-semibold">Sign in</h1>
      <LoginForm />
    </main>
  );
}
