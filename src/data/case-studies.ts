import { Flag, GitPullRequest, Radar, School, Store } from "lucide-react";

import type { IconComponent } from "@/types/icon";

export type ProjectAccent = "emerald" | "mint" | "forest" | "sage";
export type DeliveryStatus = "complete";
export type EvidenceLevel = "verified" | "partial" | "pending";
export type EvidenceStatus =
  | "source"
  | "partial"
  | "unverified"
  | "not-implemented"
  | "merged"
  | "open"
  | "closed-not-merged"
  | "no-match";
export type TechnologyStatus =
  | "source"
  | "partial"
  | "reference"
  | "migration-target"
  | "unverified";

export type ProjectFact = {
  title: string;
  detail: string;
  status: EvidenceStatus;
  href?: string;
};

export type ProjectTechnology = {
  name: string;
  status: TechnologyStatus;
  note?: string;
};

export type ArchitectureStep = {
  title: string;
  detail: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  note?: string;
};

export type OpenSourceRecord = {
  name: string;
  repository: string;
  status: EvidenceStatus;
  detail: string;
  pullRequest?: string;
  pullRequestTitle?: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  tags: string[];
  icon: IconComponent;
  accent: ProjectAccent;
  deliveryStatus: DeliveryStatus;
  deliveryLabel: string;
  deliveryNote: string;
  evidenceLevel: EvidenceLevel;
  evidenceLabel: string;
  featured?: boolean;
  caseStudy: {
    overview: string;
    problem: string;
    role: string;
    architecture?: {
      title: string;
      description: string;
      steps: ArchitectureStep[];
      note?: string;
    };
    architectureNote?: string;
    technologies: ProjectTechnology[];
    decisions: ProjectFact[];
    highlights: ProjectFact[];
    challenges: ProjectFact[];
    outcomes: string;
    screenshots: ProjectScreenshot[];
    screenshotsNote?: string;
    links: ProjectLink[];
    openSource?: {
      checkedAt: string;
      requestedRepositories: OpenSourceRecord[];
      verifiedPullRequests: OpenSourceRecord[];
    };
  };
};

const styleHubScreenshot = (name: string, alt: string): ProjectScreenshot => ({
  src: `https://raw.githubusercontent.com/bilalkazii/stylehub-pos/0f64238afc8d85cf5d67fc396ee2a19b252d4503/docs/qa-screenshots/${name}`,
  alt,
  caption:
    "Repository QA capture. Displayed values are not claimed as production results.",
});

const openSourceRequestedRepositories: OpenSourceRecord[] = [
  {
    name: "OpenBB",
    repository: "https://github.com/openbq-org/OpenBB",
    status: "no-match",
    detail:
      "No matching public pull request by bilalkazii was found in the reviewed author search.",
  },
  {
    name: "PyRIT",
    repository: "https://github.com/microsoft/PyRIT",
    status: "closed-not-merged",
    detail: "PR #4809 was closed without merging.",
    pullRequest: "https://github.com/microsoft/PyRIT/pull/4809",
    pullRequestTitle: "FIX: prevent CJK keyword masking leaks",
  },
  {
    name: "OpenHands",
    repository: "https://github.com/OpenHands/OpenHands",
    status: "no-match",
    detail:
      "No matching public pull request by bilalkazii was found in the reviewed author search.",
  },
  {
    name: "Zeek",
    repository: "https://github.com/zeek/zeek",
    status: "no-match",
    detail:
      "No matching public pull request by bilalkazii was found in the reviewed author search.",
  },
  {
    name: "FeatureGraph",
    repository: "https://github.com/Pakheria/featuregraph",
    status: "merged",
    detail: "PR #16 was merged into the canonical repository.",
    pullRequest: "https://github.com/Pakheria/featuregraph/pull/16",
    pullRequestTitle: "feat: add featuregraph stats graph health summary",
  },
  {
    name: "FastF1",
    repository: "https://github.com/theOehrly/Fast-F1",
    status: "no-match",
    detail:
      "No matching public pull request by bilalkazii was found in the reviewed author search.",
  },
];

