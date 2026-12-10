export type ContributionStatus = "merged" | "open" | "closed" | "issue";
export type ContributionKind = "pull-request" | "issue";
export type ContributionFilter = "all" | ContributionStatus;

export type ContributionDetail = {
  overview: string;
  problem: string;
  contribution: string;
  approach: string[];
  implementation: string[];
  review: string;
  outcome: string;
};

export type Contribution = {
  id: string;
  slug: string;
  repoName: string;
  repoUrl: string;
  repoDescription: string;
  title: string;
  summary: string;
  status: ContributionStatus;
  kind: ContributionKind;
  date: string;
  mergedAt?: string;
  closedAt?: string;
  url: string;
  technologies: string[];
  detail?: ContributionDetail;
};

export type EcosystemStatus = "merged" | "closed" | "explored";

export type ContributionEcosystem = {
  name: string;
  repoUrl: string;
  status: EcosystemStatus;
  note: string;
};

export const contributionVerifiedAt = "2026-12-09";

export const contributionFilters: {
  value: ContributionFilter;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "merged", label: "Merged" },
  { value: "open", label: "Open" },
  { value: "closed", label: "Closed" },
  { value: "issue", label: "Issues" },
];

export const contributionEcosystems: ContributionEcosystem[] = [
  {
    name: "OpenBB",
    repoUrl: "https://github.com/openbq-org/OpenBB",
    status: "explored",
    note: "Reviewed; no matching public pull request was verified.",
  },
  {
    name: "PyRIT",
    repoUrl: "https://github.com/microsoft/PyRIT",
    status: "closed",
    note: "One closed, unmerged pull request was verified.",
  },
  {
    name: "OpenHands",
    repoUrl: "https://github.com/OpenHands/OpenHands",
    status: "explored",
    note: "Reviewed; no matching public pull request was verified.",
  },
  {
    name: "Zeek",
    repoUrl: "https://github.com/zeek/zeek",
    status: "explored",
    note: "Reviewed; no matching public pull request was verified.",
  },
  {
    name: "FeatureGraph",
    repoUrl: "https://github.com/Pakheria/featuregraph",
    status: "merged",
    note: "One merged pull request was verified.",
  },
  {
    name: "FastF1",
    repoUrl: "https://github.com/theOehrly/Fast-F1",
    status: "explored",
    note: "Reviewed; no matching public pull request was verified.",
  },
];

