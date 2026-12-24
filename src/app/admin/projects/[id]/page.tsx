import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { z } from "zod";
import { ProjectEditor } from "@/components/project-editor";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { requireAdmin } from "@/lib/require-admin";

export default async function EditorPage({
  params,
  searchParams,
}: PageProps<"/admin/projects/[id]">) {
  await requireAdmin();
  const { id } = await params;
  if (id === "new") {
    return <ProjectEditor thisYear={new Date().getFullYear()} />;
  }

  if (!z.uuid().safeParse(id).success) notFound();
  const project = await db.query.projects.findFirst({
    where: eq(projects.id, id),
  });
  if (!project) notFound();

  const { saved } = await searchParams;
  return (
    <ProjectEditor
      project={project}
      thisYear={project.year}
      firstStatus={
        saved === "live"
          ? "Saved. The site is updated."
          : saved === "draft"
            ? "Draft saved."
            : ""
      }
    />
  );
}
