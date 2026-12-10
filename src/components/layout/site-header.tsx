"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { GithubIcon as Github } from "@/components/icons/github";
import { LinkedinIcon as Linkedin } from "@/components/icons/linkedin";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { navLinks, siteConfig, socialLinks } from "@/data/site";
import { cn } from "@/lib/cn";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
} as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const menu = mobileNavRef.current;
    const toggle = menuButtonRef.current;
    if (!menu || !toggle) return;

    const getMenuFocusables = () =>
      Array.from(
        menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.offsetParent !== null);

    const focusFrame = requestAnimationFrame(() => {
      getMenuFocusables()[0]?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggle.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = getMenuFocusables();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === toggle || document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        toggle.focus();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "glass-surface sticky top-0 z-50 border-b transition-[border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-line/80 shadow-[0_18px_40px_-34px_rgba(9,60,38,0.45)]"
          : "border-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo onClick={closeMenu} />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-full px-3 py-2 text-[13.5px] font-semibold text-ink-soft transition-colors duration-200 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 hover:text-brand-strong hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-0.5 sm:flex">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.label];

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile (opens in a new tab)`}
                  title={social.label}
                  className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-brand-soft hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <div className="hidden sm:block">
            <Button href="#contact" onClick={closeMenu}>
              Let&apos;s Talk
            </Button>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid size-10 place-items-center rounded-full border border-line bg-white/80 text-ink shadow-soft transition hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 lg:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={mobileNavRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-canvas lg:hidden"
        >
          <div className="pointer-events-none absolute inset-0 bg-dot-soft opacity-40" />
          <nav
            aria-label="Mobile navigation"
            className="container-page relative flex min-h-full flex-col pb-10 pt-6"
          >
            <ul className="divide-y divide-line/80 border-y border-line/80">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between py-4 text-lg font-bold tracking-[-0.02em] text-ink transition-colors hover:text-brand"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-sage">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-sage transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                Start a conversation
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <Button href="#contact" size="lg" onClick={closeMenu}>
                  Let&apos;s Talk
                </Button>
                <Button
                  href={siteConfig.github}
                  external
                  variant="secondary"
                  size="lg"
                  icon={Github}
                  onClick={closeMenu}
                >
                  GitHub
                </Button>
                <Button
                  href={siteConfig.linkedin}
                  external
                  variant="secondary"
                  size="lg"
                  icon={Linkedin}
                  onClick={closeMenu}
                >
                  LinkedIn
                </Button>
              </div>
              <p className="mt-8 text-sm leading-6 text-muted">
                {siteConfig.tagline}
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