export const contributions: Contribution[] = [
  {
    id: "featuregraph-stats",
    slug: "featuregraph-stats",
    repoName: "FeatureGraph",
    repoUrl: "https://github.com/Pakheria/featuregraph",
    repoDescription:
      "Zero-dependency AST call graph, line-span index and security gate for AI coding agents.",
    title: "feat: add featuregraph stats graph health summary",
    summary:
      "Added an index-first graph health summary with deterministic text and JSON output.",
    status: "merged",
    kind: "pull-request",
    date: "2026-12-03",
    mergedAt: "2026-12-03",
    url: "https://github.com/Pakheria/featuregraph/pull/16",
    technologies: ["Python", "AST indexing", "CLI", "JSON", "pytest"],
    detail: {
      overview:
        "FeatureGraph indexes code features, exact line spans and inferred call edges for AI coding agents. The project needed an index-first way to inspect the graph without rescanning the repository.",
      problem:
        "There was no single command to summarize graph size, guarded and unguarded endpoints, file-level fallbacks or the nodes receiving the most inbound references.",
      contribution:
        "Implemented a `featuregraph stats` command that reports graph health from the existing index in both human-readable and JSON form.",
      approach: [
        "Read the existing index without rescanning or modifying it.",
        "Report feature, edge, category and node-type counts.",
        "Expose guarded and unguarded endpoints, file-level fallbacks and the top five nodes by fan-in.",
        "Validate malformed feature entries and keep output ordering deterministic.",
      ],
      implementation: [
        "Added `--json` and `--dir` output controls.",
        "Used deterministic sorting and tie-breaking.",
        "Added focused tests and documentation without introducing runtime dependencies.",
      ],
      review:
        "The pull request was merged by the maintainer on December 3, 2026.",
      outcome:
        "Merged. The PR records 17 focused tests and 242 full-suite tests passing.",
    },
  },
  {
    id: "tachyoncms-soak",
    slug: "tachyoncms-soak-testing",
    repoName: "TachyonCMS",
    repoUrl: "https://github.com/tachyon-cms/tachyoncms",
    repoDescription:
      "Rust-powered headless CMS with one binary and a PostgreSQL database.",
    title: "test: add repeatable soak-testing harness",
    summary:
      "Added a repeatable workload and monitoring harness for long-running server stability checks.",
    status: "merged",
    kind: "pull-request",
    date: "2026-12-04",
    mergedAt: "2026-12-05",
    url: "https://github.com/tachyon-cms/tachyoncms/pull/415",
    technologies: ["Python", "PostgreSQL", "GitHub Actions", "Observability"],
    detail: {
      overview:
        "The project had short-running tests but no repeatable way to observe a server under load for hours, where connection or memory leaks become visible.",
      problem:
        "A soak test needed to generate mixed traffic, monitor server resources and fail when memory or PostgreSQL connections kept climbing.",
      contribution:
        "Added a standard-library Python workload harness with repeatable seeding, resource monitoring, threshold analysis and a manually triggered GitHub Actions workflow.",
      approach: [
        "Generate configurable concurrent reads and writes against a seeded server.",
        "Monitor server RSS, PostgreSQL connections, request latency and error counts.",
        "Produce machine-readable and Markdown reports with threshold-based failures.",
        "Verify the detector with a PostgreSQL connection-growth self-test.",
      ],
      implementation: [
        "Added a standard-library Python workload driver and HTTP content seeding.",
        "Added a self-test for PostgreSQL connection growth and cleanup.",
        "Added a manually triggered GitHub Actions workflow.",
        "Did not modify Rust server code or add server-side test hooks.",
      ],
      review:
        "The pull request was reviewed, approved and merged by the maintainer on December 5, 2026.",
      outcome:
        "Merged. The PR documents a clean two-hour soak run with 1,440 samples and a negative-control run where a planted connection leak was detected.",
    },
  },
  {
    id: "egui-charts-option-chain",
    slug: "egui-charts-option-chain",
    repoName: "egui-charts",
    repoUrl: "https://github.com/userFRM/egui-charts",
    repoDescription:
      "Financial charts and a terminal UI for Rust applications built with egui.",
    title:
      "fix(terminal): propagate option chain capabilities to study chooser",
    summary:
      "Fixed the terminal study chooser so it can register the existing option-chain indicator when a feed supports it.",
    status: "merged",
    kind: "pull-request",
    date: "2026-12-03",
    mergedAt: "2026-12-04",
    url: "https://github.com/userFRM/egui-charts/pull/4690",
    technologies: ["Rust", "egui", "Options data", "Cargo tests"],
    detail: {
      overview:
        "The egui-charts terminal exposes chart-backed studies through an indicator chooser. A feed that declared option-chain support did not expose the existing chain-backed Options Volume Profile.",
      problem:
        "The chooser received a metric source but not the chart's resolved instrument and feed capabilities, so its option-chain registration path returned early.",
      contribution:
        "Propagated the chart's feed capabilities and instrument into the indicator dialog, then added deterministic test coverage for supported and unsupported instruments.",
      approach: [
        "Call `set_feed_capabilities` after `set_metric_source` in the terminal dialog flow.",
        "Reuse the existing option-chain and indicator registration paths.",
        "Add a test-only AAPL option-chain feed fixture and keep unsupported symbols unsupported.",
        "Add focused terminal end-to-end tests.",
      ],
      implementation: [
        "Extended the test feed with sorted expirations and valid option-chain rows.",
        "Verified the supported AAPL profile and the unsupported EURUSD behavior.",
        "Did not add option-chain data to production, demo or live feeds.",
      ],
      review:
        "The changes were merged by the maintainer on December 4, 2026.",
      outcome:
        "Merged. The PR records focused terminal tests, 91 terminal library tests, 3,013 library tests and clippy checks passing.",
    },
  },
  {
    id: "agent-bench-docker-limits",
    slug: "agent-bench-docker-limits",
    repoName: "AgentBench",
    repoUrl: "https://github.com/PicadoLabs/agent-bench",
    repoDescription:
      "Local-first benchmark platform for autonomous AI coding agents.",
    title: "feat: add configurable Docker sandbox resource limits",
    summary:
      "Made Docker sandbox memory and CPU limits configurable and validated.",
    status: "merged",
    kind: "pull-request",
    date: "2026-12-03",
    mergedAt: "2026-12-03",
    url: "https://github.com/PicadoLabs/agent-bench/pull/11",
    technologies: ["Python", "Docker", "pytest", "mypy"],
    detail: {
      overview:
        "AgentBench runs agent tasks inside Docker sandboxes. Container resources were only partially configurable and CPU quota was hardcoded.",
      problem:
        "Operators could not set predictable container memory and CPU limits without changing code.",
      contribution:
        "Added validated environment configuration for sandbox memory and CPU quota and passed the values to Docker container creation.",
      approach: [
        "Add `DOCKER_MEMORY_LIMIT` with a `2g` default.",
        "Add `DOCKER_CPU_QUOTA` with a `1.0` default.",
        "Reject zero, negative, non-finite and invalid CPU values.",
        "Document the settings and add focused tests.",
      ],
      implementation: [
        "Pass `mem_limit` and `nano_cpus` to Docker containers.",
        "Remove the old hardcoded CPU quota.",
        "Run a live smoke test with `512m` memory and `0.5` CPU.",
      ],
      review:
        "The pull request was merged by a maintainer on December 3, 2026.",
      outcome:
        "Merged. The PR records 24 full-suite tests and 11 focused Docker sandbox tests passing, with a live Docker smoke test.",
    },
  },
  {
    id: "pyrit-cjk-masking",
    slug: "pyrit-cjk-masking",
    repoName: "PyRIT",
    repoUrl: "https://github.com/microsoft/PyRIT",
    repoDescription:
      "Open-source AI red teaming toolkit from Microsoft.",
    title: "FIX: prevent CJK keyword masking leaks",
    summary:
      "Proposed a fix for selected words remaining visible during CJK keyword masking.",
    status: "closed",
    kind: "pull-request",
    date: "2026-12-02",
    closedAt: "2026-12-02",
    url: "https://github.com/microsoft/PyRIT/pull/4809",
    technologies: ["Python", "Unicode", "pytest", "Ruff", "Type checking"],
    detail: {
      overview:
        "PyRIT's PuzzledConverter masks sensitive words in prompts. The public PR proposed a fix for selected CJK words that could remain visible.",
      problem:
        "Selected words on a standalone line in an unspaced script such as Chinese or Japanese could be skipped during post-selection numbering and replacement scans.",
      contribution:
        "Proposed adding selected-word keys to the post-selection scan keys so already-selected words are consistently masked.",
      approach: [
        "Keep candidate-selection behavior unchanged.",
        "Use the union of essential and selected word keys for numbering and replacement.",
        "Preserve boundary checks and avoid masking unselected words.",
        "Add CJK and Korean regression coverage.",
      ],
      implementation: [
        "Added coverage for Chinese Han characters, Japanese Han/Hiragana/Katakana and Korean Hanja.",
        "Kept a Korean Hangul control case to confirm unchanged behavior.",
        "Added occurrence-order and unselected-word control tests.",
      ],
      review:
        "The pull request was closed without merging on December 2, 2026.",
      outcome:
        "Closed, not merged. It remains visible as an unmerged contribution attempt, not as landed work.",
    },
  },
  {
    id: "redteam-tools-maxx",
    slug: "redteam-tools-maxx",
    repoName: "RedTeam-Tools",
    repoUrl: "https://github.com/A-poc/RedTeam-Tools",
    repoDescription:
      "Tools and techniques for red team and penetration testing.",
    title: "Add Maxx and Maxx-GUI to Reconnaissance",
    summary:
      "Proposed a documentation-only addition to a reconnaissance tools list.",
    status: "open",
    kind: "pull-request",
    date: "2026-12-03",
    url: "https://github.com/A-poc/RedTeam-Tools/pull/24",
    technologies: ["Markdown", "Security tooling documentation"],
  },
  {
    id: "americaslauncher-multi-game",
    slug: "americaslauncher-multi-game",
    repoName: "AmericasLauncher",
    repoUrl: "https://github.com/isaac-btw/AmericasLauncher",
    repoDescription: "Windows game launcher project.",
    title: "Feature proposal: Windows multi-game library",
    summary:
      "Opened an issue proposing a scoped multi-game library for the Windows launcher.",
    status: "issue",
    kind: "issue",
    date: "2026-12-04",
    closedAt: "2026-12-05",
    url: "https://github.com/isaac-btw/AmericasLauncher/issues/212",
    technologies: ["Windows"],
  },
];

export function formatContributionDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
