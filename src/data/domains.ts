import {
  BrainCircuit,
  CloudCog,
  Code2,
  Gauge,
  ShieldCheck,
  Sparkles,
  Boxes,
  Compass,
  GitMerge,
  GitPullRequest,
  UserRound,
  Layers,
} from "lucide-react";

import { GithubIcon } from "@/components/icons/github";
import type { IconComponent } from "@/types/icon";

export type Domain = {
  index: string;
  title: string;
  shortTitle: string;
  stackTitle: string;
  stackOrder: number;
  description: string;
  details: string;
  technologies: string[];
  illustration: "software" | "ai" | "cloud" | "motorsport" | "security";
  icon: IconComponent;
};

export const domains: Domain[] = [
  {
    index: "01",
    title: "Software & Product Engineering",
    shortTitle: "Software",
    stackTitle: "Software Engineering",
    stackOrder: 1,
    description:
      "Building user-centered products from interface through APIs and backend systems.",
    details:
      "Full-stack applications, backend architecture, API design, mobile products and offline-first workflows.",
    technologies: [
      "Python",
      "TypeScript",
      "JavaScript",
      "PHP",
      "React",
      "Next.js",
      "Flutter",
      "Laravel",
      "FastAPI",
      "Django",
    ],
    illustration: "software",
    icon: Code2,
  },
  {
    index: "02",
    title: "AI & Intelligent Systems",
    shortTitle: "AI Systems",
    stackTitle: "AI & Intelligent Systems",
    stackOrder: 2,
    description:
      "Applying language models, retrieval and computer vision to practical systems.",
    details:
      "Ground language-model responses with retrieval and use computer vision where it solves a real task.",
    technologies: [
      "LLMs",
      "RAG",
      "LangChain",
      "OpenAI APIs",
      "Computer Vision",
      "YOLO",
    ],
    illustration: "ai",
    icon: BrainCircuit,
  },
  {
    index: "03",
    title: "Cloud & Infrastructure",
    shortTitle: "Cloud",
    stackTitle: "Cloud & Infrastructure",
    stackOrder: 3,
    description:
      "Designing cloud foundations, containers and delivery automation.",
    details:
      "Infrastructure as code, container orchestration, delivery pipelines and reliable Linux-based systems.",
    technologies: [
      "AWS",
      "Linux",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "CI/CD",
    ],
    illustration: "cloud",
    icon: CloudCog,
  },
  {
    index: "04",
    title: "Motorsport & Automotive Technology",
    shortTitle: "Motorsport",
    stackTitle: "Motorsport Technology",
    stackOrder: 5,
    description:
      "Connecting telemetry and data analysis with embedded systems and diagnostics.",
    details:
      "Explore telemetry, vehicle data, embedded systems and automotive diagnostics through practical software.",
    technologies: [
      "Python",
      "Telemetry",
      "Data analysis",
      "Embedded systems",
      "Automotive diagnostics",
    ],
    illustration: "motorsport",
    icon: Gauge,
  },
  {
    index: "05",
    title: "Cybersecurity",
    shortTitle: "Security",
    stackTitle: "Cybersecurity",
    stackOrder: 4,
    description:
      "Integrating security into Linux, networks, applications and software delivery.",
    details:
      "Assess vulnerabilities and automate security checks across systems, applications and delivery workflows.",
    technologies: [
      "Linux security",
      "Network security",
      "Application security",
      "Vulnerability assessment",
      "DevSecOps",
      "Security automation",
    ],
    illustration: "security",
    icon: ShieldCheck,
  },
];

export type JourneyMilestone = {
  index: string;
  title: string;
  description: string;
  icon: IconComponent;
};

export const journeyMilestones: JourneyMilestone[] = [
  {
    index: "01",
    title: "Product Engineering",
    description: "Web, mobile and platforms.",
    icon: Layers,
  },
  {
    index: "02",
    title: "Intelligent Systems",
    description: "AI, data and automation.",
    icon: BrainCircuit,
  },
  {
    index: "03",
    title: "Cloud & Security",
    description: "Scalable, resilient foundations.",
    icon: ShieldCheck,
  },
];

export const heroStats = [
  { value: "05", label: "Domains", icon: Compass },
  { value: "04", label: "Selected builds", icon: Boxes },
  { value: "03", label: "Core roles", icon: UserRound },
  { value: "GitHub", label: "Open source", icon: GithubIcon },
  { value: "\u221E", label: "Curiosity", icon: Sparkles },
] as const;

export type OpenSourceHighlight = {
  label: string;
  description: string;
  icon: IconComponent;
};

export const openSourceHighlights: OpenSourceHighlight[] = [
  {
    label: "Repositories",
    description: "Projects, experiments and tools.",
    icon: Code2,
  },
  {
    label: "Pull requests",
    description: "Fixes, features and improvements.",
    icon: GitPullRequest,
  },
  {
    label: "Merged contributions",
    description: "Work landed in open source.",
    icon: GitMerge,
  },
];
