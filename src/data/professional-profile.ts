import {
  BrainCircuit,
  Compass,
  Gauge,
  GitPullRequest,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import type { IconComponent } from "@/types/icon";

export type ProfileCard = {
  title: string;
  description: string;
  icon: IconComponent;
};

export const engineeringPrinciples: ProfileCard[] = [
  {
    title: "Build with Purpose",
    description:
      "Start with a real problem and shape a practical solution around the people who use it.",
    icon: Compass,
  },
  {
    title: "Automate Intelligently",
    description:
      "Reduce repetitive work when automation improves clarity, consistency and time to value.",
    icon: Sparkles,
  },
  {
    title: "Engineer for Reliability",
    description:
      "Consider failure modes, maintainability and security as part of the design, not afterthoughts.",
    icon: ShieldCheck,
  },
  {
    title: "Learn Continuously",
    description:
      "Explore emerging ideas deliberately and turn useful learning into working systems.",
    icon: BrainCircuit,
  },
];

export const professionalCapabilities: ProfileCard[] = [
  {
    title: "Full-stack application development",
    description: "Product interfaces, mobile experiences and connected APIs.",
    icon: Compass,
  },
  {
    title: "Backend architecture & APIs",
    description: "Services and data flows designed for maintainability.",
    icon: GitPullRequest,
  },
  {
    title: "AI-powered applications",
    description: "LLM, retrieval and computer-vision features in useful products.",
    icon: BrainCircuit,
  },
  {
    title: "Cloud infrastructure",
    description: "Cloud, Linux, containers and infrastructure as code.",
    icon: Sparkles,
  },
  {
    title: "CI/CD & automation",
    description: "Repeatable delivery pipelines and engineering workflows.",
    icon: GitPullRequest,
  },
  {
    title: "Cybersecurity engineering",
    description: "Security considerations across systems and software delivery.",
    icon: ShieldCheck,
  },
  {
    title: "Data-driven motorsport",
    description: "Telemetry and vehicle data applications for automotive contexts.",
    icon: Gauge,
  },
];

export const careerDirections = [
  "Software engineering",
  "Artificial intelligence",
  "Cloud infrastructure",
  "Cybersecurity",
  "Platform engineering",
  "Motorsport technology",
];
