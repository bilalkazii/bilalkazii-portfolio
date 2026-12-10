import type { Metadata } from "next";

import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { CareerDirection } from "@/components/sections/career-direction";
import { Contact } from "@/components/sections/contact";
import { Domains } from "@/components/sections/domains";
import { EngineeringPhilosophy } from "@/components/sections/engineering-philosophy";
import { FeaturedWork } from "@/components/sections/featured-work";
import { GitHubProfile } from "@/components/sections/github-profile";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { LinkedInPresence } from "@/components/sections/linkedin-presence";
import { OpenSource } from "@/components/sections/open-source";
import { TechnologyStack } from "@/components/sections/technology-stack";

import { canonicalUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: {
    canonical: canonicalUrl("/"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: canonicalUrl("/"),
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Journey />
      <Domains />
      <FeaturedWork />
      <About />
      <TechnologyStack />
      <EngineeringPhilosophy />
      <Capabilities />
      <CareerDirection />
      <GitHubProfile />
      <OpenSource />
      <LinkedInPresence />
      <Contact />
    </>
  );
}
