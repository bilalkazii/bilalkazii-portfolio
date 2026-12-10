"use client";

import { ArrowRight } from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

import {
  finalChapterIndex,
  journeyChapters,
} from "./journey-data";

type JourneyOverlayProps = {
  activeIndex: number;
  progressBarRef: { current: HTMLDivElement | null };
};

export function JourneyOverlay({
  activeIndex,
  progressBarRef,
}: JourneyOverlayProps) {
  const chapter = journeyChapters[activeIndex];
  const isFinal = activeIndex === finalChapterIndex;
  const Icon = chapter.icon;
  const total = journeyChapters.length;

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <ol className="sr-only" aria-label="Journey chapters">
        {journeyChapters.map((item, index) => (
          <li
            key={item.id}
            aria-current={index === activeIndex ? "step" : undefined}
          >
            {item.title}: {item.description}
          </li>
        ))}
      </ol>

      <div className="journey-top-label absolute left-4 top-4 z-20 sm:left-6 sm:top-6">
        <Badge tone="outline" dot>
          The journey
        </Badge>
      </div>

      <div
        aria-hidden="true"
        className="journey-chapter-count absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-3.5 py-2 text-[11px] font-semibold text-muted shadow-soft backdrop-blur sm:right-6 sm:top-6"
      >
        <span className="text-brand">{chapter.index}</span>
        <span className="text-line-strong">/</span>
        <span>{String(total).padStart(2, "0")}</span>
      </div>

      <ol
        aria-hidden="true"
        className="journey-chapter-rail absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 xl:flex"
      >
        {journeyChapters.map((item, index) => (
          <li
            key={item.id}
            className={cn(
              "flex items-center justify-end gap-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300",
              index === activeIndex ? "text-brand" : "text-muted",
            )}
          >
            <span>{item.shortTitle}</span>
            <span
              className={cn(
                "h-px transition-all duration-300",
                index === activeIndex ? "w-6 bg-brand" : "w-2.5 bg-line-strong",
              )}
            />
          </li>
        ))}
      </ol>

      <div
        className={cn(
          "absolute inset-x-4 bottom-5 z-20",
          isFinal
            ? "sm:inset-x-auto sm:bottom-6 sm:left-1/2 sm:w-[min(560px,calc(100%-3rem))] sm:-translate-x-1/2"
            : "sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[360px]",
        )}
      >
        {isFinal ? (
          <div
            key={chapter.id}
            className="journey-final-card pointer-events-auto animate-rise rounded-[1.75rem] border border-white/85 bg-white/95 p-5 shadow-[0_28px_70px_-36px_rgba(9,60,38,0.55)] backdrop-blur-xl [animation-duration:600ms] sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                Chapter {chapter.index} · Today
              </p>
              <span className="journey-final-icon grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
              </span>
            </div>
            <h3 className="mt-3 text-[1.65rem] font-extrabold leading-[1.06] tracking-[-0.045em] text-ink sm:text-[2rem]">
              Building Technology That Creates{" "}
              <span className="text-brand">Real Impact.</span>
            </h3>
            <p className="journey-final-role mt-3 text-xs font-medium leading-5 text-muted sm:text-[13px]">
              Engineer · Technology Builder · Problem Solver
            </p>
            <div className="journey-final-actions mt-5 flex flex-wrap gap-2">
              <Button href="#projects" size="md" icon={ArrowRight}>
                View projects
              </Button>
              <Button
                href={siteConfig.github}
                external
                variant="secondary"
                icon={Github}
              >
                GitHub
              </Button>
            </div>
          </div>
        ) : (
          <div
            key={chapter.id}
            aria-hidden="true"
            className="animate-rise rounded-[1.5rem] border border-white/85 bg-white/95 p-4 shadow-[0_24px_54px_-30px_rgba(9,60,38,0.5)] backdrop-blur-xl [animation-duration:520ms] sm:p-5"
          >
            <div className="flex items-start gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                  Chapter {chapter.index} · {chapter.shortTitle}
                </p>
                <h3 className="mt-1 text-[17px] font-extrabold leading-snug tracking-[-0.025em] text-ink sm:text-lg">
                  {chapter.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-muted">
                  {chapter.description}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                On the road
              </span>
              <span className="text-[10px] font-semibold text-ink-soft">
                {chapter.index} / {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/40"
      >
        <div
          ref={progressBarRef}
          className="h-full origin-left scale-x-0 bg-brand"
        />
      </div>

    </div>
  );
}
