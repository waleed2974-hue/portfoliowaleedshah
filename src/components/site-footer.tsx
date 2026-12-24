import Link from "next/link";
import { profileLinks } from "@/components/profile-links";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-1 py-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <p className="text-muted">{site.name}, Dubai</p>
        <ul className="flex flex-wrap gap-x-8">
          {profileLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-link">
                {link.short}
              </a>
            </li>
          ))}
          <li>
            <Link href="/privacy" className="text-link">
              Privacy
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
