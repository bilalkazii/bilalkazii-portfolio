import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { projects } from "@/data/case-studies";
import { siteConfig } from "@/data/site";
import { canonicalUrl } from "@/lib/site-url";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project not found",
      description: `Project case study for ${siteConfig.name}.`,
    };
  }

  const cover = project.caseStudy.screenshots[0];
  const title = `${project.name} case study`;

  return {
    title,
    description: project.summary,
    alternates: {
      canonical: canonicalUrl(`/projects/${slug}`),
    },
    robots:
      project.evidenceLevel === "pending"
        ? { index: false, follow: true }
        : { index: true, follow: true },
    openGraph: {
      type: "article",
      title: `${title} | ${siteConfig.name}`,
      description: project.summary,
      url: canonicalUrl(`/projects/${slug}`),
      ...(cover ? { images: [{ url: cover.src, alt: cover.alt }] } : {}),
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title: `${title} | ${siteConfig.name}`,
      description: project.summary,
      ...(cover ? { images: [cover.src] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return <ProjectCaseStudy project={project} />;
}
