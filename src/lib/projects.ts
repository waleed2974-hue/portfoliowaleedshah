import "server-only";
import { and, asc, eq, isNotNull } from "drizzle-orm";
import { db } from "@/db";
import { starterProjects } from "@/content/projects";
import { projects, type Project } from "@/db/schema";

/**
 * Without a database the public pages still build, with the projects in
 * content/projects.ts, so the site can be tried on a new computer. On Vercel
 * that would hide a mistake, so there the build stops instead.
 */
function hasDatabase() {
  if (process.env.DATABASE_URL) return true;
  if (process.env.VERCEL) throw new Error("DATABASE_URL is missing.");
  return false;
}

/** Public pages use only these two, so a draft can never leak. */
export async function getPublishedProjects(): Promise<Project[]> {
  if (!hasDatabase()) return starterProjects;
  const posted = await db
    .select()
    .from(projects)
    .where(isNotNull(projects.publishedAt))
    .orderBy(asc(projects.position));
  const slugs = new Set(posted.map(({ slug }) => slug));
  return [...posted, ...starterProjects.filter(({ slug }) => !slugs.has(slug))];
}

export async function getPublishedProject(
  slug: string,
): Promise<Project | undefined> {
  const starter = starterProjects.find((project) => project.slug === slug);
  if (!hasDatabase()) return starter;
  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.slug, slug), isNotNull(projects.publishedAt)));
  return project ?? starter;
}
