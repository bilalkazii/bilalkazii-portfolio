import { Hexagon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  onClick?: () => void;
};

export function Logo({ className, onClick }: LogoProps) {
  return (
    <Link
      href="#home"
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="relative grid size-10 place-items-center rounded-[13px] bg-brand text-white shadow-[0_10px_22px_-10px_rgba(12,122,75,0.8)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-[1.03]">
        <Hexagon className="size-6" strokeWidth={1.6} aria-hidden="true" />
        <span
          className="absolute text-[10px] font-extrabold tracking-tight"
          aria-hidden="true"
        >
          B
        </span>
      </span>
      <span className="text-[17px] font-extrabold tracking-[-0.03em] text-ink">
        Bilal Kazi
        <span className="sr-only"> — back to home</span>
      </span>
    </Link>
  );
}
