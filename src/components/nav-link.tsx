"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Underlines the link for the page you are on. */
export function NavLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  const current = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="text-link aria-[current=page]:decoration-current"
    >
      {children}
    </Link>
  );
}
