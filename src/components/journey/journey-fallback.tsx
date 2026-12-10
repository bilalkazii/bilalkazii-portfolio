import { ArrowUpRight } from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { JourneyStage } from "@/components/journey/journey-stage";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

import {
  finalChapterIndex,
  finalMessage,
  journeyChapters,
} from "./journey-data";
import { cn } from "@/lib/cn";



const posterTrees = [
  { x: 140, y: 560, scale: 0.75, kind: "pine" },
  { x: 255, y: 620, scale: 0.6, kind: "round" },
  { x: 320, y: 430, scale: 0.55, kind: "pine" },
  { x: 480, y: 370, scale: 0.5, kind: "round" },
  { x: 720, y: 440, scale: 0.65, kind: "pine" },
  { x: 810, y: 520, scale: 0.55, kind: "round" },
  { x: 920, y: 340, scale: 0.6, kind: "pine" },
  { x: 1040, y: 300, scale: 0.5, kind: "round" },
  { x: 1110, y: 160, scale: 0.55, kind: "pine" },
  { x: 640, y: 170, scale: 0.5, kind: "pine" },
  { x: 380, y: 640, scale: 0.48, kind: "round" },
  { x: 980, y: 600, scale: 0.52, kind: "pine" },
] as const;

const posterMilestones = [
  { x: 145, y: 622 },
  { x: 430, y: 505 },
  { x: 390, y: 286 },
  { x: 730, y: 315 },
  { x: 1000, y: 175 },
];

const mobilePosterTrees = [
  { x: 140, y: 150, scale: 0.5, kind: "pine" },
  { x: 460, y: 210, scale: 0.48, kind: "round" },
  { x: 140, y: 345, scale: 0.55, kind: "round" },
  { x: 460, y: 480, scale: 0.5, kind: "pine" },
  { x: 140, y: 620, scale: 0.48, kind: "pine" },
  { x: 460, y: 700, scale: 0.45, kind: "round" },
] as const;

const mobilePosterMilestones = [
  { x: 300, y: 620 },
  { x: 300, y: 486 },
  { x: 300, y: 352 },
  { x: 300, y: 218 },
];

function PosterPine() {
  return (
    <>
      <rect x="-3" y="3" width="6" height="16" rx="3" fill="#a9855f" />
      <path d="M0 -38 L14 -14 H6 L18 5 H-18 L-6 -14 H-14 Z" fill="#329e6d" />
      <path d="M0 -38 L8 -24 H-8 Z" fill="#52b483" opacity="0.85" />
    </>
  );
}

function PosterRound() {
  return (
    <>
      <rect x="-3" y="2" width="6" height="17" rx="3" fill="#a9855f" />
      <circle cx="-8" cy="-5" r="13" fill="#83c29e" />
      <circle cx="8" cy="-9" r="15" fill="#5bab7f" />
      <circle cx="0" cy="-21" r="12" fill="#419a6b" />
    </>
  );
}

function PosterCloud({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity="0.7">
      <ellipse cx="0" cy="0" rx="52" ry="15" fill="#ffffff" />
      <ellipse cx="-26" cy="-6" rx="23" ry="14" fill="#ffffff" />
      <ellipse cx="12" cy="-12" rx="27" ry="17" fill="#ffffff" />
      <ellipse cx="38" cy="-5" rx="19" ry="12" fill="#ffffff" />
    </g>
  );
}

