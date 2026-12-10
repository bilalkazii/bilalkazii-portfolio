"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

import { JourneyErrorBoundary } from "./journey-error-boundary";
import { JourneyOverlay } from "./journey-overlay";
import { JourneyPoster, JourneyStatic } from "./journey-fallback";
import {
  journeyChapterIndexAtProgress,
  type QualityTier,
} from "./journey-data";

const LazyJourneyCanvas = dynamic(
  () =>
    import("./journey-canvas").then((module) => module.JourneyCanvas),
  {
    ssr: false,
    loading: () => <JourneyPoster />,
  },
);

type ExperienceMode = "static" | "interactive";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") || canvas.getContext("webgl");

    if (!context) return false;

    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function getQualityTier(width: number): QualityTier {
  if (width < 640) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

export function JourneyExperience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<ExperienceMode>("static");
  const [tier, setTier] = useState<QualityTier>("desktop");
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMode = () => {
      if (motionQuery.matches || !supportsWebGL()) {
        setReady(false);
        setMode("static");
        return;
      }

      setTier(getQualityTier(window.innerWidth));
      setMode("interactive");
    };

    const frame = requestAnimationFrame(() => {
      updateMode();
    });
    motionQuery.addEventListener("change", updateMode);

    return () => {
      cancelAnimationFrame(frame);
      motionQuery.removeEventListener("change", updateMode);
    };
  }, []);

  useEffect(() => {
    if (mode !== "interactive") return;

    const updateTier = () => setTier(getQualityTier(window.innerWidth));
    window.addEventListener("resize", updateTier);

    return () => {
      window.removeEventListener("resize", updateTier);
    };
  }, [mode]);

  useEffect(() => {
    if (mode !== "interactive") return;

    const stage = stageRef.current;
    if (!stage) return;

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
        }
      },
      { rootMargin: "500px 0px", threshold: 0 },
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.05 },
    );

    nearObserver.observe(stage);
    viewObserver.observe(stage);

    return () => {
      nearObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [mode]);

  useEffect(() => {
    if (mode !== "interactive") return;

    const track = trackRef.current;
    if (!track) return;

    gsap.registerPlugin(ScrollTrigger);

    const updateProgress = (progress: number) => {
      progressRef.current = progress;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const next = journeyChapterIndexAtProgress(progress);

      setActiveIndex((current) => (current === next ? current : next));
    };

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top 84px",
      end: "bottom bottom",
      onUpdate: (self) => updateProgress(self.progress),
      onRefresh: (self) => updateProgress(self.progress),
    });

    const refreshFrame = requestAnimationFrame(() => {
      updateProgress(0);
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshFrame);
      trigger.kill();
    };
  }, [mode]);

  const handleReady = useCallback(() => setReady(true), []);
  const handleFallback = useCallback(() => setMode("static"), []);

  if (mode === "static") {
    return <JourneyStatic />;
  }

  const canMountCanvas = near;
  return (
    <div
      ref={trackRef}
      data-journey-track
      className="relative h-[235vh] sm:h-[275vh] lg:h-[320vh]"
    >
      <div className="sticky top-[84px]">
        <div
          ref={stageRef}
          data-journey-stage
          data-active-chapter-index={activeIndex}
          className="journey-stage relative isolate overflow-hidden rounded-[2rem] border border-line-strong/70 bg-gradient-to-br from-[#e8f5ee] via-[#f6fbf8] to-[#dcefe3] shadow-journey"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-grid-soft opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
          />

          <div aria-hidden="true" className="absolute inset-0">
            {canMountCanvas ? (
              <JourneyErrorBoundary
                fallback={<JourneyPoster />}
                onError={handleFallback}
              >
                <LazyJourneyCanvas
                  progressRef={progressRef}
                  tier={tier}
                  active={inView}
                  onReady={handleReady}
                  onFallback={handleFallback}
                />
              </JourneyErrorBoundary>
            ) : (
              <JourneyPoster />
            )}
            {canMountCanvas && !ready ? <JourneyPoster /> : null}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(9,60,38,0.07)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-white/40 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#dcefe3]/60 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
          >
            <div className="absolute -left-20 top-9 h-28 w-80 animate-cloud-drift rounded-full bg-white/50 blur-3xl" />
            <div className="absolute -right-16 top-20 h-24 w-72 animate-cloud-drift rounded-full bg-white/40 blur-3xl [animation-delay:-8s]" />
            <div className="absolute left-1/3 top-2 h-20 w-64 animate-cloud-drift rounded-full bg-white/30 blur-2xl [animation-delay:-15s]" />
          </div>

          <JourneyOverlay
            activeIndex={activeIndex}
            progressBarRef={progressBarRef}
          />

          {near && !ready ? (
            <div className="journey-loading-status absolute inset-x-0 top-16 z-30 flex justify-center sm:top-5">
              <div
                role="status"
                className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold text-ink-soft shadow-soft backdrop-blur sm:px-4 sm:py-2 sm:text-[11px]"
              >
                <span className="size-1.5 animate-pulse rounded-full bg-brand" />
                Preparing the 3D journey
              </div>
            </div>
          ) : null}

        </div>
      </div>
    </div>
  );
}
