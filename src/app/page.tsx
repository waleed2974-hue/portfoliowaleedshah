import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { SmoothScroll } from "@/components/smooth-scroll";
import { about, profile, site } from "@/content/site";
import { getPublishedProjects } from "@/lib/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Runs before the hero is painted, so a returning visitor never sees it move.
const heroSeen = `try{if(sessionStorage.getItem("hero-seen"))document.documentElement.dataset.heroSeen=""}catch{}`;

export default async function HomePage() {
  const projects = await getPublishedProjects();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    jobTitle: "Graphic and UI/UX designer",
    url: site.url,
    email: `mailto:${site.email}`,
    image: new URL(profile.image.src, site.url).href,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    sameAs: [site.behance, site.linkedin].filter(Boolean),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <script dangerouslySetInnerHTML={{ __html: heroSeen }} />
      <SmoothScroll />
      <Hero />

      <section className="bg-ground text-paper">
        <h2 className="sr-only">At a glance</h2>
        <ul className="shell grid grid-cols-2 gap-x-6 gap-y-6 pt-10 pb-14 md:grid-cols-4 md:pt-14 md:pb-20">
          {about.facts.map((fact) => (
            <li key={fact.title} className="border-t-2 border-current pt-3">
              <p className="font-display text-xl leading-snug font-semibold md:text-2xl">
                {fact.title}
              </p>
              <p>{fact.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="shell pt-16 md:pt-28">
        <h2 className="mb-8 text-[clamp(3.5rem,13vw,13rem)] leading-[0.95] font-semibold tracking-tight md:mb-12">
          Work
        </h2>
        {projects.length > 0 ? (
          <ProjectGrid projects={projects} />
        ) : (
          <p className="max-w-[22ch] font-display text-3xl leading-tight font-semibold md:text-6xl">
            Case studies are on their way. Until then, see{" "}
            <a href={site.behance} className="text-accent underline">
              my work on Behance
            </a>
            .
          </p>
        )}
      </section>

      <section className="shell pt-28 md:pt-48">
        <h2 className="text-xl font-semibold md:text-2xl">What I design</h2>
        <ul className="mt-4 border-t border-line md:mt-6">
          {about.services.map((service) => (
            <li
              key={service.title}
              className="group grid items-center gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-6 md:py-8"
            >
              <h3 className="text-[clamp(2rem,4.6vw,4.75rem)] leading-[1.08] font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-3 motion-reduce:transition-none md:col-span-8">
                {service.title}
              </h3>
              <p className="max-w-[38ch] md:col-span-4">{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section

        className="shell grid gap-8 pt-28 md:grid-cols-12 md:gap-6 md:pt-48"
      >
        <h2 className="self-start text-4xl leading-[1.05] font-semibold tracking-tight md:sticky md:top-10 md:col-span-5 md:text-7xl">
          How a project moves
        </h2>
        <ol className="grid gap-6 md:col-span-7">
          {about.process.map((step, index) => (
            <li
              key={step.title}
              className="sticky flex min-h-64 flex-col justify-between gap-6 border-t border-page/40 bg-fore p-6 text-page md:min-h-[24rem] md:p-10"
              style={{ top: `${1.5 + index * 1.25}rem` }}
            >
              <span
                aria-hidden="true"
                className="font-display text-7xl leading-none font-semibold md:text-9xl"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-2xl leading-tight font-semibold md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[40ch] md:text-xl">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell pt-28 md:pt-48">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="relative aspect-square overflow-hidden md:col-span-5 md:self-start">
            {/* Enlarged from the top, so only the head and shoulders show. */}
            <Image
              src={profile.image}
              alt={profile.alt}
              fill
              sizes="(min-width: 48rem) 70vw, 180vw"
              className="origin-[50%_2%] scale-190 object-cover object-top"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-xl font-semibold md:text-2xl">About</h2>
            <p className="mt-4 font-display text-2xl leading-snug font-semibold lg:text-4xl lg:leading-[1.25]">
              {about.bio[1]}
            </p>
            <Link
              href="/about"
              className="text-link mt-6 text-xl font-semibold"
            >
              More about me
            </Link>
          </div>
        </div>
      </section>

      <section data-sheet className="mt-28 bg-sheet text-on-sheet md:mt-48">
        <div className="shell py-16 md:py-28">
          <h2 className="max-w-[11ch] text-[clamp(3rem,11vw,11rem)] leading-[0.98] font-semibold tracking-tight">
            Hiring a designer in Dubai?
          </h2>
          <p className="mt-8 flex flex-wrap gap-3 md:mt-12">
            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center rounded-control border-2 border-on-sheet bg-on-sheet text-sheet px-6 font-semibold transition-colors duration-200 hover:bg-transparent hover:text-on-sheet motion-reduce:transition-none"
            >
              Send a message
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-14 items-center rounded-control border-2 border-current px-4 text-base break-all md:px-6 md:text-lg font-semibold transition-colors duration-200 hover:border-on-sheet hover:bg-on-sheet hover:text-sheet motion-reduce:transition-none"
            >
              {site.email}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
