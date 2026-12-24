import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { about, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.fullName} is a graphic and UI/UX designer in Dubai with 6 years of freelance experience.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const [first, ...rest] = about.bio;
  return (
    <main className="shell py-10 md:py-16">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
        About
      </h1>
      <p className="mt-6 max-w-[28ch] text-2xl md:text-4xl md:leading-tight">
        {first}
      </p>
      <div className="mt-8 grid max-w-[62ch] gap-4">
        {rest.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {site.cv && (
          <a href={site.cv} download className={buttonVariants()}>
            Download my CV (PDF)
          </a>
        )}
        <Link
          href="/contact"
          className={buttonVariants({ variant: site.cv ? "outline" : "default" })}
        >
          Contact me
        </Link>
      </div>

      <div className="mt-14 grid gap-10 border-t border-line pt-8 md:mt-20 md:grid-cols-2 md:gap-6">
        <List title="Skills" items={about.skills} />
        <List title="Education" items={about.education} />
      </div>
    </main>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-3 grid gap-1">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