function MobileJourneyPoster() {
  const roadPath =
    "M300 756 C420 718 420 657 300 620 C180 583 180 523 300 486 C420 449 420 389 300 352 C180 315 180 255 300 218 C420 181 440 121 440 84";

  return (
    <svg
      viewBox="100 0 400 760"
      preserveAspectRatio="xMidYMid meet"
      className="journey-poster-mobile h-full w-full sm:hidden"
    >
      <defs>
        <linearGradient id="poster-mobile-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#edf8f2" />
          <stop offset="0.55" stopColor="#f7fcf9" />
          <stop offset="1" stopColor="#dcefe3" />
        </linearGradient>
        <filter
          id="poster-mobile-road-shadow"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="12"
            floodColor="#0a5f3b"
            floodOpacity="0.16"
          />
        </filter>
        <radialGradient id="poster-mobile-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#7bd6a7" stopOpacity="0.5" />
          <stop offset="1" stopColor="#7bd6a7" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="100" width="400" height="760" fill="url(#poster-mobile-sky)" />
      <path
        d="M100 570 C190 604 242 590 300 618 C370 652 431 612 500 606 V760 H100 Z"
        fill="#d9ece1"
        opacity="0.75"
      />
      <path
        d="M100 682 C190 645 244 696 300 674 C375 645 432 648 500 664 V760 H100 Z"
        fill="#cfe6d9"
        opacity="0.65"
      />

      <g opacity="0.6">
        <PosterCloud x={185} y={132} scale={0.62} />
        <PosterCloud x={425} y={265} scale={0.48} />
      </g>

      {mobilePosterTrees.map((tree, index) => (
        <g
          key={`${tree.x}-${index}`}
          transform={`translate(${tree.x} ${tree.y}) scale(${tree.scale})`}
        >
          <ellipse cx="0" cy="23" rx="16" ry="5" fill="#b9d8c7" opacity="0.55" />
          {tree.kind === "pine" ? <PosterPine /> : <PosterRound />}
        </g>
      ))}

      <path
        d={roadPath}
        fill="none"
        stroke="#c9e1d3"
        strokeWidth="106"
        strokeLinecap="round"
        opacity="0.75"
        filter="url(#poster-mobile-road-shadow)"
      />
      <path
        d={roadPath}
        fill="none"
        stroke="#fffefa"
        strokeWidth="82"
        strokeLinecap="round"
      />

      {mobilePosterMilestones.map((milestone) => (
        <g key={`${milestone.x}-${milestone.y}`}>
          <ellipse
            cx={milestone.x}
            cy={milestone.y}
            rx="26"
            ry="11"
            fill="#ffffff"
            opacity="0.9"
          />
          <ellipse
            cx={milestone.x}
            cy={milestone.y - 2}
            rx="16"
            ry="7"
            fill="none"
            stroke="#0c7a4b"
            strokeWidth="3"
            opacity="0.8"
          />
        </g>
      ))}

      <circle cx="440" cy="88" r="60" fill="url(#poster-mobile-glow)" />
      <g transform="translate(440 88)">
        <ellipse cx="0" cy="25" rx="30" ry="11" fill="#ffffff" />
        <ellipse
          cx="0"
          cy="22"
          rx="19"
          ry="7"
          fill="none"
          stroke="#0c7a4b"
          strokeWidth="3"
        />
        <path d="M0 -38 L15 -16 L0 18 L-15 -16 Z" fill="#0c7a4b" />
        <path d="M0 -38 L7 -20 L0 18 L-7 -20 Z" fill="#54bc87" opacity="0.7" />
      </g>
    </svg>
  );
}

