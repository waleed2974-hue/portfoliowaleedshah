import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { Project } from "@/db/schema";
import { projectLabel } from "@/lib/project-schema";
import { cn } from "@/lib/utils";

/**
 * The image's own shape decides the layout: wide work fills the row, upright
 * work sits to one side with its text beside it, on alternating sides.
 */
export function ProjectFeature({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cover = project.images.find((image) => image.section === "cover");
  const wide = !cover || cover.width / cover.height >= 1.2;
  const imageAtEnd = index % 2 === 1;

  return (
    <article className="grid gap-4 md:grid-cols-12 md:gap-6">
      {cover && (
        <Reveal
          className={cn(
            wide ? "md:col-span-12" : "md:col-span-7",
            !wide && imageAtEnd && "md:order-2 md:col-start-6",
          )}
        >
          <Link
            href={`/work/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="block"
          >
            <Image
              src={cover.url}
              alt=""
              width={cover.width}
              height={cover.height}
              sizes={
                wide
                  ? "(min-width: 90rem) 85rem, 100vw"
                  : "(min-width: 90rem) 49rem, (min-width: 48rem) 58vw, 100vw"
              }
              preload={index === 0}
              className="h-auto w-full"
            />
          </Link>
        </Reveal>
      )}
      <div
        className={cn(
          wide
            ? "md:col-span-12 md:grid md:grid-cols-12 md:gap-6"
            : "self-end md:col-span-4",
          !wide && imageAtEnd && "md:order-1 md:col-start-1",
        )}
      >
        <div className={cn(wide && "md:col-span-6")}>
          <h3 className="text-2xl font-semibold md:text-3xl" dir="auto">
            <Link href={`/work/${project.slug}`} className="text-link">
              {project.title}
            </Link>
          </h3>
          <p className="text-muted">
            {projectLabel(project)}, {project.year}
          </p>
        </div>
        <p
          dir="auto"
          className={cn(
            "mt-2 max-w-[52ch]",
            wide && "md:col-span-5 md:col-start-8 md:mt-2",
          )}
        >
          {project.summary}
        </p>
      </div>
    </article>
  );
}
