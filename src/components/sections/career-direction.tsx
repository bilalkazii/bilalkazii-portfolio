import { ArrowUpRight, Compass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { careerDirections } from "@/data/professional-profile";

export function CareerDirection() {
  return (
    <section
      id="career-direction"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.25rem] border border-line bg-white p-6 shadow-soft sm:p-9 lg:p-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-brand-soft/80 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-1/3 size-64 rounded-full bg-mint blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                  <span className="h-px w-6 bg-brand/40" aria-hidden="true" />
                  Career direction
                </p>
                <h2 className="mt-4 max-w-3xl text-[clamp(1.8rem,4vw,2.7rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink">
                  Open to opportunities across{" "}
                  <span className="text-brand">engineering disciplines.</span>
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
                  I am open to opportunities in software engineering, AI,
                  cloud, cybersecurity, platform engineering and motorsport
                  technology.
                </p>
                <ul
                  aria-label="Career interests"
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {careerDirections.map((direction) => (
                    <li
                      key={direction}
                      className="rounded-full border border-line bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink-soft"
                    >
                      {direction}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Button href="#contact" icon={ArrowUpRight}>
                    Start a conversation
                  </Button>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="hidden size-32 place-items-center rounded-[2rem] border border-brand/10 bg-gradient-to-br from-brand-soft to-white text-brand shadow-card lg:grid"
              >
                <Compass className="size-14" strokeWidth={1.3} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
