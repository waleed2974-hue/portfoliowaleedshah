import { asc } from "drizzle-orm";
import { buttonVariants } from "@/components/ui/button";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { requireAdmin } from "@/lib/require-admin";
import { ProjectRow } from "./project-row";

const saved = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Dubai",
});

export default async function AdminPage() {
  await requireAdmin();
  const rows = await db.select().from(projects).orderBy(asc(projects.position));

  return (
    <main className="shell max-w-5xl py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Projects</h1>
        {/* A full page load, so the editor can warn about unsaved work on Back. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/admin/projects/new" className={buttonVariants()}>
          New project
        </a>
      </div>
      {rows.length === 0 ? (
        <p className="mt-8">
          No projects yet. Choose New project to write the first one. It stays a
          draft until you publish it.
        </p>
      ) : (
        <ol className="mt-8 border-t border-line">
          {rows.map((project, index) => (
            <ProjectRow
              key={project.id}
              id={project.id}
              slug={project.slug}
              title={project.title}
              live={project.publishedAt !== null}
              saved={saved.format(project.updatedAt)}
              cover={project.images.find((image) => image.section === "cover")}
              isFirst={index === 0}
              isLast={index === rows.length - 1}
            />
          ))}
        </ol>
      )}
    </main>
  );
}
