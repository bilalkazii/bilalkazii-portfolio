import { ArrowUpRight } from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { LinkedinIcon as Linkedin } from "@/components/icons/linkedin";
import { Logo } from "@/components/layout/logo";
import { footerLinks, siteConfig, socialLinks } from "@/data/site";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
} as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white/70">
      <div className="container-page py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_auto] md:gap-12">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
              {siteConfig.tagline} Engineer, technology builder and problem
              solver working across software, AI, cloud, motorsport and
              cybersecurity.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-ink-soft transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:min-w-52">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
              Connect
            </p>
            <ul className="mt-4 space-y-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.label];

                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                    >
                      <Icon
                        className={
                          social.label === "LinkedIn"
                            ? "size-4 text-[#0a66c2]"
                            : "size-4"
                        }
                        aria-hidden="true"
                      />
                      {social.label}
                      <span className="text-xs font-medium text-muted">
                        {social.handle}
                      </span>
                      <ArrowUpRight
                        className="size-3.5 text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-xs leading-5 text-muted">
              Engineer · Technology Builder · Problem Solver
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© Bilal Kazi. All rights reserved.</p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
