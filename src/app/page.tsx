import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { ProjectFeature } from "@/components/project-feature";
import { SmoothScroll } from "@/components/smooth-scroll";
import { about, site } from "@/content/site";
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

      <section id="work" className="shell pt-8 md:pt-12">
        <h2 className="sr-only">Work</h2>
        {projects.length > 0 ? (
          <div className="grid gap-16 md:gap-28">
            {projects.map((project, index) => (
              <ProjectFeature
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="max-w-[40ch] py-6 text-xl md:text-2xl">
            Case studies are on their way. Until then, see{" "}
            <a href={site.behance} className="text-wine underline">
              my work on Behance
            </a>
            .
          </p>
        )}
      </section>

      <section className="shell grid gap-4 py-16 md:grid-cols-12 md:gap-6 md:py-28">
        <h2 className="text-2xl font-semibold md:col-span-4 md:text-3xl">
          About
        </h2>
        <div className="max-w-[60ch] md:col-span-7 md:col-start-5">
          <p>{about.bio[1]}</p>
          <p className="mt-4">{about.bio[2]}</p>
          <Link href="/about" className="text-link mt-2 font-semibold">
            More about me
          </Link>
        </div>
      </section>

      <section className="on-dark bg-wine text-paper">
        <div className="shell py-14 md:py-20">
          <h2 className="max-w-[20ch] text-3xl font-semibold md:text-5xl">
            Hiring a designer in Dubai?
          </h2>
          <p className="mt-6 flex flex-wrap gap-x-8">
            <Link href="/contact" className="text-link font-semibold text-sky">
              Send a message
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="text-link font-semibold text-sky"
            >
              {site.email}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
