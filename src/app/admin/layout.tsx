import type { Metadata } from "next";
import Link from "next/link";
import { getSession } from "@/lib/require-admin";
import { SignOutButton } from "./sign-out-button";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

const needed = ["DATABASE_URL", "BETTER_AUTH_SECRET", "ADMIN_EMAIL"];

// This only draws the frame. Every page below makes its own login check.
export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const missing = needed.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    return (
      <main className="shell max-w-3xl py-10">
        <h1 className="text-3xl font-semibold">
          The dashboard is not set up yet
        </h1>
        <p className="mt-4">
          These settings are missing: {missing.join(", ")}. The steps are in
          README.md.
        </p>
      </main>
    );
  }

  const session = await getSession();
  return (
    <>
      {session && (
        <nav aria-label="Dashboard" className="border-b border-line bg-white">
          <div className="shell flex flex-wrap items-center gap-x-6">
            <Link href="/admin" className="text-link">
              Projects
            </Link>
            <Link href="/admin/security" className="text-link">
              Security
            </Link>
            <SignOutButton />
          </div>
        </nav>
      )}
      {children}
    </>
  );
}
