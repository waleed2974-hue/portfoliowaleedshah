import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/content/site";
import { projectLabel } from "@/lib/project-schema";
import { getPublishedProject, getPublishedProjects } from "@/lib/projects";

type Props = PageProps<"/work/[slug]">;

export async function generateStaticParams() {
  return (await getPublishedProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getPublishedProject((await params).slug);
  if (!project) return {};

  // Sharing previews use the cover, resized so messaging apps accept it.
  const cover = project.images.find((image) => image.section === "cover");
  const images = cover && [
    {
      url: `/_next/image?url=${encodeURIComponent(cover.url)}&w=1200&q=75`,
      alt: cover.alt,
      width: 1200,
      height: Math.round((1200 * cover.height) / cover.width),
    },
  ];
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: "article", siteName: site.name, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) notFound();

  const all = await getPublishedProjects();
  const index = all.findIndex((other) => other.id === project.id);
  const next = all[(index + 1) % all.length];

  return (
    <CaseStudy project={project}>
      <SmoothScroll />
      {next && next.id !== project.id && (
        <nav aria-label="Next project" className="shell pt-20 md:pt-28">
          <div className="border-t border-line pt-6">
            <p className="text-muted">Next project</p>
            <Link
              href={`/work/${next.slug}`}
              dir="auto"
              className="text-link font-display text-3xl font-semibold md:text-5xl"
            >
              {next.title}
            </Link>
            <p className="text-muted">
              {projectLabel(next)}, {next.year}
            </p>
          </div>
        </nav>
      )}
    </CaseStudy>
  );
}
