import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
};

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[1.75rem] border border-line/90 bg-surface shadow-soft",
        interactive &&
          "transition duration-300 ease-out hover:-translate-y-1 hover:border-brand/25 hover:shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
