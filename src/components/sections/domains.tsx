import { ArrowRight, ChevronDown } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { domains, type Domain } from "@/data/domains";

import { cn } from "@/lib/cn";

const illustrationBackgrounds: Record<Domain["illustration"], string> = {
  software: "from-white via-mint to-brand-soft",
  ai: "from-brand-soft via-white to-mint",
  cloud: "from-mint via-white to-sage-soft",
  motorsport: "from-white via-sage-soft to-brand-soft",
  security: "from-brand-soft via-mint to-white",
};

function DomainIllustration({ domain }: { domain: Domain }) {
  const Icon = domain.icon;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate h-32 overflow-hidden rounded-2xl bg-gradient-to-br",
        illustrationBackgrounds[domain.illustration],
      )}
    >
      <div className="absolute inset-0 bg-dot-soft opacity-35" />
      <svg
        viewBox="0 0 300 128"
        className="absolute inset-0 h-full w-full text-brand"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      >
        {domain.illustration === "software" ? (
          <>
            <rect x="34" y="23" width="124" height="78" rx="12" fill="white" fillOpacity="0.82" />
            <path d="M34 42h124M48 33h.5M57 33h.5M66 33h.5" opacity="0.45" />
            <path d="m63 59-12 9 12 9M91 59l12 9-12 9M81 55l-8 26" />
            <rect x="142" y="41" width="112" height="66" rx="12" fill="white" fillOpacity="0.9" />
            <path d="M158 60h47M158 72h72M158 84h52" opacity="0.55" />
          </>
        ) : null}
        {domain.illustration === "ai" ? (
          <>
            <path d="m62 78 47-36 48 43 50-37 34 31M109 42l13 51m35-8 14-50m36 13-7 54" opacity="0.5" />
            <circle cx="62" cy="78" r="8" fill="white" />
            <circle cx="109" cy="42" r="10" fill="white" />
            <circle cx="122" cy="93" r="7" fill="white" />
            <circle cx="157" cy="85" r="11" fill="white" />
            <circle cx="171" cy="35" r="7" fill="white" />
            <circle cx="207" cy="48" r="10" fill="white" />
            <circle cx="241" cy="79" r="8" fill="white" />
          </>
        ) : null}
        {domain.illustration === "cloud" ? (
          <>
            <path d="M62 76c-12 0-20-8-20-18 0-10 8-18 18-18 4-16 17-26 33-26 17 0 30 11 33 27 13 0 23 9 23 21 0 8-4 14-11 18" fill="white" fillOpacity="0.78" />
            <rect x="155" y="37" width="86" height="17" rx="6" fill="white" fillOpacity="0.85" />
            <rect x="155" y="61" width="86" height="17" rx="6" fill="white" fillOpacity="0.7" />
            <rect x="155" y="85" width="86" height="17" rx="6" fill="white" fillOpacity="0.55" />
            <path d="M168 45h34M168 69h48M168 93h27" opacity="0.55" />
          </>
        ) : null}
        {domain.illustration === "motorsport" ? (
          <>
            <path d="M32 89c34 0 34-48 69-48 33 0 28 45 63 45 28 0 39-40 68-40 13 0 22 7 31 16" strokeWidth="5" opacity="0.32" />
            <path d="M32 89c34 0 34-48 69-48 33 0 28 45 63 45 28 0 39-40 68-40 13 0 22 7 31 16" strokeDasharray="3 9" />
            <path d="M55 103V86M79 103V71M103 103V81M127 103V59M151 103V77" opacity="0.55" />
            <circle cx="164" cy="86" r="7" fill="white" />
          </>
        ) : null}
        {domain.illustration === "security" ? (
          <>
            <path d="M144 18 204 40v31c0 25-18 40-60 55-42-15-60-30-60-55V40l60-22Z" fill="white" fillOpacity="0.8" />
            <rect x="126" y="55" width="36" height="28" rx="7" fill="#e5f3eb" />
            <path d="M134 55v-7a10 10 0 0 1 20 0v7m-10 12v7" />
            <path d="M144 31v-4M98 46l-7-7M190 46l7-7" opacity="0.4" />
          </>
        ) : null}
      </svg>
      <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-xl border border-white/80 bg-white/90 text-brand shadow-soft transition duration-300 group-hover:scale-105">
        <Icon className="size-5" strokeWidth={1.8} />
      </span>
    </div>
  );
}

export function Domains() {
  return (
    <section
      id="domains"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="What I work on"
            title={
              <>
                Five domains.{" "}
                <span className="block text-brand">One systems mindset.</span>
              </>
            }
            description="Cross-disciplinary work spanning software and product engineering, AI, cloud infrastructure, motorsport technology and cybersecurity."
            action={
              <Button
                href="#projects"
                variant="secondary"
                icon={ArrowRight}
                className="w-full sm:w-auto"
              >
                Explore projects
              </Button>
            }
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {domains.map((domain) => {
              const Icon = domain.icon;

              return (
                <Card
                  key={domain.title}
                  interactive
                  className="group flex h-full flex-col p-4 sm:p-5"
                >
                  <DomainIllustration domain={domain} />
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <Badge tone="neutral">Domain {domain.index}</Badge>
                    <Icon
                      className="size-4 shrink-0 text-brand"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 text-[15px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {domain.description}
                  </p>
                  <ul
                    aria-label={`Hands-on technologies in ${domain.title}`}
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {domain.technologies.slice(0, 4).map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-line bg-mint px-2.5 py-1 text-[10px] font-semibold text-ink-soft"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                  <details className="mt-4 border-t border-line pt-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg py-1 text-xs font-bold text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                      Explore {domain.shortTitle}
                      <ChevronDown
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="mt-3">
                      <p className="text-xs leading-relaxed text-muted">
                        {domain.details}
                      </p>
                      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                        Hands-on technologies
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {domain.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-full border border-line bg-white px-2.5 py-1 text-[10px] font-semibold text-ink-soft"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
