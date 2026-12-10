import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { domains } from "@/data/domains";

export function TechnologyStack() {
  const groups = [...domains].sort((a, b) => a.stackOrder - b.stackOrder);

  return (
    <section
      id="technology-stack"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Technology stack"
            title={
              <>
                Tools for work across{" "}
                <span className="text-brand">disciplines.</span>
              </>
            }
            description="A hands-on toolkit organized by engineering domain, without proficiency scores."
            action={
              <Badge tone="brand" dot>
                Hands-on
              </Badge>
            }
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {groups.map((group) => {
              const Icon = group.icon;

              return (
                <Card
                  key={group.stackTitle}
                  interactive
                  className="group flex h-full flex-col p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon
                        className="size-5"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </span>
                    <Badge tone="neutral">Hands-on</Badge>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold tracking-[-0.025em] text-ink">
                    {group.stackTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {group.description}
                  </p>
                  <ul
                    aria-label={`Hands-on technologies for ${group.stackTitle}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {group.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-line bg-mint px-3 py-1.5 text-[11px] font-semibold text-ink-soft"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-5 text-muted">
            All technologies listed here are identified as hands-on; no
            learning-only items are included in this stack.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
