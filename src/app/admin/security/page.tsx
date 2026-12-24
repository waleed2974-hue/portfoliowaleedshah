import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/require-admin";
import { SecuritySettings } from "./security-settings";
import { TwoFactorSetup } from "./two-factor-setup";

export const metadata: Metadata = { title: "Security" };

export default async function SecurityPage() {
  const session = await getSession(); // not requireAdmin: it redirects here
  if (!session) redirect("/admin/login");
  return (
    <main className="shell max-w-xl py-10">
      <h1 className="text-3xl font-semibold">Security</h1>
      {session.user.twoFactorEnabled ? (
        <SecuritySettings />
      ) : (
        <>
          <p className="mt-4">
            Set up two-step login to open the dashboard. You need an
            authenticator app on your phone.
          </p>
          <TwoFactorSetup />
        </>
      )}
    </main>
  );
}
