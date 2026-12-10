import {
  BrainCircuit,
  CloudCog,
  Code2,
  Gauge,
  GitPullRequest,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";

import type { IconComponent } from "@/types/icon";

export type JourneyChapter = {
  index: string;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: IconComponent;
};

export type QualityTier = "mobile" | "tablet" | "desktop";

export const finalMessage = "Building Technology That Creates Real Impact.";

export const journeyChapters: JourneyChapter[] = [
  {
    index: "01",
    id: "foundations",
    title: "Foundations",
    shortTitle: "Foundations",
    description:
      "Programming, systems and the fundamentals that anchor everything.",
    icon: Sprout,
  },
  {
    index: "02",
    id: "software",
    title: "Software & Product Engineering",
    shortTitle: "Software",
    description: "Web, mobile and API-driven products built end to end.",
    icon: Code2,
  },
  {
    index: "03",
    id: "ai",
    title: "AI & Intelligent Systems",
    shortTitle: "AI",
    description:
      "Intelligent systems, data pipelines and applied automation.",
    icon: BrainCircuit,
  },
  {
    index: "04",
    id: "cloud",
    title: "Cloud & Infrastructure",
    shortTitle: "Cloud",
    description: "Scalable platforms, DevOps and infrastructure as code.",
    icon: CloudCog,
  },
  {
    index: "05",
    id: "motorsport",
    title: "Motorsport & Automotive Technology",
    shortTitle: "Motorsport",
    description: "Telemetry, tracking and performance-focused systems.",
    icon: Gauge,
  },
  {
    index: "06",
    id: "security",
    title: "Cybersecurity",
    shortTitle: "Security",
    description: "Secure architecture, monitoring and defence in depth.",
    icon: ShieldCheck,
  },
  {
    index: "07",
    id: "open-source",
    title: "Open Source Contributions",
    shortTitle: "Open source",
    description: "Fixes, features and tooling contributed in public.",
    icon: GitPullRequest,
  },
  {
    index: "08",
    id: "today",
    title: "Today",
    shortTitle: "Today",
    description: finalMessage,
    icon: Sparkles,
  },
];

export const finalChapterIndex = journeyChapters.length - 1;

export function journeyChapterIndexAtProgress(progress: number) {
  const clampedProgress = Number.isFinite(progress)
    ? Math.min(1, Math.max(0, progress))
    : 0;

  return Math.min(
    finalChapterIndex,
    Math.round(clampedProgress * finalChapterIndex),
  );
}
