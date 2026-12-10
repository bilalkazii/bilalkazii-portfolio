import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type BadgeTone = "brand" | "neutral" | "outline" | "on-brand";

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
};

const toneStyles: Record<BadgeTone, string> = {
  brand: "border-brand/15 bg-brand-soft text-brand-strong",
  neutral: "border-line bg-mint text-ink-soft",
  outline: "border-line-strong bg-white/80 text-muted",
  "on-brand": "border-white/20 bg-white/10 text-white",
};

const dotStyles: Record<BadgeTone, string> = {
  brand: "bg-brand",
  neutral: "bg-sage",
  outline: "bg-sage",
  "on-brand": "bg-white",
};

export function Badge({
  children,
  tone = "brand",
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold leading-none tracking-[0.02em]",
        toneStyles[tone],
        className,
      )}
    >
      {dot ? (
        <span
          className={cn("size-1.5 rounded-full", dotStyles[tone])}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}
