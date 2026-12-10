import type { Metadata } from "next";
import { ArrowRight, Compass } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or may have moved.",
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-soft opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="container-page">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] border border-line bg-white p-6 shadow-card sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand-soft/80 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 size-64 rounded-full bg-mint blur-3xl"
          />

          <div className="relative">
            <Badge tone="outline" dot>
              404 · Page not found
            </Badge>
            <div className="mt-6 grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Compass className="size-6" aria-hidden="true" />
            </div>
            <h1 className="mt-6 max-w-xl text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.055em] text-ink">
              This page took a{" "}
              <span className="text-brand">wrong turn.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              The page you are looking for does not exist or may have moved.
              Return to the portfolio or continue with the featured projects.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/" icon={ArrowRight}>
                Back home
              </Button>
              <Button href="/#projects" variant="secondary">
                View projects
              </Button>
            </div>

            <p className="mt-7 text-xs leading-5 text-muted">
              If a project or contribution link brought you here,{" "}
              <Link
                href="/#contact"
                className="font-bold text-brand underline-offset-4 hover:text-brand-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                get in touch
              </Link>{" "}
              and I&apos;ll point you to the right place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