export function JourneyPoster() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#e9f5ee] via-[#f6fbf8] to-[#dcefe3]" />
      <div className="absolute inset-0 bg-grid-soft opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

      <div
        aria-hidden="true"
        className="absolute inset-0"
      >
        <MobileJourneyPoster />
        <svg
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid meet"
          className="journey-poster-landscape hidden h-full w-full sm:block"
        >
          <defs>
            <linearGradient id="poster-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#edf8f2" />
              <stop offset="0.55" stopColor="#f7fcf9" />
              <stop offset="1" stopColor="#dcefe3" />
            </linearGradient>
            <filter
              id="poster-road-shadow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="0"
                dy="18"
                stdDeviation="18"
                floodColor="#0a5f3b"
                floodOpacity="0.16"
              />
            </filter>
            <filter id="poster-cloud-blur" x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <radialGradient id="poster-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#7bd6a7" stopOpacity="0.5" />
              <stop offset="1" stopColor="#7bd6a7" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1200" height="760" fill="url(#poster-sky)" />

          <path
            d="M0 620 C 170 640 300 610 390 670 C 540 764 760 700 930 690 L1200 690 V760 H0 Z"
            fill="#d9ece1"
            opacity="0.75"
          />
          <path
            d="M0 700 C 230 650 420 720 610 682 C 810 642 1010 600 1200 640 V760 H0 Z"
            fill="#cfe6d9"
            opacity="0.65"
          />

          <g filter="url(#poster-cloud-blur)">
            <PosterCloud x={250} y={145} scale={1.1} />
            <PosterCloud x={790} y={100} scale={0.85} />
            <PosterCloud x={1070} y={310} scale={0.7} />
            <PosterCloud x={520} y={90} scale={0.6} />
          </g>

          {posterTrees.map((tree, index) => (
            <g
              key={`${tree.x}-${index}`}
              transform={`translate(${tree.x} ${tree.y}) scale(${tree.scale})`}
            >
              <ellipse cx="0" cy="23" rx="16" ry="5" fill="#b9d8c7" opacity="0.55" />
              {tree.kind === "pine" ? <PosterPine /> : <PosterRound />}
            </g>
          ))}

          <path
            d="M 80 650 C 260 700 370 618 430 520 C 486 430 350 366 398 284 C 444 204 612 226 710 292 C 808 358 868 250 950 188 C 1038 120 1108 146 1148 92"
            fill="none"
            stroke="#c9e1d3"
            strokeWidth="108"
            strokeLinecap="round"
            opacity="0.75"
            filter="url(#poster-road-shadow)"
          />
          <path
            d="M 80 650 C 260 700 370 618 430 520 C 486 430 350 366 398 284 C 444 204 612 226 710 292 C 808 358 868 250 950 188 C 1038 120 1108 146 1148 92"
            fill="none"
            stroke="#fffefa"
            strokeWidth="82"
            strokeLinecap="round"
          />

          {posterMilestones.map((milestone) => (
            <g key={`${milestone.x}-${milestone.y}`}>
              <ellipse
                cx={milestone.x}
                cy={milestone.y}
                rx="32"
                ry="13"
                fill="#ffffff"
                opacity="0.9"
              />
              <ellipse
                cx={milestone.x}
                cy={milestone.y - 2}
                rx="20"
                ry="8"
                fill="none"
                stroke="#0c7a4b"
                strokeWidth="3"
                opacity="0.8"
              />
            </g>
          ))}

          <circle cx="1120" cy="112" r="90" fill="url(#poster-glow)" />
          <g transform="translate(1120 112)">
            <ellipse cx="0" cy="28" rx="38" ry="13" fill="#ffffff" />
            <ellipse
              cx="0"
              cy="24"
              rx="24"
              ry="9"
              fill="none"
              stroke="#0c7a4b"
              strokeWidth="3"
            />
            <path d="M0 -46 L18 -20 L0 22 L-18 -20 Z" fill="#0c7a4b" />
            <path d="M0 -46 L8 -25 L0 22 L-8 -25 Z" fill="#54bc87" opacity="0.7" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function JourneyStatic() {
  return (
    <div
      data-journey-static
      className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center"
    >
      <div className="mx-auto w-full max-w-3xl lg:max-w-none">
        <JourneyStage />
      </div>

      <div>
        <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
          <span className="h-px w-6 bg-brand/40" aria-hidden="true" />
          Journey overview
        </p>
        <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
          Eight chapters,{" "}
          <span className="text-brand">one winding road.</span>
        </h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
          A winding road through the disciplines and systems that shape how I
          build.
        </p>

        <ol className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {journeyChapters.map((chapter, index) => {
            const Icon = chapter.icon;
            const isFinal = index === finalChapterIndex;

            return (
              <li
                key={chapter.id}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-3.5 py-3",
                  isFinal
                    ? "border-brand/20 bg-brand-soft/80"
                    : "border-line bg-white/80",
                )}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-soft">
                  <Icon className="size-4" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                    {isFinal ? "Today" : `Chapter ${chapter.index}`}
                  </p>
                  <p className="mt-0.5 text-xs font-bold leading-snug text-ink">
                    {isFinal ? finalMessage : chapter.title}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button href="#projects" icon={ArrowUpRight}>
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
    </div>
  );
}
