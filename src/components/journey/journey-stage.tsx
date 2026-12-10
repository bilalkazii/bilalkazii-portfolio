"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

import { Badge } from "@/components/ui/badge";
import { journeyMilestones } from "@/data/domains";
import { cn } from "@/lib/cn";

const roadPath =
  "M 130 700 C 320 742 615 730 690 622 C 748 536 612 478 452 470 C 306 463 205 414 205 334 C 205 244 332 210 470 200 C 600 190 688 150 700 84";

const cardPositions = [
  "right-[3%] top-[4%] w-[48%] max-w-[256px] sm:right-[4%] sm:top-[5%]",
  "left-[3%] top-[37%] w-[48%] max-w-[256px] sm:left-[4%] sm:top-[38%]",
  "bottom-[19%] right-[4%] w-[50%] max-w-[266px] sm:bottom-[18%] sm:right-[7%]",
];

type Tree = {
  x: number;
  y: number;
  scale: number;
  kind: "pine" | "round";
};

const trees: Tree[] = [
  { x: 96, y: 176, scale: 0.95, kind: "pine" },
  { x: 196, y: 258, scale: 0.62, kind: "round" },
  { x: 700, y: 236, scale: 0.78, kind: "pine" },
  { x: 606, y: 352, scale: 0.52, kind: "round" },
  { x: 84, y: 492, scale: 0.82, kind: "pine" },
  { x: 708, y: 520, scale: 0.62, kind: "round" },
  { x: 306, y: 132, scale: 0.52, kind: "pine" },
  { x: 488, y: 92, scale: 0.42, kind: "round" },
  { x: 746, y: 76, scale: 0.5, kind: "pine" },
  { x: 52, y: 660, scale: 0.58, kind: "round" },
  { x: 386, y: 752, scale: 0.46, kind: "pine" },
  { x: 588, y: 752, scale: 0.56, kind: "round" },
  { x: 770, y: 652, scale: 0.46, kind: "pine" },
];

function PineTree() {
  return (
    <>
      <rect x="-3.5" y="4" width="7" height="20" rx="3.5" fill="#a9855f" />
      <path d="M0 -48 L17 -18 H7 L23 5 H-23 L-7 -18 H-17 Z" fill="#2f9e6b" />
      <path d="M0 -48 L10 -31 H-10 Z" fill="#4db37e" opacity="0.85" />
    </>
  );
}

function RoundTree() {
  return (
    <>
      <rect x="-3.5" y="2" width="7" height="22" rx="3.5" fill="#a9855f" />
      <circle cx="-9" cy="-7" r="16" fill="#7fbf9a" />
      <circle cx="9" cy="-11" r="18" fill="#5aab7e" />
      <circle cx="0" cy="-25" r="14" fill="#3f9a6b" />
      <circle cx="-2" cy="-18" r="9" fill="#69b98d" opacity="0.75" />
    </>
  );
}

export function JourneyStage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const floaters = root.querySelectorAll<HTMLElement>("[data-float]");

    const float = gsap.to(floaters, {
      y: -7,
      duration: 3.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.55,
    });

    return () => {
      float.kill();
      gsap.set(floaters, { clearProps: "transform" });
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="relative isolate select-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line-strong/70 bg-gradient-to-br from-[#e8f5ee] via-[#f6fbf8] to-[#dcefe3] shadow-journey sm:aspect-[4/3.6] lg:aspect-[10/10.6]">
        <div className="absolute inset-0 bg-grid-soft opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div className="absolute -left-16 top-10 size-56 rounded-full bg-white/70 blur-3xl" />
        <div className="absolute -right-10 bottom-8 size-64 rounded-full bg-glow/30 blur-3xl" />
        <div className="absolute left-1/3 top-1/4 size-40 rounded-full bg-white/40 blur-3xl" />

        <svg
          viewBox="0 0 800 800"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <filter
              id="journey-road-shadow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="0"
                dy="20"
                stdDeviation="18"
                floodColor="#0a5f3b"
                floodOpacity="0.18"
              />
            </filter>
            <linearGradient id="journey-road-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#f2faf5" />
            </linearGradient>
            <radialGradient id="journey-ground" cx="50%" cy="85%" r="75%">
              <stop offset="0" stopColor="#d7ecdf" stopOpacity="0.9" />
              <stop offset="1" stopColor="#eaf5ee" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="800" height="800" fill="url(#journey-ground)" />

          {trees.map((tree, index) => (
            <g
              key={`${tree.kind}-${index}`}
              transform={`translate(${tree.x} ${tree.y}) scale(${tree.scale})`}
              opacity="0.95"
            >
              <ellipse
                cx="0"
                cy="26"
                rx="20"
                ry="6"
                fill="#b9d8c7"
                opacity="0.55"
              />
              {tree.kind === "pine" ? <PineTree /> : <RoundTree />}
            </g>
          ))}

          <path
            d={roadPath}
            fill="none"
            stroke="#c4ddcf"
            strokeWidth="118"
            strokeLinecap="round"
            opacity="0.7"
            filter="url(#journey-road-shadow)"
          />
          <path
            d={roadPath}
            fill="none"
            stroke="url(#journey-road-fill)"
            strokeWidth="88"
            strokeLinecap="round"
          />

          <g opacity="0.7">
            <circle cx="596" cy="670" r="5" fill="#9fc9b2" />
            <circle cx="626" cy="648" r="3" fill="#b8d9c6" />
            <circle cx="344" cy="596" r="4" fill="#a9d0ba" />
            <circle cx="270" cy="170" r="3.5" fill="#b8d9c6" />
          </g>
        </svg>

        <div className="absolute left-4 top-4 z-20 sm:left-5 sm:top-5">
          <Badge tone="outline" dot>
            The journey
          </Badge>
        </div>

        {journeyMilestones.map((milestone, index) => {
          const Icon = milestone.icon;

          return (
            <div
              key={milestone.title}
              data-milestone
              className={cn("absolute z-20", cardPositions[index])}
            >
              <div
                data-float
                className="rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_20px_45px_-24px_rgba(9,60,38,0.5)] backdrop-blur-sm sm:p-4"
              >
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand">
                      Focus {milestone.index}
                    </p>
                    <h3 className="mt-1 text-[12px] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-sm">
                      {milestone.title}
                    </h3>
                    <p className="mt-1 hidden text-[10px] leading-snug text-muted sm:block sm:text-[11px]">
                      {milestone.description}
                    </p>
                  </div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-brand sm:size-10 sm:rounded-xl">
                    <Icon className="size-4 sm:size-5" strokeWidth={2} />
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        <div className="absolute bottom-[5%] left-[8%] z-20 flex items-center gap-2.5 rounded-full border border-white/90 bg-white px-4 py-2.5 shadow-float sm:px-5 sm:py-3">
          <span className="size-2.5 animate-soft-pulse rounded-full bg-brand" />
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink sm:text-[13px]">
            Start
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#e2f2e8]/80 to-transparent" />
      </div>
    </div>
  );
}
