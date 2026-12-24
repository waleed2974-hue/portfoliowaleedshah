import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPublishedProjects } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getPublishedProjects();
  return [
    ...["", "/about", "/contact", "/privacy"].map((path) => ({
      url: site.url + path,
    })),
    ...projects.map((project) => ({
      url: `${site.url}/work/${project.slug}`,
      lastModified: project.updatedAt,
    })),
  ];
}
