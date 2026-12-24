import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { z } from "zod";
import { CaseStudy } from "@/components/case-study";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { requireAdmin } from "@/lib/require-admin";

export default async function PreviewPage({
  params,
}: PageProps<"/admin/projects/[id]/preview">) {
  await requireAdmin();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const project = await db.query.projects.findFirst({
    where: eq(projects.id, id),
  });
  if (!project) notFound();

  return (
    <>
      <aside aria-label="Draft preview" className="bg-sky text-ink">
        <p className="shell flex flex-wrap items-center gap-x-6">
          <strong>Draft preview</strong>
          <span>Only you can see this page.</span>
          <a
            href={`/admin/projects/${project.id}`}
            className="inline-flex min-h-11 items-center underline"
          >
            Back to editing
          </a>
        </p>
      </aside>
      <CaseStudy project={project} />
    </>
  );
}
