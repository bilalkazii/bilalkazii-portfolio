import {
  ArrowRight,
  ArrowUpRight,
  CircleDot,
  Compass,
  GitMerge,
  GitPullRequestClosed,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import { GithubIcon as Github } from "@/components/icons/github";
import { ContributionExplorer } from "@/components/sections/contribution-explorer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  contributionEcosystems,
  contributionVerifiedAt,
  contributions,
  formatContributionDate,
} from "@/data/contributions";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

const summaryItems = [
  {
    label: "Merged",
    status: "merged" as const,
    icon: GitMerge,
    className: "text-brand-strong",
  },
  {
    label: "Open",
    status: "open" as const,
    icon: CircleDot,
    className: "text-[#72551b]",
  },
  {
    label: "Closed",
    status: "closed" as const,
    icon: GitPullRequestClosed,
    className: "text-muted",
  },
  {
    label: "Issues",
    status: "issue" as const,
    icon: ShieldCheck,
    className: "text-ink-soft",
  },
];

const ecosystemLabels = {
  merged: "Merged contribution",
  closed: "Closed, not merged",
  explored: "Explored, no verified contribution",
} as const;

export function OpenSource() {
  const mergedCount = contributions.filter(
    (record) => record.status === "merged",
  ).length;
  const openCount = contributions.filter(
    (record) => record.status === "open",
  ).length;
  const closedCount = contributions.filter(
    (record) => record.status === "closed",
  ).length;
  const issueCount = contributions.filter(
    (record) => record.status === "issue",
  ).length;
  const counts = {
    merged: mergedCount,
    open: openCount,
    closed: closedCount,
    issue: issueCount,
  };

  return (
    <section id="open-source" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Open source"
            title={
              <>
                Building Beyond{" "}
                <span className="block text-brand">My Own Projects.</span>
              </>
            }
            description="I believe great engineering grows through collaboration. Beyond building independent products, I contribute to open-source ecosystems, explore unfamiliar codebases and work on problems that improve software for the wider engineering community."
            action={
              <Button
                href={siteConfig.github}
                external
                icon={Github}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                GitHub profile
              </Button>
            }
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {summaryItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-line bg-white px-4 py-3.5 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn("text-xs font-bold", item.className)}>
                      {item.label}
                    </span>
                    <Icon
                      className={cn("size-3.5", item.className)}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-2xl font-extrabold leading-none tracking-[-0.04em] text-ink">
                    {counts[item.status]}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-muted">
                    verified record{counts[item.status] === 1 ? "" : "s"}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8">
            <ContributionExplorer records={contributions} />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                  <Compass className="size-3.5" aria-hidden="true" />
                  Ecosystem investigation
                </p>
                <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em] text-ink sm:text-2xl">
                  Repositories explored, with boundaries made clear
                </h3>
              </div>
              <p className="max-w-md text-[11px] leading-5 text-muted">
                Exploration is listed separately from contribution records. A
                repository is not presented as a contribution unless a public
                record was verified.
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {contributionEcosystems.map((ecosystem) => (
                <a
                  key={ecosystem.name}
                  href={ecosystem.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-line bg-white p-4 shadow-soft transition-colors hover:border-brand/25 hover:bg-mint/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-sm font-extrabold text-ink group-hover:text-brand-strong">
                      {ecosystem.name}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className={cn(
                      "mt-3 inline-flex rounded-full border px-2.5 py-1 text-[9px] font-bold leading-none",
                      ecosystem.status === "merged"
                        ? "border-brand/15 bg-brand-soft text-brand-strong"
                        : ecosystem.status === "closed"
                          ? "border-line bg-canvas text-muted"
                          : "border-line bg-white text-muted",
                    )}
                  >
                    {ecosystemLabels[ecosystem.status]}
                  </span>
                  <span className="mt-2 block text-[11px] leading-5 text-muted">
                    {ecosystem.note}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <Card className="mt-6 flex flex-col gap-5 bg-mint/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-soft">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-ink">
                  Verification methodology
                </p>
                <p className="mt-1 max-w-2xl text-[11px] leading-5 text-muted">
                  Every status and date was checked against public GitHub
                  records on {formatContributionDate(contributionVerifiedAt)}.
                  Merged, open, closed and issue records are distinct; no
                  contribution metrics are inferred.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                href={siteConfig.github}
                external
                size="md"
                icon={Github}
                className="shrink-0"
              >
                View profile
              </Button>
              <Link
                href="/projects/open-source-engineering"
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 py-2.5 text-xs font-bold text-ink-soft shadow-soft transition-colors hover:border-brand/30 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Engineering case study
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
