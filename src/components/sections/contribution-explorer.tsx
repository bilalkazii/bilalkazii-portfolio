"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GitPullRequest,
  MessageSquareText,
} from "lucide-react";
import Link from "next/link";

import { ContributionStatusBadge } from "@/components/contributions/contribution-status";
import { Card } from "@/components/ui/card";
import {
  contributionFilters,
  formatContributionDate,
  type Contribution,
  type ContributionFilter,
} from "@/data/contributions";
import { cn } from "@/lib/cn";

const statusAccent: Record<Contribution["status"], string> = {
  merged: "border-brand/20",
  open: "border-[#eadcba]",
  closed: "border-line",
  issue: "border-line-strong",
};

const timelineDot: Record<Contribution["status"], string> = {
  merged: "bg-brand",
  open: "bg-[#b1832f]",
  closed: "bg-sage",
  issue: "bg-ink-soft",
};

function ContributionCard({ record }: { record: Contribution }) {
  const Icon =
    record.kind === "issue" ? MessageSquareText : GitPullRequest;
  const linkLabel =
    record.kind === "issue" ? "View issue" : "View pull request";

  return (
    <article className="h-full" data-contribution-card>
      <Card
        className={cn(
          "flex h-full flex-col border p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-card sm:p-6",
          statusAccent[record.status],
        )}
      >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <a
            href={record.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {record.repoName}
            <ArrowUpRight className="size-3.5 text-sage" aria-hidden="true" />
          </a>
          <p className="mt-1.5 text-[11px] leading-5 text-muted">
            {record.repoDescription}
          </p>
        </div>
        <ContributionStatusBadge status={record.status} />
      </div>

      <h3 className="mt-5 text-[15px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
        {record.title}
      </h3>
      <p className="mt-2 text-xs leading-5 text-muted">{record.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {record.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[10px] font-semibold text-ink-soft"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
        <div className="flex items-center gap-2 text-[10px] font-semibold text-muted">
          <Icon className="size-3.5" aria-hidden="true" />
          <span>
            {record.kind === "issue" ? "Issue" : "Pull request"} ·{" "}
            <time dateTime={record.date}>
              {formatContributionDate(record.date)}
            </time>
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
          {record.status === "closed"
            ? "Not merged"
            : record.status === "open"
              ? "Awaiting review"
              : record.status === "issue"
                ? record.closedAt
                  ? "Closed as completed"
                  : "Open issue"
                : "Landed"}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={record.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${linkLabel}: ${record.title} (opens in a new tab)`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          {linkLabel}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
        {record.detail ? (
          <Link
            href={`/open-source/${record.slug}`}
            aria-label={`Read contribution: ${record.title}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Read contribution
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      </Card>
    </article>
  );
}

export function ContributionExplorer({
  records,
}: {
  records: Contribution[];
}) {
  const [filter, setFilter] = useState<ContributionFilter>("all");
  const sorted = [...records].sort((a, b) => b.date.localeCompare(a.date));
  const counts = contributionFilters.reduce<Record<ContributionFilter, number>>(
    (result, item) => {
      result[item.value] =
        item.value === "all"
          ? records.length
          : records.filter((record) => record.status === item.value).length;
      return result;
    },
    { all: 0, merged: 0, open: 0, closed: 0, issue: 0 },
  );
  const visible =
    filter === "all"
      ? sorted
      : sorted.filter((record) => record.status === filter);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter open-source contributions"
      >
        {contributionFilters.map((item) => {
          const active = filter === item.value;

          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.value)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
                active
                  ? "border-brand bg-brand text-white shadow-soft"
                  : "border-line bg-white text-ink-soft hover:border-brand/30 hover:bg-mint",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "text-[10px]",
                  active ? "text-white/75" : "text-muted",
                )}
              >
                {counts[item.value]}
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-[11px] font-medium text-muted">
        Showing {visible.length} of {records.length} verified public record
        {records.length === 1 ? "" : "s"}.
      </p>

      {visible.length > 0 ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((record) => (
            <ContributionCard key={record.id} record={record} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-line-strong bg-white/70 p-6 text-sm leading-6 text-muted">
          No verified contribution records match this filter.
        </div>
      )}

      <div className="mt-10 border-t border-line pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
              Contribution timeline
            </p>
            <h3 className="mt-1 text-xl font-extrabold tracking-[-0.03em] text-ink">
              Verified activity in time order
            </h3>
          </div>
          <p className="text-[10px] font-semibold text-muted">
            Newest first
          </p>
        </div>

        {visible.length > 0 ? (
          <ol className="mt-5 space-y-0">
            {visible.map((record, index) => (
              <li
                key={`timeline-${record.id}`}
                className="relative flex gap-4 pb-6 pl-5 last:pb-0 sm:gap-5"
              >
                <span
                  className="absolute left-0 top-1.5 size-2 rounded-full ring-4 ring-canvas"
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "block size-2 rounded-full",
                      timelineDot[record.status],
                    )}
                  />
                </span>
                {index < visible.length - 1 ? (
                  <span
                    className="absolute bottom-0 left-[3.5px] top-4 w-px bg-line"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <time
                      dateTime={record.date}
                      className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted"
                    >
                      {formatContributionDate(record.date)}
                    </time>
                    <ContributionStatusBadge status={record.status} />
                  </div>
                  <p className="mt-1 text-sm font-extrabold leading-snug text-ink">
                    {record.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-5 text-muted">
                    {record.repoName} ·{" "}
                    {record.kind === "issue"
                      ? `Issue · ${record.closedAt ? "Closed as completed" : "Open"}`
                      : "Pull request"}
                  </p>
                  {record.detail ? (
                    <Link
                      href={`/open-source/${record.slug}`}
                      aria-label={`Explore this record: ${record.title}`}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                    >
                      Explore this record
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={record.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View original issue: ${record.title} (opens in a new tab)`}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                    >
                      View original issue
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 text-xs leading-5 text-muted">
            No timeline records match this filter.
          </p>
        )}
      </div>
    </div>
  );
}
