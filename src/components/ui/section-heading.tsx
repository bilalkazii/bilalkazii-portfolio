import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
          <span className="h-px w-6 bg-brand/40" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.85rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-ink">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
