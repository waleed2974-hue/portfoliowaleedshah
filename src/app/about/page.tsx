import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { about, profile, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.fullName} is a graphic and UI/UX designer in Dubai with 6 years of freelance experience.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const [first, ...rest] = about.bio;
  return (
    <main className="shell py-8 md:py-10">
      <h1 className="text-[clamp(3.5rem,13vw,13rem)] leading-[0.95] font-semibold tracking-tight">
        About
      </h1>
      <div className="mt-8 grid items-end gap-10 md:mt-12 md:grid-cols-12 md:gap-10">
        <Image
          src={profile.image}
          alt={profile.alt}
          sizes="(min-width: 48rem) 38vw, 100vw"
          preload
          className="h-auto w-full md:order-2 md:col-span-5"
        />
        <div className="md:col-span-7">
          <p className="max-w-[20ch] font-display text-3xl leading-tight font-semibold lg:text-6xl">
            {first}
          </p>
          <div className="mt-8 grid max-w-[56ch] gap-4 md:mt-12 lg:text-xl">
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {site.cv && (
              <a href={site.cv} download className={buttonVariants({ className: "min-h-14 px-8" })}>
                Download my CV (PDF)
              </a>
            )}
            <Link
              href="/contact"
              className={buttonVariants({
                variant: site.cv ? "outline" : "default",
                className: "min-h-14 px-8",
              })}
            >
              Contact me
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-14 md:mt-36 md:grid-cols-12 md:gap-6">
        <List title="Skills" items={about.skills} className="md:col-span-7" />
        <List
          title="Education"
          items={about.education}
          className="md:col-span-5"
        />
      </div>
    </main>
  );
}

function List({
  title,
  items,
  className,
}: {
  title: string;
  items: string[];
  className: string;
}) {
  return (
    <section className={className}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-3 border-t border-line">
        {items.map((item) => (
          <li
            key={item}
            className="border-b border-line py-4 font-display text-xl leading-snug font-semibold md:text-3xl"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
