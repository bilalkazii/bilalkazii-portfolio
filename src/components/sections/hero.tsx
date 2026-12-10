import { ArrowRight, Mouse } from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { LinkedinIcon as Linkedin } from "@/components/icons/linkedin";
import { JourneyStage } from "@/components/journey/journey-stage";
import { Button } from "@/components/ui/button";
import { heroStats } from "@/data/domains";
import { siteConfig } from "@/data/site";

function HeroStats() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-line bg-line shadow-soft">
      <ul
        aria-label="Portfolio at a glance"
        className="grid grid-cols-2 gap-px lg:grid-cols-5"
      >
        {heroStats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <li
              key={stat.label}
              className={
                index === heroStats.length - 1
                  ? "col-span-2 bg-white p-4 lg:col-span-1 lg:p-5"
                  : "bg-white p-4 lg:p-5"
              }
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-lg font-extrabold leading-none tracking-[-0.03em] text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium leading-tight text-muted">
                    {stat.label}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-10 pt-8 sm:pt-12 lg:pb-14 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-x-0 top-0 h-[680px] bg-[radial-gradient(70%_65%_at_72%_8%,rgba(185,230,204,0.46),transparent_70%)]" />
        <div className="absolute -left-28 top-44 size-80 rounded-full bg-white/70 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-[560px] bg-grid-soft opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-14">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
              <span className="size-1.5 animate-soft-pulse rounded-full bg-brand" />
              Technology Builder
            </p>

            <h1 className="mt-5 max-w-xl text-[clamp(2.7rem,5.6vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-ink">
              <span className="block">Building</span>{" "}
              <span className="block">Technology</span>{" "}
              <span className="block">That Creates</span>{" "}
              <span className="block text-brand">Real Impact.</span>
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-7 text-muted sm:text-base">
              {siteConfig.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#projects" size="lg" icon={ArrowRight}>
                View Projects
              </Button>
              <Button
                href={siteConfig.github}
                external
                variant="secondary"
                size="lg"
                icon={Github}
              >
                GitHub
              </Button>
              <Button
                href={siteConfig.linkedin}
                external
                variant="secondary"
                size="lg"
                icon={Linkedin}
              >
                LinkedIn
              </Button>
            </div>

            <a
              href="#journey"
              className="group mt-9 inline-flex items-center gap-3 rounded-full text-xs font-semibold text-muted transition-colors hover:text-brand"
            >
              <span className="grid size-9 place-items-center rounded-full border border-line bg-white shadow-soft transition-colors group-hover:border-brand/30 group-hover:bg-mint">
                <Mouse
                  className="size-4 text-brand"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <span>Scroll to explore</span>
              <span
                className="h-px w-8 bg-line-strong transition-colors group-hover:bg-brand/40"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mx-auto w-full max-w-3xl min-w-0 animate-rise [animation-delay:140ms] lg:max-w-none">
            <JourneyStage />
          </div>
        </div>

        <div className="mt-10 animate-rise [animation-delay:220ms] lg:mt-14">
          <HeroStats />
        </div>
      </div>
    </section>
  );
}
