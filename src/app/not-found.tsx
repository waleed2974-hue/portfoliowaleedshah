import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="shell py-16 md:py-28">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
        This page is not here
      </h1>
      <p className="mt-6 max-w-[50ch]">
        The address may have changed, or the project may have been taken down.
      </p>
      <Link href="/#work" className={buttonVariants({ className: "mt-8" })}>
        See the work
      </Link>
    </main>
  );
}
