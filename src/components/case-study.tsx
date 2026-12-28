import Image from "next/image";
import { Reveal } from "@/components/reveal";
import type { Project } from "@/db/schema";
import { projectLabel, type ProjectImage } from "@/lib/project-schema";

/** Used by the public page and the draft preview, so both always match. */
export function CaseStudy({
  project,
  children,
}: {
  project: Project;
  children?: React.ReactNode;
}) {
  const inSection = (section: ProjectImage["section"]) =>
    project.images.filter((image) => image.section === section);
  const [cover] = inSection("cover");
  const process = inSection("process");
  const final = inSection("final");

  const facts = [
    ["Role", project.role],
    ["Year", String(project.year)],
    ["Tools", project.tools.join(", ")],
    [project.kind === "Client work" ? "Client" : "Type", projectLabel(project)],
  ].filter(([, value]) => value);

  return (
    <main className="pb-16 md:pb-24">
      <header className="shell flex min-h-[70svh] flex-col justify-end pt-20 pb-10">
        <h1
          dir="auto"
          className="max-w-[14ch] text-[clamp(2.75rem,9vw,9rem)] leading-none font-semibold tracking-tight"
        >
          {project.title}
        </h1>
        <p dir="auto" className="mt-5 max-w-[42ch] text-xl md:text-2xl">
          {project.summary}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 md:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="font-semibold" dir="auto">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {cover && (
        <Image
          src={cover.url}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes="100vw"
          preload
          className="mx-auto h-auto max-h-[90svh] w-full max-w-[120rem] object-contain"
        />
      )}

      <Section title="The problem" text={project.problem} />
      <Section title="The key decision" text={project.decision} />
      {process.length > 0 && (
        <Section title="Process">
          <Images images={process} />
        </Section>
      )}
      {final.length > 0 && (
        <Section title="Final work">
          <Images images={final} />
        </Section>
      )}
      <Section
        title={
          project.kind === "Client work"
            ? "What happened"
            : "What I would test next"
        }
        text={project.outcome}
      />
      {children}
    </main>
  );
}

function Section({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  if (!text && !children) return null;
  return (
    <section className="shell pt-14 md:pt-20">
      <div className="grid gap-4 md:grid-cols-12 md:gap-6">
        <h2 className="text-2xl font-semibold md:col-span-4 md:text-3xl">
          {title}
        </h2>
        {text && (
          <p
            dir="auto"
            className="max-w-[68ch] whitespace-pre-line md:col-span-7 md:col-start-5"
          >
            {text}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

/** Wide images take the full row. Upright ones share a row on larger screens. */
function Images({ images }: { images: ProjectImage[] }) {
  return (
    <ul className="mt-6 grid items-start gap-5 md:mt-8 md:grid-cols-2 md:gap-6">
      {images.map((image) => {
        const wide = image.width / image.height >= 1.1;
        return (
          <li key={image.url} className={wide ? "md:col-span-2" : undefined}>
            <Reveal>
              <Image
                src={image.url}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes={
                  wide
                    ? "(min-width: 90rem) 85rem, 100vw"
                    : "(min-width: 90rem) 42rem, (min-width: 48rem) 50vw, 100vw"
                }
                className="h-auto w-full"
              />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
