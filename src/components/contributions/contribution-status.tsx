import { CircleDot, GitMerge, GitPullRequestClosed } from "lucide-react";

import type { ContributionStatus } from "@/data/contributions";
import { cn } from "@/lib/cn";

const statusConfig: Record<
  ContributionStatus,
  { label: string; className: string; icon: typeof GitMerge }
> = {
  merged: {
    label: "Merged",
    className: "border-brand/15 bg-brand-soft text-brand-strong",
    icon: GitMerge,
  },
  open: {
    label: "Open",
    className: "border-[#eadcba] bg-[#fbf7eb] text-[#72551b]",
    icon: CircleDot,
  },
  closed: {
    label: "Closed",
    className: "border-line bg-white text-muted",
    icon: GitPullRequestClosed,
  },
  issue: {
    label: "Issue",
    className: "border-line-strong bg-mint text-ink-soft",
    icon: CircleDot,
  },
};

export function ContributionStatusBadge({
  status,
  className,
}: {
  status: ContributionStatus;
  className?: string;
}) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
        config.className,
        className,
      )}
    >
      <Icon className="size-3" aria-hidden="true" />
      {config.label}
    </span>
  );
}

export function contributionStatusLabel(status: ContributionStatus) {
  return statusConfig[status].label;
}
