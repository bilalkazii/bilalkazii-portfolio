import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects, type ProjectAccent } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";


type AccentStyle = {
  shell: string;
  border: string;
  iconWrap: string;
  ghost: string;
  meta: string;
  pattern: string;
  badgeTone: "on-brand" | "outline";
  featuredTone: "on-brand" | "brand";
};

const accentStyles: Record<ProjectAccent, AccentStyle> = {
  emerald: {
    shell:
      "bg-gradient-to-br from-[#0a6b43] via-[#0e8a55] to-[#084f33]",
    border: "border-white/10",
    iconWrap: "border-white/20 bg-white/15 text-white",
    ghost: "text-white/20",
    meta: "text-white/60",
    pattern:
      "opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:18px_18px]",
    badgeTone: "on-brand",
    featuredTone: "on-brand",
  },
  mint: {
    shell:
      "bg-gradient-to-br from-[#dcf0e4] via-[#eef8f2] to-[#c9e6d8]",
    border: "border-white/60",
    iconWrap: "border-white/80 bg-white/70 text-brand",
    ghost: "text-brand/20",
    meta: "text-ink-soft/60",
    pattern:
      "opacity-30 [background-image:radial-gradient(rgba(12,122,75,0.4)_1px,transparent_1px)] [background-size:18px_18px]",
    badgeTone: "outline",
    featuredTone: "brand",
  },
  forest: {
    shell:
      "bg-gradient-to-br from-[#0c2a1f] via-[#0c4a34] to-[#0a6844]",
    border: "border-white/10",
    iconWrap: "border-white/20 bg-white/15 text-white",
    ghost: "text-white/20",
    meta: "text-white/60",
    pattern:
      "opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:18px_18px]",
    badgeTone: "on-brand",
    featuredTone: "on-brand",
  },
  sage: {
    shell:
      "bg-gradient-to-br from-[#d3e6db] via-[#eaf4ee] to-[#c1dbcd]",
    border: "border-white/60",
    iconWrap: "border-white/80 bg-white/70 text-brand",
    ghost: "text-brand/20",
    meta: "text-ink-soft/60",
    pattern:
      "opacity-30 [background-image:radial-gradient(rgba(12,122,75,0.4)_1px,transparent_1px)] [background-size:18px_18px]",
    badgeTone: "outline",
    featuredTone: "brand",
  },
};

export function FeaturedWork() {
  return (
    <section id="projects" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Featured projects"
            title={
              <>
                Selected work.{" "}
                <span className="block text-brand">Engineering with evidence.</span>
              </>
            }
            description="All five projects are complete and handed over. Evidence labels distinguish publicly verifiable implementation details from material that is not publicly available."
            action={
              <Button
                href={siteConfig.github}
                external
                variant="secondary"
                icon={ArrowUpRight}
                className="w-full sm:w-auto"
              >
                More on GitHub
              </Button>
            }
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
            {projects.map((project, index) => {
              const accent = accentStyles[project.accent];
              const Icon = project.icon;

              return (
                <Link
                  key={project.name}
                  href={`/projects/${project.slug}`}
                  className="group block rounded-[1.75rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <Card
                    interactive
                    className="group flex h-full flex-col overflow-hidden p-0"
                  >
                    <div
                    className={cn(
                      "relative h-40 overflow-hidden border-b sm:h-44",
                      accent.shell,
                      accent.border,
                    )}
                    >
                      <div
                        className={cn(
                          "pointer-events-none absolute inset-0",
                          accent.pattern,
                        )}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute -right-10 -top-12 size-40 rounded-full border border-white/20"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute -bottom-16 -left-10 size-44 rounded-full border border-white/15"
                        aria-hidden="true"
                      />

                      <div className="relative flex items-start justify-between gap-2 p-4">
                        <Badge tone={accent.badgeTone}>{project.category}</Badge>
                        {project.featured ? (
                          <Badge tone={accent.featuredTone}>Featured</Badge>
                        ) : (
                          <span
                            className={cn(
                              "text-[10px] font-bold uppercase tracking-[0.18em]",
                              accent.meta,
                            )}
                          >
                            0{index + 1}
                          </span>
                        )}
                      </div>

                      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                        <span
                          className={cn(
                            "grid size-11 place-items-center rounded-2xl border backdrop-blur",
                            accent.iconWrap,
                          )}
                        >
                          <Icon
                            className="size-5"
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                        </span>
                        <span
                          className={cn(
                            "text-4xl font-extrabold leading-none tracking-[-0.06em]",
                            accent.ghost,
                          )}
                          aria-hidden="true"
                        >
                          0{index + 1}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-[15px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {project.summary}
                      </p>
                      <p className="mt-2 text-[10px] font-bold text-brand-strong">
                        {project.deliveryLabel}
                      </p>
                      <p className="mt-1 text-[10px] font-semibold leading-4 text-ink-soft">
                        Evidence: {project.evidenceLabel}
                      </p>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[10px] font-semibold text-ink-soft"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand transition-colors group-hover:text-brand-strong">
                        Read case study
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-mint/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-ink-soft">
              Infrastructure, automation and open-source work continue in the
              open.
            </p>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-xs font-bold text-brand transition-colors hover:text-brand-strong"
            >
              Explore on GitHub
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
