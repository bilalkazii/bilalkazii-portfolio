import { ArrowUpRight, Sparkles } from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { domains } from "@/data/domains";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-white p-6 shadow-soft sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand-soft/80 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-mint blur-3xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
              <div>
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                  <span className="h-px w-6 bg-brand/40" aria-hidden="true" />
                  About me
                </p>
                <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.85rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-ink">
                  Building Technology That{" "}
                  <span className="text-brand">Creates Real Impact.</span>
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted">
                  {siteConfig.bio}
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">
                  My interests span software engineering, artificial
                  intelligence, cloud infrastructure, cybersecurity and
                  motorsport technology.
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">
                  I enjoy solving complex engineering problems, experimenting
                  with emerging technologies and building practical solutions.
                </p>

                <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
                  {siteConfig.role.split(" | ").map((role) => (
                    <li
                      key={role}
                      className="flex items-center gap-2 text-xs font-semibold text-ink-soft"
                    >
                      <span
                        className="size-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      {role}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="#contact" icon={ArrowUpRight}>
                    Let&apos;s Talk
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

              <div className="relative">
                <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-brand-soft via-mint to-white p-6 shadow-card sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-dot-soft opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <Badge tone="brand" dot>
                      Focus areas
                    </Badge>
                    <Sparkles
                      className="size-5 text-brand"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative mx-auto mt-9 grid w-fit place-items-center">
                    <div
                      className="absolute -inset-10 rounded-full border border-brand/10"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute -inset-5 rounded-full border border-dashed border-brand/20"
                      aria-hidden="true"
                    />
                    <div className="relative grid size-24 place-items-center rounded-[1.75rem] bg-brand text-white shadow-float ring-4 ring-white/60">
                      <span className="text-2xl font-extrabold tracking-[-0.06em]">
                        BK
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-7 text-center">
                    <p className="text-sm font-extrabold text-ink">
                      {siteConfig.name}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-muted">
                      Engineer · Technology Builder · Problem Solver
                    </p>
                  </div>

                  <div className="relative mt-7 grid grid-cols-2 gap-2">
                    {domains.map((domain, index) => {
                      const Icon = domain.icon;

                      return (
                        <div
                          key={domain.title}
                          className={cn(
                            "flex items-center gap-2 rounded-xl border border-white/80 bg-white/80 px-3 py-2.5 text-[11px] font-semibold text-ink-soft backdrop-blur",
                            index === domains.length - 1 &&
                              "col-span-2 justify-center",
                          )}
                        >
                          <Icon
                            className="size-3.5 shrink-0 text-brand"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          {domain.shortTitle}
                        </div>
                      );
                    })}
                  </div>

                  <div className="relative mt-4 rounded-2xl border border-white/80 bg-white/85 p-4 backdrop-blur">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      Guiding principle
                    </p>
                    <p className="mt-1.5 text-sm font-bold leading-6 text-ink">
                      “{siteConfig.tagline}”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