const verifiedPullRequests: OpenSourceRecord[] = [
  {
    name: "FeatureGraph",
    repository: "https://github.com/Pakheria/featuregraph",
    status: "merged",
    detail:
      "Added an index-first graph health summary with deterministic text/JSON output, validation, tests and documentation.",
    pullRequest: "https://github.com/Pakheria/featuregraph/pull/16",
    pullRequestTitle: "feat: add featuregraph stats graph health summary",
  },
  {
    name: "TachyonCMS",
    repository: "https://github.com/tachyon-cms/tachyoncms",
    status: "merged",
    detail:
      "Added a repeatable soak-testing harness covering workload generation, server resource monitoring and PostgreSQL connection growth.",
    pullRequest: "https://github.com/tachyon-cms/tachyoncms/pull/415",
    pullRequestTitle: "test: add repeatable soak-testing harness",
  },
  {
    name: "egui-charts",
    repository: "https://github.com/userFRM/egui-charts",
    status: "merged",
    detail:
      "Propagated feed capabilities to the indicator chooser so the existing option-chain profile can be registered when supported.",
    pullRequest: "https://github.com/userFRM/egui-charts/pull/4690",
    pullRequestTitle:
      "fix(terminal): propagate option chain capabilities to study chooser",
  },
  {
    name: "AgentBench",
    repository: "https://github.com/PicadoLabs/agent-bench",
    status: "merged",
    detail:
      "Added configurable Docker sandbox memory and CPU limits with input validation and tests.",
    pullRequest: "https://github.com/PicadoLabs/agent-bench/pull/11",
    pullRequestTitle: "feat: add configurable Docker sandbox resource limits",
  },
  {
    name: "PyRIT",
    repository: "https://github.com/microsoft/PyRIT",
    status: "closed-not-merged",
    detail:
      "Proposed a CJK keyword-masking fix with Unicode regression tests. GitHub records the PR as closed and not merged.",
    pullRequest: "https://github.com/microsoft/PyRIT/pull/4809",
    pullRequestTitle: "FIX: prevent CJK keyword masking leaks",
  },
  {
    name: "RedTeam-Tools",
    repository: "https://github.com/A-poc/RedTeam-Tools",
    status: "open",
    detail:
      "Open documentation-only pull request adding Maxx and Maxx-GUI to a reconnaissance tools list; it is not merged.",
    pullRequest: "https://github.com/A-poc/RedTeam-Tools/pull/24",
    pullRequestTitle: "Add Maxx and Maxx-GUI to Reconnaissance",
  },
];

const styleHubScreenshots = [
  styleHubScreenshot(
    "dashboard.png",
    "StyleHub POS owner portal dashboard QA capture",
  ),
  styleHubScreenshot(
    "products.png",
    "StyleHub POS product catalog owner portal QA capture",
  ),
  styleHubScreenshot(
    "inventory.png",
    "StyleHub POS inventory owner portal QA capture",
  ),
  styleHubScreenshot(
    "mobile-nav-375.png",
    "StyleHub POS owner portal navigation at 375 pixels",
  ),
];

