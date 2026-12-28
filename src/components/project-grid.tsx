import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/db/schema";
import { projectLabel } from "@/lib/project-schema";
import { cn } from "@/lib/utils";

const grid = "grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

/** The first project is four times the size. Six fill a square of nine cells. */
const tile = (index: number) =>
  cn("flex flex-col", index === 0 && "sm:col-span-2 lg:row-span-2");
const picture = (index: number) =>
  cn(
    "relative block w-full overflow-hidden aspect-[4/3]",
    index === 0 && "lg:aspect-auto lg:min-h-0 lg:flex-1",
  );

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className={grid}>
      {projects.map((project, index) => {
        const cover = project.images.find((image) => image.section === "cover");
        return (
          <li key={project.id} className={cn(tile(index), "group")}>
            <Link
              href={`/work/${project.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className={cn(picture(index), "bg-sheet")}
            >
              {cover && (
                <Image
                  src={cover.url}
                  alt=""
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 64rem) 60vw, 100vw"
                      : "(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-104 motion-reduce:transition-none"
                />
              )}
            </Link>
            <h3
              dir="auto"
              className={cn(
                "mt-3 text-2xl leading-tight font-semibold",
                index === 0 && "md:text-4xl",
              )}
            >
              <Link href={`/work/${project.slug}`} className="text-link">
                {project.title}
              </Link>
            </h3>
            <p className="text-muted">
              {projectLabel(project)}, {project.year}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
