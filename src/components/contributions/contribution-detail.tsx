import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  GitPullRequest,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContributionStatusBadge } from "@/components/contributions/contribution-status";
import { Button } from "@/components/ui/button";
import {
  formatContributionDate,
  type Contribution,
} from "@/data/contributions";

function DetailSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  const id = `contribution-section-${number}`;

  return (
    <section
      aria-labelledby={id}
      className="grid gap-3 border-t border-line py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:py-9"
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
        {number}
      </p>
      <div>
        <h2
          id={id}
          className="text-xl font-extrabold tracking-[-0.03em] text-ink sm:text-2xl"
        >
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-sm leading-6 text-muted"
        >
          <CheckCircle2
            className="mt-1 size-3.5 shrink-0 text-brand"
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ContributionDetail({
  contribution,
}: {
  contribution: Contribution;
}) {
  const detail = contribution.detail;
  if (!detail) return null;

  return (
    <article className="pb-16 pt-8 sm:pb-20 sm:pt-12">
      <div className="container-page">
        <Link
          href="/#open-source"
          className="inline-flex items-center gap-2 rounded-full text-sm font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to open source
        </Link>

        <header className="mt-7 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={contribution.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10px] font-bold text-ink-soft transition-colors hover:border-brand/30 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {contribution.repoName}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
            <ContributionStatusBadge status={contribution.status} />
            <span className="text-[10px] font-semibold text-muted">
              {formatContributionDate(contribution.date)}
            </span>
          </div>

          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
            Open-source contribution record
          </p>
          <h1 className="mt-2 text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.05em] text-ink">
            {contribution.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            {contribution.summary}
          </p>

          <ul
            aria-label="Contribution technologies"
            className="mt-5 flex flex-wrap gap-2"
          >
            {contribution.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-semibold text-ink-soft"
              >
                {technology}
              </li>
            ))}
          </ul>
        </header>

        <div className="mt-10 border-t border-line sm:mt-12">
          <DetailSection number="01" title="Repository overview">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {detail.overview}
            </p>
          </DetailSection>

          <DetailSection number="02" title="Problem or issue">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {detail.problem}
            </p>
          </DetailSection>

          <DetailSection number="03" title="My contribution">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {detail.contribution}
            </p>
          </DetailSection>

          <DetailSection number="04" title="Technical approach">
            <BulletList items={detail.approach} />
          </DetailSection>

          <DetailSection number="05" title="Implementation details">
            <BulletList items={detail.implementation} />
          </DetailSection>

          <DetailSection number="06" title="Review process">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {detail.review}
            </p>
          </DetailSection>

          <DetailSection number="07" title="Final outcome">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {detail.outcome}
            </p>
          </DetailSection>

          <DetailSection number="08" title="Original GitHub links">
            <div className="flex flex-wrap gap-3">
              <Button href={contribution.url} external icon={GitPullRequest}>
                {contribution.kind === "issue"
                  ? "View original issue"
                  : "View original pull request"}
              </Button>
              <Button
                href={contribution.repoUrl}
                external
                variant="secondary"
                icon={ArrowUpRight}
              >
                View repository
              </Button>
            </div>
          </DetailSection>
        </div>
      </div>
    </article>
  );
}
