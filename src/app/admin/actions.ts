"use server";

import { del } from "@vercel/blob";
import { eq, max, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { auditLog, projects } from "@/db/schema";
import {
  checkDraft,
  checkPublish,
  type DraftInput,
  type FieldError,
} from "@/lib/project-schema";
import { requireAdmin } from "@/lib/require-admin";

type Result = { ok: true; id: string } | { ok: false; errors: FieldError[] };

const idSchema = z.uuid();
const failed = (message: string, field = ""): Result => ({
  ok: false,
  errors: [{ field, message }],
});

// "Last saved" means the content, so moving or publishing keeps the old time.
const keepLastSaved = { updatedAt: sql`${projects.updatedAt}` };

function findProject(id: string) {
  return db.query.projects.findFirst({
    where: eq(projects.id, idSchema.parse(id)),
  });
}

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/work/[slug]", "page");
  revalidatePath("/sitemap.xml");
}

/** The project no longer needs these files, so a storage problem is only logged. */
async function deleteImages(urls: string[]) {
  if (urls.length > 0) await del(urls).catch(console.error);
}

export async function saveProject(
  id: string | null,
  input: DraftInput,
  publish = false,
): Promise<Result> {
  const { user } = await requireAdmin();

  const existing = id ? await findProject(id) : undefined;
  if (id && !existing) return failed("Project not found.");

  // A live project must stay complete.
  const draft = checkDraft(input);
  const mustBeComplete = publish || Boolean(existing?.publishedAt);
  const errors = mustBeComplete ? checkPublish(input) : draft.errors;
  if (!draft.data || errors.length > 0) {
    return { ok: false, errors: errors.length > 0 ? errors : draft.errors };
  }
  const data = draft.data;

  const sameSlug = await db.query.projects.findFirst({
    where: eq(projects.slug, data.slug),
  });
  if (sameSlug && sameSlug.id !== id) {
    return failed("Another project uses this web address.", "slug");
  }

  const goesLive = publish && !existing?.publishedAt;
  const values = goesLive ? { ...data, publishedAt: new Date() } : data;

  const savedId = await db.transaction(async (tx) => {
    const [{ last }] = await tx
      .select({ last: max(projects.position) })
      .from(projects);
    const [row] = existing
      ? await tx
          .update(projects)
          .set(values)
          .where(eq(projects.id, existing.id))
          .returning({ id: projects.id })
      : await tx
          .insert(projects)
          .values({ ...values, position: (last ?? -1) + 1 })
          .returning({ id: projects.id });

    const actions = [existing ? "project.updated" : "project.created"];
    if (goesLive) actions.push("project.published");
    await tx
      .insert(auditLog)
      .values(
        actions.map((action) => ({
          action,
          detail: data.slug,
          userId: user.id,
        })),
      );
    return row.id;
  });

  refreshSite();
  const kept = new Set(data.images.map((image) => image.url));
  await deleteImages(
    (existing?.images ?? [])
      .map((image) => image.url)
      .filter((url) => !kept.has(url)),
  );
  return { ok: true, id: savedId };
}

export async function setPublished(
  id: string,
  publish: boolean,
): Promise<Result> {
  const { user } = await requireAdmin();

  const project = await findProject(id);
  if (!project) return failed("Project not found.");

  if (publish) {
    const errors = checkPublish(project);
    if (errors.length > 0) return { ok: false, errors };
  }

  await db.transaction(async (tx) => {
    await tx
      .update(projects)
      .set({ publishedAt: publish ? new Date() : null, ...keepLastSaved })
      .where(eq(projects.id, project.id));
    await tx.insert(auditLog).values({
      action: publish ? "project.published" : "project.unpublished",
      detail: project.slug,
      userId: user.id,
    });
  });

  refreshSite();
  return { ok: true, id };
}

export async function moveProject(id: string, direction: "up" | "down") {
  await requireAdmin();
  idSchema.parse(id);

  await db.transaction(async (tx) => {
    const rows = await tx
      .select({ id: projects.id })
      .from(projects)
      .orderBy(projects.position)
      .for("update");
    const from = rows.findIndex((row) => row.id === id);
    const to = from + (direction === "up" ? -1 : 1);
    if (from < 0 || to < 0 || to >= rows.length) return;

    [rows[from], rows[to]] = [rows[to], rows[from]];
    for (const [position, row] of rows.entries()) {
      await tx
        .update(projects)
        .set({ position, ...keepLastSaved })
        .where(eq(projects.id, row.id));
    }
  });

  refreshSite();
}

export async function deleteProject(
  id: string,
  typedTitle: string,
): Promise<Result> {
  const { user } = await requireAdmin();

  const project = await findProject(id);
  if (!project) return failed("Project not found.");
  if (typedTitle !== project.title) {
    return failed("Type the exact title to delete it.");
  }

  await db.transaction(async (tx) => {
    await tx.delete(projects).where(eq(projects.id, project.id));
    await tx.insert(auditLog).values({
      action: "project.deleted",
      detail: project.slug,
      userId: user.id,
    });
  });

  refreshSite();
  await deleteImages(project.images.map((image) => image.url));
  return { ok: true, id };
}
