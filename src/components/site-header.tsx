"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, LogIn, Mail, User } from "lucide-react";
import { NavLink } from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/content/site";

const links = [
  { href: "/#work", label: "Work", icon: LayoutGrid },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Mail },
];

/** A bar down the side on large screens, and under the thumb on phones. */
export function SiteHeader() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <DashboardHeader />;

  const item =
    "flex min-h-16 w-full cursor-pointer flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors duration-200 hover:bg-page hover:text-fore aria-[current=page]:bg-page aria-[current=page]:text-fore motion-reduce:transition-none md:min-h-18 md:text-sm";
  return (
    <header
      data-dock
      className="fixed inset-x-0 bottom-0 z-20 bg-fore text-page [--focus:var(--color-sheet)] md:inset-y-0 md:end-auto md:w-22"
    >
      <nav
        aria-label="Main"
        className="grid h-full grid-cols-6 md:flex md:flex-col md:justify-between"
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="grid min-h-16 place-items-center font-display text-xl font-semibold md:min-h-22 md:text-2xl"
        >
          <span>
            WS<span className="sr-only">, {site.name}, home</span>
          </span>
        </Link>
        <ul className="col-span-4 grid grid-cols-4 md:grid-cols-1">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={item}
              >
                <Icon aria-hidden="true" size={20} />
                {label}
              </Link>
            </li>
          ))}
          <li>
            {/* A full page load: the dashboard has its own script policy. */}
            <a href="/admin" className={item}>
              <LogIn aria-hidden="true" size={20} />
              Sign in
            </a>
          </li>
        </ul>
        <ThemeToggle className={item} />
      </nav>
    </header>
  );
}

function DashboardHeader() {
  return (
    <header data-dashboard className="border-b border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-4 py-2">
        <Link href="/" className="text-link font-display font-semibold">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-4 md:gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
