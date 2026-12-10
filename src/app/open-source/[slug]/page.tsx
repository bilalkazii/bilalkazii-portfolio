import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContributionDetail } from "@/components/contributions/contribution-detail";
import { contributions } from "@/data/contributions";
import { siteConfig } from "@/data/site";
import { canonicalUrl } from "@/lib/site-url";

type ContributionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return contributions
    .filter((contribution) => contribution.detail)
    .map((contribution) => ({ slug: contribution.slug }));
}

export async function generateMetadata({
  params,
}: ContributionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const contribution = contributions.find((item) => item.slug === slug);

  if (!contribution) {
    return {
      title: "Contribution not found",
      description: `Open-source contribution record for ${siteConfig.name}.`,
    };
  }

  return {
    title: `${contribution.repoName}: ${contribution.title}`,
    description: contribution.summary,
    alternates: {
      canonical: canonicalUrl(`/open-source/${slug}`),
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      title: `${contribution.repoName} contribution | ${siteConfig.name}`,
      description: contribution.summary,
      url: canonicalUrl(`/open-source/${slug}`),
    },
    twitter: {
      card: "summary",
      title: `${contribution.repoName} contribution | ${siteConfig.name}`,
      description: contribution.summary,
    },
  };
}

export default async function ContributionPage({
  params,
}: ContributionPageProps) {
  const { slug } = await params;
  const contribution = contributions.find((item) => item.slug === slug);

  if (!contribution?.detail) notFound();

  return <ContributionDetail contribution={contribution} />;
}
