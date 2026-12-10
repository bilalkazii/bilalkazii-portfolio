import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
});

const pageTitle =
  "Bilal Kazi — Engineer, Technology Builder & Problem Solver";
const pageDescription =
  "Bilal Kazi builds products, intelligent systems and scalable infrastructure across software, AI, cloud, motorsport and cybersecurity. Building technology that creates real impact.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: pageTitle,
    template: "%s | Bilal Kazi",
  },
  description: pageDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    "Bilal Kazi",
    "software engineer",
    "AI engineer",
    "cloud infrastructure",
    "motorsport technology",
    "cybersecurity",
    "product engineering",
    "open source",
    "GitHub",
    "LinkedIn",
  ],
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4faf6",
  colorScheme: "light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  description: pageDescription,
  ...(siteUrl ? { url: siteUrl.toString() } : {}),
  sameAs: [siteConfig.github, siteConfig.linkedin],
  knowsAbout: [
    "Software & Product Engineering",
    "AI & Intelligent Systems",
    "Cloud & Infrastructure",
    "Motorsport & Automotive Technology",
    "Cybersecurity",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="flex min-h-dvh flex-col bg-canvas text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
