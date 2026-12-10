import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { professionalCapabilities } from "@/data/professional-profile";

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Professional capabilities"
            title={
              <>
                Problems I can help{" "}
                <span className="text-brand">solve.</span>
              </>
            }
            description="Cross-disciplinary engineering work, from product applications to secure, data-driven systems."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {professionalCapabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <Card
                  key={capability.title}
                  interactive
                  className="group flex items-start gap-3.5 p-4 sm:p-5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon
                      className="size-4"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold leading-snug text-ink">
                      {capability.title}
                    </span>
                    <span className="mt-1.5 block text-xs leading-5 text-muted">
                      {capability.description}
                    </span>
                  </span>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
