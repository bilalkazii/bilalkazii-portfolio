import { JourneyExperience } from "@/components/journey/journey-experience";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="The journey"
            title={
              <>
                From foundations.{" "}
                <span className="block text-brand">To real impact.</span>
              </>
            }
            description="Follow the winding road through the disciplines, systems and open-source work that shape how I build. Scroll to travel from one chapter to the next."
            action={
              <Badge tone="neutral" dot>
                08 chapters
              </Badge>
            }
          />
        </Reveal>

        <div className="mt-9">
          <JourneyExperience />
        </div>
      </div>
    </section>
  );
}
