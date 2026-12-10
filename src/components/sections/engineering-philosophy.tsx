import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { engineeringPrinciples } from "@/data/professional-profile";

export function EngineeringPhilosophy() {
  return (
    <section
      id="engineering-philosophy"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Engineering philosophy"
            title={
              <>
                Good engineering is{" "}
                <span className="text-brand">deliberate.</span>
              </>
            }
            description="A few principles guide how I approach products, systems and engineering trade-offs."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {engineeringPrinciples.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <Card
                  key={principle.title}
                  interactive
                  className="group p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon
                        className="size-5"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-xs font-bold tracking-[0.18em] text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold tracking-[-0.025em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                    {principle.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
