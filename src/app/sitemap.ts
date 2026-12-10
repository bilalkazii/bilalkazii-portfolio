import type { MetadataRoute } from "next";

import { projects } from "@/data/case-studies";
import { contributions } from "@/data/contributions";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl;
  if (!baseUrl) return [];

  const absolute = (path: string) => new URL(path, baseUrl).toString();

  return [
    {
      url: absolute("/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects
      .filter((project) => project.evidenceLevel !== "pending")
      .map((project) => ({
        url: absolute(`/projects/${project.slug}`),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ...contributions
      .filter((contribution) => contribution.detail)
      .map((contribution) => ({
        url: absolute(`/open-source/${contribution.slug}`),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  ];
}
