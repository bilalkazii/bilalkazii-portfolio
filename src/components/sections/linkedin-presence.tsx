import { ArrowUpRight } from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { LinkedinIcon as Linkedin } from "@/components/icons/linkedin";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function LinkedInPresence() {
  return (
    <section id="connect" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-line bg-white shadow-soft">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-28 size-80 rounded-full bg-brand-soft/80 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-36 right-0 size-80 rounded-full bg-[#0a66c2]/5 blur-3xl"
            />

            <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10 lg:p-12">
              <div className="grid size-16 place-items-center rounded-[1.35rem] border border-[#0a66c2]/15 bg-[#0a66c2]/[0.06] text-[#0a66c2] shadow-soft sm:size-20">
                <Linkedin
                  className="size-8 sm:size-10"
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                  <span className="h-px w-6 bg-brand/40" aria-hidden="true" />
                  Professional presence
                </p>
                <h2 className="mt-4 text-[clamp(1.8rem,4vw,2.7rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-ink">
                  Let&apos;s Connect{" "}
                  <span className="text-brand">Beyond Code.</span>
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
                  I enjoy connecting with engineers, technology professionals,
                  founders and people building interesting things.
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
                  Whether it&apos;s discussing engineering, exploring
                  opportunities or collaborating on meaningful projects,
                  I&apos;m always open to a good conversation.
                </p>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {siteConfig.professionalHeadline}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 lg:w-56">
                <Button
                  href={siteConfig.linkedin}
                  external
                  icon={Linkedin}
                  className="w-full"
                >
                  Connect on LinkedIn
                </Button>
                <Button
                  href={siteConfig.github}
                  external
                  variant="secondary"
                  icon={Github}
                  className="w-full"
                >
                  GitHub
                </Button>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-muted transition-colors hover:text-[#0a66c2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a66c2]"
                >
                  Open LinkedIn profile
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
