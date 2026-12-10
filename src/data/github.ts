export type GitHubProfile = {
  login: string;
  name: string;
  htmlUrl: string;
  publicRepos: number;
  publicGists: number;
  followers: number;
  following: number;
  createdAt: string;
  updatedAt: string;
};

export type GitHubRepository = {
  id: number;
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string;
  language: string | null;
  stargazers: number;
  forks: number;
  isFork: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  homepage: string | null;
};

export type GitHubActivity = {
  id: string;
  label: string;
  detail: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
  url: string;
};

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type GitHubCalendar = {
  status: "available" | "unavailable";
  total: number | null;
  days: ContributionDay[];
  from: string | null;
  to: string | null;
  source: string;
  fetchedAt: string;
  error?: string;
};

export type GitHubSnapshot = {
  source: "live" | "snapshot";
  retrievedAt: string;
  profile: GitHubProfile;
  repositories: GitHubRepository[];
  recentActivity: GitHubActivity[];
  calendar: GitHubCalendar;
  warnings: string[];
};

export const githubFallbackProfile: GitHubProfile = {
  login: "bilalkazii",
  name: "Bilal Kazi",
  htmlUrl: "https://github.com/bilalkazii",
  publicRepos: 19,
  publicGists: 0,
  followers: 1,
  following: 0,
  createdAt: "2020-06-06T03:47:22Z",
  updatedAt: "2026-12-02T07:15:09Z",
};

export const githubFallbackRepositories: GitHubRepository[] = [
  {
    id: 1489613752,
    name: "mizaan-group",
    fullName: "bilalkazii/mizaan-group",
    htmlUrl: "https://github.com/bilalkazii/mizaan-group",
    description: "No public description.",
    language: "TypeScript",
    stargazers: 0,
    forks: 0,
    isFork: false,
    createdAt: "2026-12-09T08:40:45Z",
    updatedAt: "2026-12-09T10:28:45Z",
    pushedAt: "2026-12-09T08:56:34Z",
    homepage: null,
  },
  {
    id: 1489686292,
    name: "mizaantech-website",
    fullName: "bilalkazii/mizaantech-website",
    htmlUrl: "https://github.com/bilalkazii/mizaantech-website",
    description: "Official MizaanTech corporate website.",
    language: "TypeScript",
    stargazers: 0,
    forks: 0,
    isFork: false,
    createdAt: "2026-12-09T09:46:35Z",
    updatedAt: "2026-12-09T09:53:10Z",
    pushedAt: "2026-12-09T10:23:45Z",
    homepage: null,
  },
  {
    id: 1483256463,
    name: "tachyoncms",
    fullName: "bilalkazii/tachyoncms",
    htmlUrl: "https://github.com/bilalkazii/tachyoncms",
    description: "Rust-powered, ultra-fast, highly secure headless CMS.",
    language: "Rust",
    stargazers: 0,
    forks: 0,
    isFork: true,
    createdAt: "2026-12-04T08:55:23Z",
    updatedAt: "2026-12-04T21:28:00Z",
    pushedAt: "2026-12-05T00:37:15Z",
    homepage: "https://tachyoncms.com",
  },
  {
    id: 1482578919,
    name: "RedTeam-Tools",
    fullName: "bilalkazii/RedTeam-Tools",
    htmlUrl: "https://github.com/bilalkazii/RedTeam-Tools",
    description: "Tools and techniques for red team and penetration testing.",
    language: null,
    stargazers: 0,
    forks: 0,
    isFork: true,
    createdAt: "2026-12-03T19:16:19Z",
    updatedAt: "2026-12-03T19:16:19Z",
    pushedAt: "2026-12-03T19:16:40Z",
    homepage: null,
  },
  {
    id: 1482257603,
    name: "egui-charts",
    fullName: "bilalkazii/egui-charts",
    htmlUrl: "https://github.com/bilalkazii/egui-charts",
    description: "Financial charts for Rust applications built with egui.",
    language: null,
    stargazers: 0,
    forks: 0,
    isFork: true,
    createdAt: "2026-12-03T14:34:41Z",
    updatedAt: "2026-12-03T14:34:42Z",
    pushedAt: "2026-12-03T20:38:49Z",
    homepage: "https://userfrm.github.io/egui-charts/",
  },
  {
    id: 1482141644,
    name: "featuregraph",
    fullName: "bilalkazii/featuregraph",
    htmlUrl: "https://github.com/bilalkazii/featuregraph",
    description:
      "Zero-dependency AST call graph, line-span index and security gate for AI coding agents.",
    language: null,
    stargazers: 0,
    forks: 0,
    isFork: true,
    createdAt: "2026-12-03T12:58:16Z",
    updatedAt: "2026-12-03T12:58:16Z",
    pushedAt: "2026-12-03T12:58:28Z",
    homepage: null,
  },
  {
    id: 1481786002,
    name: "agent-bench",
    fullName: "bilalkazii/agent-bench",
    htmlUrl: "https://github.com/bilalkazii/agent-bench",
    description:
      "Local-first, provider-agnostic platform for benchmarking autonomous AI coding agents.",
    language: null,
    stargazers: 0,
    forks: 0,
    isFork: true,
    createdAt: "2026-12-03T07:18:34Z",
    updatedAt: "2026-12-03T07:18:34Z",
    pushedAt: "2026-12-03T07:18:50Z",
    homepage: "https://picadolabs.me",
  },
  {
    id: 1481163603,
    name: "PyRIT",
    fullName: "bilalkazii/PyRIT",
    htmlUrl: "https://github.com/bilalkazii/PyRIT",
    description: "Open-source AI red teaming toolkit from Microsoft.",
    language: null,
    stargazers: 0,
    forks: 0,
    isFork: true,
    createdAt: "2026-12-02T18:51:33Z",
    updatedAt: "2026-12-02T18:51:33Z",
    pushedAt: "2026-12-02T18:52:01Z",
    homepage: "https://microsoft.github.io/PyRIT/",
  },
];

export const githubSnapshotDate = "2026-12-09T10:30:00.000Z";