export const projects: Project[] = [
  {
    slug: "vibe",
    name: "VIBE",
    category: "AI & Intelligent Systems",
    summary: "AI-powered behavioural intelligence platform.",
    tags: ["AI", "Behavioural intelligence"],
    icon: Radar,
    accent: "emerald",
    deliveryStatus: "complete",
    deliveryLabel: "Complete — handed over",
    deliveryNote: "Contracted scope delivered and handed over to the client.",
    evidenceLevel: "pending",
    evidenceLabel: "Implementation evidence not publicly available",
    featured: true,
    caseStudy: {
      overview:
        "VIBE is complete and was handed over to the client. It is described in the supplied brief as an AI-powered behavioural intelligence platform. Public implementation material was not available for independent verification, so this page does not infer architecture or claim unverified technical details.",
      problem:
        "The supplied brief positions VIBE around behavioural intelligence. A detailed problem statement, target users and acceptance criteria are not publicly available, so those specifics are withheld rather than inferred.",
      role:
        "The contracted scope was delivered and handed over to the client. Specific responsibilities and implementation details are not publicly available for independent verification.",
      architectureNote:
        "Public implementation architecture is not available. No diagram is inferred; delivery is complete per client confirmation.",
      technologies: [],
      decisions: [],
      highlights: [
        {
          title: "Multimodal analysis",
          detail:
            "Listed in the supplied brief; implementation details are not publicly available for independent verification.",
          status: "unverified",
        },
        {
          title: "Computer vision and audio processing",
          detail:
            "Listed in the supplied brief; implementation details are not publicly available for independent verification.",
          status: "unverified",
        },
        {
          title: "Behavioural feature extraction and AI pipeline",
          detail:
            "Listed in the supplied brief; implementation details are not publicly available for independent verification.",
          status: "unverified",
        },
        {
          title: "Backend architecture, privacy and security",
          detail:
            "Listed in the supplied brief; implementation details are not publicly available for independent verification.",
          status: "unverified",
        },
      ],
      challenges: [],
      outcomes:
        "Client-confirmed complete and handed over. No deployment, user, performance or outcome metrics are publicly available, and none are claimed.",
      screenshots: [],
      screenshotsNote:
        "No approved public screenshots are available for independent verification.",
      links: [],
    },
  },
  {
    slug: "mizaan-school-ecosystem",
    name: "Mizaan School Ecosystem",
    category: "Software & Product Engineering",
    summary: "Integrated enterprise education platform.",
    tags: ["Education", "Integrated platform"],
    icon: School,
    accent: "mint",
    deliveryStatus: "complete",
    deliveryLabel: "Complete — handed over",
    deliveryNote: "Contracted scope delivered and handed over to the client.",
    evidenceLevel: "pending",
    evidenceLabel: "School platform evidence not publicly available",
    caseStudy: {
      overview:
        "The Mizaan School Ecosystem is complete and was handed over to the client. The public MizaanTech repository reviewed contains the corporate website, not the school applications or backend, so this page does not infer the school platform's architecture or unverified technical details.",
      problem:
        "The supplied brief describes an integrated enterprise education platform. Detailed user needs and acceptance criteria are not publicly available, so those specifics are withheld rather than inferred.",
      role:
        "The contracted scope was delivered and handed over to the client. Specific responsibilities and implementation details are not publicly available for independent verification.",
      architectureNote:
        "The school-platform architecture is not publicly available, and the corporate website repository does not represent it. No diagram is inferred; delivery is complete per client confirmation.",
      technologies: [
        { name: "Flutter", status: "unverified" },
        { name: "Laravel", status: "unverified" },
      ],
      decisions: [],
      highlights: [
        {
          title: "Parent and teacher applications",
          detail:
            "Listed in the supplied brief; implementation details are not publicly available for independent verification.",
          status: "unverified",
        },
        {
          title: "Management portal and role-based access control",
          detail:
            "Listed in the supplied brief; implementation details are not publicly available for independent verification.",
          status: "unverified",
        },
        {
          title: "Database architecture, APIs and production readiness",
          detail:
            "Listed in the supplied brief; implementation details are not publicly available for independent verification.",
          status: "unverified",
        },
      ],
      challenges: [],
      outcomes:
        "Client-confirmed complete and handed over. No deployment, usage or outcome metrics are publicly available, and none are claimed.",
      screenshots: [],
      screenshotsNote:
        "No approved public school-platform screenshots are available for independent verification.",
      links: [
        {
          label: "MizaanTech corporate website repository",
          href: "https://github.com/bilalkazii/mizaantech-website",
          note: "This is the public corporate website source, not evidence of the school ecosystem.",
        },
      ],
    },
  },
  {
    slug: "offline-first-retail-pos",
    name: "Offline-First Retail POS",
    category: "Software & Product Engineering",
    summary:
      "Apparel retail point-of-sale with a Flutter cashier, local SQLite checkout and queued synchronization.",
    tags: ["Flutter", "Offline-first", "SQLite"],
    icon: Store,
    accent: "forest",
    deliveryStatus: "complete",
    deliveryLabel: "Complete — handed over",
    deliveryNote: "Contracted scope delivered and handed over to the client.",
    evidenceLevel: "partial",
    evidenceLabel:
      "Source evidence reviewed; hardware and deployment not independently verifiable",
    featured: true,
    caseStudy: {
      overview:
        "The StyleHub POS project is complete and was handed over to the client. The public repository contains a Flutter cashier, a Next.js owner portal, and reference/target backend implementations for apparel retail.",
      problem:
        "The repository describes a counter workflow that must keep recording sales when the network is unavailable, then synchronize queued work when connectivity returns.",
      role:
        "This case study is based on implementation in the public repository under bilalkazii. Delivery is client-confirmed; specific employment responsibilities and production usage are not publicly available.",
      architecture: {
        title: "Cashier and synchronization flow",
        description:
          "The cashier writes locally first. Sync and receipt output are queued from the same checkout transaction.",
        steps: [
          {
            title: "Scan and cart",
            detail: "Flutter cashier resolves product codes against local catalog data.",
          },
          {
            title: "SQLite checkout",
            detail: "Sale, inventory decrement, sync outbox and receipt job are committed atomically.",
          },
          {
            title: "Sync outbox",
            detail: "Queued sales use retry/backoff, idempotency and conflict handling.",
          },
          {
            title: "API backends",
            detail: "FastAPI/PostgreSQL reference; Laravel/MySQL replacement target during migration.",
          },
        ],
        note:
          "Bluetooth receipt printing is a parallel local job. Scanner and printer code is present; physical hardware behavior is not independently verifiable from the public repository.",
      },
      technologies: [
        { name: "Flutter / Dart", status: "source" },
        { name: "Riverpod", status: "source" },
        { name: "SQLite / sqflite", status: "source" },
        { name: "mobile_scanner", status: "source" },
        { name: "ESC/POS over Bluetooth SPP", status: "partial" },
        { name: "FastAPI / PostgreSQL", status: "reference" },
        { name: "Laravel / MySQL-MariaDB", status: "migration-target" },
        { name: "Next.js owner portal", status: "source" },
      ],
      decisions: [
        {
          title: "Local-first checkout transaction",
          detail: "The repository writes sale lines, stock changes, sync outbox and print job together in a SQLite transaction.",
          status: "source",
        },
        {
          title: "Outbox-based synchronization",
          detail: "Cashier writes are queued locally and sent with retry/idempotency handling rather than requiring a live connection at checkout.",
          status: "source",
        },
        {
          title: "Shared backend API contract",
          detail:
            "The README documents an identical API contract between the FastAPI reference backend and the Laravel production backend.",
          status: "source",
        },
      ],
      highlights: [
        {
          title: "Flutter cashier and local SQLite data path",
          detail: "Cashier features and local persistence are present in the repository source.",
          status: "source",
        },
        {
          title: "Catalog, inventory and sale workflows",
          detail: "Product variants, physical inventory items, sales, returns and stock adjustments are represented in code.",
          status: "source",
        },
        {
          title: "Offline outbox synchronization",
          detail: "The sync service contains retries, idempotency handling and conflict states.",
          status: "source",
        },
        {
          title: "QR/barcode scanning and ESC/POS printing",
          detail:
            "Scanner and Bluetooth/ESC-POS code paths are present; physical device behavior is not independently verifiable.",
          status: "partial",
        },
        {
          title: "Backend and deployment evidence",
          detail:
            "The repository documents both backend implementations and release material; live deployment and production results are not publicly available.",
          status: "partial",
        },
      ],
      challenges: [
        {
          title: "Checkout while offline",
          detail: "Local atomic writes and an outbox preserve a retryable record before server synchronization.",
          status: "source",
        },
        {
          title: "Hardware evidence boundary",
          detail:
            "Scanner and Bluetooth printer integrations exist in source; physical device behavior is not independently verifiable.",
          status: "partial",
        },
      ],
      outcomes:
        "Client-confirmed complete and handed over. No production usage, revenue or performance metrics are publicly available; the repository's owner-portal mock mode is a local development convenience, not a delivery status.",
      screenshots: styleHubScreenshots,
      screenshotsNote:
        "These public QA captures show the web owner portal. Cashier-device and physical printer/scanner captures are not publicly available.",
      links: [
        {
          label: "StyleHub POS repository",
          href: "https://github.com/bilalkazii/stylehub-pos/tree/phase-14-hostinger-staging",
        },
        {
          label: "Cashier release readiness notes",
          href: "https://github.com/bilalkazii/stylehub-pos/blob/phase-14-hostinger-staging/docs/cashier-release-readiness.md",
        },
      ],
    },
  },
  {
    slug: "karting-platform",
    name: "Karting Platform",
    category: "Motorsport & Automotive Technology",
    summary:
      "Software-only karting league platform with race-session workflows and championship scoring.",
    tags: ["Laravel", "Race management", "Championships"],
    icon: Flag,
    accent: "sage",
    deliveryStatus: "complete",
    deliveryLabel: "Complete — handed over",
    deliveryNote: "Contracted scope delivered and handed over to the client.",
    evidenceLevel: "verified",
    evidenceLabel:
      "Source evidence reviewed; deployment not independently verifiable",
    featured: true,
    caseStudy: {
      overview:
        "The Karting Platform is complete and was handed over to the client. The public Laravel repository is a software-only karting league application whose README identifies it as the rewrite of an earlier Next.js prototype.",
      problem:
        "The repository supports organizing private karting groups, drivers, manual race sessions and championship standings. Delivery is client-confirmed; external deployment details are not publicly available.",
      role:
        "The public implementation is in the bilalkazii repository. Delivery is client-confirmed; specific employment context and operational usage are not publicly available.",
      architecture: {
        title: "Race and championship architecture",
        description:
          "The server-rendered application keeps race transitions and standings calculations in domain services.",
        steps: [
          {
            title: "Browser UI",
            detail: "Blade views and Alpine.js interactions.",
          },
          {
            title: "Laravel web layer",
            detail: "Named routes, controllers, validation and authorization policies.",
          },
          {
            title: "Domain services",
            detail: "RaceService state transitions and StandingsService scoring.",
          },
          {
            title: "Relational storage",
            detail: "SQLite for local setup; MySQL/MariaDB configured for production.",
          },
        ],
        note:
          "Qualifying and race timing are entered manually. Hardware timing, lap counting, RFID and camera timing are explicitly out of scope in the repository README.",
      },
      technologies: [
        { name: "Laravel 13", status: "source" },
        { name: "PHP 8.3+", status: "source" },
        { name: "Blade and Alpine.js", status: "source" },
        { name: "Tailwind CSS v4", status: "source" },
        { name: "SQLite local database", status: "source" },
        { name: "MySQL / MariaDB configuration", status: "source" },
        { name: "PHPUnit", status: "source" },
      ],
      decisions: [
        {
          title: "Server-enforced race state machine",
          detail: "Race lifecycle transitions are centralized in RaceService rather than left to client-only state.",
          status: "source",
        },
        {
          title: "Scoring as derived data",
          detail: "StandingsService computes results and points instead of storing duplicate derived standings.",
          status: "source",
        },
        {
          title: "Hashed single-use invitations",
          detail: "Invite tokens are stored as SHA-256 digests and accepted in a transaction.",
          status: "source",
        },
      ],
      highlights: [
        {
          title: "Groups, roles, drivers and teams",
          detail: "Repository models, policies and views cover group membership and team management.",
          status: "source",
        },
        {
          title: "Manual race-session lifecycle",
          detail: "Draft, lobby, qualifying, grid, racing and completed/cancelled states are handled in RaceService.",
          status: "source",
        },
        {
          title: "Qualifying, results and standings",
          detail: "Manual time entry, grid overrides, classifications and configurable championship scoring are present in code.",
          status: "source",
        },
        {
          title: "Driver CSV import and invitations",
          detail: "Two-step CSV preview/confirm and hashed single-use invite workflows are present in source.",
          status: "source",
        },
        {
          title: "Automated hardware timing or booking system",
          detail:
            "Not part of the documented V1 scope; the README explicitly excludes hardware timing. This does not affect the client-confirmed contracted delivery.",
          status: "not-implemented",
        },
      ],
      challenges: [
        {
          title: "Race transitions and auditability",
          detail: "A server-side state machine and append-only race-event records keep session changes explicit.",
          status: "source",
        },
        {
          title: "Timing constraints",
          detail: "The current V1 intentionally uses human-entered stopwatch times rather than track hardware integration.",
          status: "source",
        },
      ],
      outcomes:
        "Client-confirmed complete and handed over. No production deployment, user count or performance outcomes are publicly available, and none are claimed.",
      screenshots: [],
      screenshotsNote:
        "No approved public Karting Platform screenshots are available for independent verification.",
      links: [
        {
          label: "Current Laravel implementation",
          href: "https://github.com/bilalkazii/karting-league-laravel",
        },
        {
          label: "Superseded Next.js prototype",
          href: "https://github.com/bilalkazii/karting-league",
          note: "Prototype only; the Laravel repository identifies itself as the rewrite.",
        },
      ],
    },
  },
  {
    slug: "open-source-engineering",
    name: "Open Source Engineering",
    category: "Open Source Contributions",
    summary:
      "A transparent record of public pull requests, with each repository and merge state linked.",
    tags: ["Python", "Rust", "Testing", "Developer tools"],
    icon: GitPullRequest,
    accent: "emerald",
    deliveryStatus: "complete",
    deliveryLabel: "Complete — public record reviewed",
    deliveryNote: "Open-source contribution records completed and reviewed.",
    evidenceLevel: "verified",
    evidenceLabel: "Public PR records verified",
    caseStudy: {
      overview:
        "The Open Source Engineering project is complete. This page lists public pull requests authored by bilalkazii and reports each state individually. Forks are not treated as contributions, and closed or open PRs are not described as merged work.",
      problem:
        "The linked PRs address separate issues in the respective projects; each contribution summary is taken from its public PR record.",
      role:
        "GitHub public records identify bilalkazii as the author of the linked pull requests. No employment or maintainer role is implied.",
      architecture: {
        title: "Contribution workflow",
        description:
          "A high-level view of the public review process represented by the linked PRs, not an architecture diagram for one product.",
        steps: [
          {
            title: "Issue or defect",
            detail: "A concrete bug, missing behavior or observability need.",
          },
          {
            title: "Focused change",
            detail: "A bounded code or documentation update.",
          },
          {
            title: "Tests and review",
            detail: "Validation evidence is recorded in each PR where available.",
          },
          {
            title: "Repository decision",
            detail: "Merged, open or closed-unmerged state is displayed per PR.",
          },
        ],
        note:
          "A workflow diagram only; it does not imply that every listed ecosystem accepted a contribution.",
      },
      technologies: [
        { name: "Python", status: "source", note: "PyRIT, AgentBench and TachyonCMS work" },
        { name: "Rust", status: "source", note: "egui-charts terminal work" },
        { name: "Docker", status: "source", note: "AgentBench sandbox limits" },
        { name: "PostgreSQL", status: "source", note: "TachyonCMS soak-test harness" },
        { name: "GitHub Actions", status: "source", note: "TachyonCMS workflow" },
      ],
      decisions: [],
      highlights: [],
      challenges: [],
      outcomes:
        "Complete and reviewed. No aggregate adoption, download or impact metrics are claimed; individual public PR states are linked below.",
      screenshots: [],
      screenshotsNote:
        "No screenshots are needed to verify the linked public pull-request records.",
      links: [
        {
          label: "Bilal Kazi public GitHub profile",
          href: "https://github.com/bilalkazii",
        },
      ],
      openSource: {
        checkedAt: "2026-12-09",
        requestedRepositories: openSourceRequestedRepositories,
        verifiedPullRequests,
      },
    },
  },
];
