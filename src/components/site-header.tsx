import Link from "next/link";
import { NavLink } from "@/components/nav-link";
import { site } from "@/content/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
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
