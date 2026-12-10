import { ArrowRight, Send } from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { LinkedinIcon as Linkedin } from "@/components/icons/linkedin";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#0a6b43] via-brand to-[#064d31] p-7 shadow-journey sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_60%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full border border-white/10"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
                  <span
                    className="size-1.5 rounded-full bg-glow"
                    aria-hidden="true"
                  />
                  Let&apos;s talk
                </p>
                <h2 className="mt-4 max-w-xl text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white">
                  Let&apos;s build something{" "}
                  <span className="text-[#b9e6cc]">meaningful.</span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/85 sm:text-[15px]">
                  Have a project or an idea you would like to bring to life?
                  I&apos;m always interested in thoughtful conversations,
                  collaborations and ambitious problems worth solving.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    href={siteConfig.github}
                    external
                    variant="on-brand"
                    icon={Github}
                  >
                    Connect on GitHub
                  </Button>
                  <Button
                    href={siteConfig.linkedin}
                    external
                    variant="on-brand-outline"
                    icon={Linkedin}
                  >
                    LinkedIn
                  </Button>
                  <Button
                    href="#projects"
                    variant="on-brand-outline"
                    icon={ArrowRight}
                  >
                    View projects
                  </Button>
                </div>

                <p className="mt-6 text-xs font-medium text-white/75">
                  @{siteConfig.githubHandle} · LinkedIn · {siteConfig.tagline}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="relative hidden min-h-[280px] items-center justify-center lg:flex"
              >
                <div className="absolute size-72 rounded-full border border-white/10" />
                <div className="absolute size-56 rounded-full border border-dashed border-white/20" />
                <div className="absolute size-40 rounded-full bg-white/5" />
                <svg
                  viewBox="0 0 300 300"
                  className="absolute inset-0 h-full w-full opacity-40"
                >
                  <path
                    d="M36 250 C 90 278 222 252 252 156 C 272 96 230 46 168 38"
                    fill="none"
                    stroke="rgba(255,255,255,0.7)"
                    strokeWidth="1.5"
                    strokeDasharray="4 8"
                  />
                </svg>
                <div className="relative grid size-28 place-items-center rounded-[1.75rem] border border-white/20 bg-white/10 shadow-2xl backdrop-blur">
                  <Send
                    className="size-10 text-white"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div className="absolute bottom-0 right-0 max-w-[16rem] rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold leading-5 text-white/90 backdrop-blur">
                  Building technology that creates real impact.
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
