# Bilal Kazi — Portfolio

A premium personal portfolio for **Bilal Kazi** — Engineer, Technology Builder and Problem Solver.

The core message is: **“Building Technology That Creates Real Impact.”**

**Phases 1–5 are complete and production-build validated. All five featured projects are complete, with contracted scope delivered and handed over.** Phase 6 accessibility, metadata, security and route remediation is implemented and verified. The production artifact is configured for `https://bilalkazii.com` with absolute canonicals, a populated sitemap and a robots sitemap reference. Final live-domain sign-off remains blocked because public DNS currently returns NXDOMAIN and hosting/HTTPS access is unavailable. Public evidence availability varies and is labeled separately; VIBE and the Mizaan school ecosystem retain `noindex` while their public-facing evidence and content remain under review.

## Stack

- **Next.js 16.5** (App Router, Turbopack development, webpack production, Cache Components)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first theme tokens)
- **GSAP** (journey card float, section reveals)
- **Three.js and React Three Fiber** (lazy-loaded winding journey)
- **@react-three/drei** (billboards and adaptive performance monitoring)
- **Lucide icons** plus a custom GitHub mark
- **Manrope** via `next/font`

The R3F canvas is dynamically loaded when the journey stage approaches the viewport. A static SVG overview remains available for reduced-motion users and when WebGL is unavailable or fails.

## Getting started

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The source repository is [github.com/bilalkazii/bilalkazii-portfolio](https://github.com/bilalkazii/bilalkazii-portfolio).

## Environment

- `SITE_URL` — server-only production origin. The real value is `https://bilalkazii.com` and must be configured in both the production build and runtime environments. It is used for absolute canonical URLs, `metadataBase`, OG URLs, `robots.txt` and the sitemap. It is not exposed in client JavaScript.
- `GITHUB_TOKEN` — optional, server-only token used to raise the public GitHub API rate limit. It is never sent to the browser. No token is required.

Copy `.env.example` to a local environment file and replace its placeholders. `.env.production` and other real environment files are gitignored. Do not commit a `.env` file or secret values.

## Deployment on Hostinger

**Status: not deployed or verified.** The domain, DNS, TLS and Hostinger environment are not yet configured. The following is the deployment procedure, not a claim that deployment is complete.

This is a server-rendered Next.js application with middleware/proxy behavior; it must run as a Node.js application, not as a static `out/` export.

Hostinger’s managed build environment provides a glibc version below the GLIBC 2.29 required by the native Next.js 16 Turbopack SWC binary. The production build therefore uses `next build --webpack`, which can fall back to WebAssembly SWC on that host. Tailwind is compiled through PostCSS for the webpack build; Turbopack remains in use for local development.

1. Use a Hostinger plan or VPS that supports a persistent Node.js application (Node.js 20.9 or newer).
2. Connect the GitHub repository `bilalkazii/bilalkazii-portfolio` to the Hostinger Node.js application.
3. Add these server-only environment variables in Hostinger before building:
   - `SITE_URL=https://bilalkazii.com`
   - `GITHUB_TOKEN` only if a server-side token is desired for higher GitHub API limits
4. Install and build with the committed lockfile:
   ```bash
   npm ci
   npm run build
   ```
5. Start the production server with `npm run start`, using the port supplied by Hostinger, and route the domain through Hostinger's HTTPS configuration.
6. After deployment, verify the live domain, HTTPS, canonical URLs, `/robots.txt` and `/sitemap.xml` separately. No live deployment is claimed here.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build (webpack for Hostinger compatibility)
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript checks
```

## Structure

```text
src/
  app/
    globals.css          # design tokens, typography, global utilities
    layout.tsx           # metadata, font, header/footer shell
    page.tsx             # homepage composition
    icon.svg             # emerald brand favicon
    not-found.tsx        # branded 404 page
    robots.ts            # crawler policy
    sitemap.ts           # production sitemap route
    open-source/[slug]/  # statically generated contribution detail routes
    projects/[slug]/     # statically generated project case studies
  components/
    contributions/       # contribution status and detail components
    icons/               # custom GitHub and LinkedIn marks
    journey/             # 3D scene, scroll choreography and fallbacks
    layout/              # header, footer, logo
    sections/            # hero, domains, work, GitHub, open source, LinkedIn and supporting sections
    projects/            # case-study page template, architecture and evidence components
    ui/                  # button, card, badge, heading, reveal
  data/
    site.ts              # identity, navigation, social links
    domains.ts           # domain cards, stack groups, journey milestones and site highlights
    case-studies.ts      # structured project evidence, screenshots and project links
    contributions.ts     # verified open-source records and ecosystem status
    github.ts            # GitHub data types and last-verified public fallback
    professional-profile.ts # philosophy, capabilities and career direction
    projects.ts          # featured project export
  lib/
    cn.ts                # small class-name helper
    github-api.ts        # cached public GitHub retrieval and fallback
    github-contributions.ts # public contribution graph parser
    site-url.ts          # production-origin configuration and validation
  types/
    icon.ts              # shared icon component type
  proxy.ts               # unknown dynamic-route 404 guard

```

## Design system

Tokens live in `src/app/globals.css` under `@theme`.

| Token | Value | Use |
| --- | --- | --- |
| `--color-canvas` | `#f4faf6` | page background |
| `--color-surface` | `#ffffff` | cards |
| `--color-brand` | `#0c7a4b` | emerald accent |
| `--color-brand-strong` | `#075f3a` | accent hover / emphasis |
| `--color-brand-soft` | `#e5f3eb` | icon tiles, soft fills |
| `--color-mint` | `#eef7f1` | secondary surfaces |
| `--color-ink` | `#112019` | primary text |
| `--color-muted` | `#5d7167` | body text |
| `--color-line` | `#dbe8e0` | borders / dividers |
| `--color-sage` | `#8fa99a` | secondary labels |

Typography: Manrope variable font, tight display tracking, balanced headings and pretty body wrapping. Layout targets mobile-first, then tablet and desktop. Motion respects `prefers-reduced-motion`.

## Content integrity

- Project delivery status is client-confirmed; public evidence availability is labeled separately and is not used to downgrade delivery status.
- No project counts, contribution counts, merged PRs or achievements are fabricated.
- GitHub profile totals and recent activity are rendered from public GitHub data or the last verified public snapshot, with the source and retrieval date visible.
- Open-source records distinguish merged, open, closed-unmerged and issue states. Repositories explored without a verified contribution are listed separately.
- The GitHub link points to the verified profile: [github.com/bilalkazii](https://github.com/bilalkazii).
- The LinkedIn link points to the verified profile: [linkedin.com/in/bilalkazii](https://www.linkedin.com/in/bilalkazii/). No follower, connection, endorsement or recommendation counts are shown.
- No career timeline or employment history is shown because verified details were not supplied.
- No CV download is offered until a real CV asset is provided.
- No email address, location or unverified social profiles are invented. Contact currently routes to GitHub and LinkedIn.
- Project descriptions use only the names and descriptions supplied in the brief or reference.

## Phase 1 — Foundation

Implemented:

- Next.js 16 project setup with TypeScript and Tailwind v4
- Global design tokens, typography, base styles and reduced-motion support
- Responsive header with accessible mobile menu
- Hero layout with copy, CTAs and a reserved winding-journey stage
- Static SVG journey preview with GSAP card float (reduced-motion safe)
- Stats strip with only defensible values (domains, selected builds, roles, GitHub, curiosity)
- Domains section using the reusable card system
- Featured project cards with abstract, brand-aligned visuals
- About section with a non-photographic identity composition
- Open Source foundation with a verified GitHub profile link
- Contact CTA and footer
- Metadata, favicon, skip link and baseline SEO

## Phase 2 — 3D journey and motion system

Implemented:

- Scroll-driven winding road, elevated terrain, instanced trees and ground details, soft cloud billboards, milestone rings and final beacon
- Shared progress-to-milestone mapping for the active ring, chapter card, chapter rail, count and screen-reader current step
- Smoothed camera path and GSAP ScrollTrigger progress synchronization
- Responsive quality tiers, adaptive DPR limits and off-screen render pausing
- Dynamic reduced-motion preference handling, WebGL/context-loss/error fallbacks and static eight-chapter overview
- Portrait loading poster, short-viewport stage sizing and compact final card behavior

## Phase 3 — Professional Identity and Technology Stack

Implemented:

- About narrative using the supplied multidisciplinary positioning and exact core message
- Five distinct domain cards with illustrations, descriptions, technology samples, hover treatment and native expandable details
- Data-driven technology groups labeled hands-on as confirmed; no proficiency ratings or invented learning statuses
- Four engineering philosophy cards, seven professional capabilities and a cross-domain career direction section
- Reusable existing `Card`, `Badge`, `SectionHeading` and `Reveal` patterns throughout

## Phase 4 — Featured Projects and Engineering Case Studies

**Status: complete — all contracted project scope delivered and handed over**

Implemented:

- Five static case-study routes using a reusable `src/app/projects/[slug]/page.tsx` template and per-page metadata
- A separate client-confirmed completion state and evidence state for every project, so unavailable public evidence does not downgrade delivery status
- Evidence-labeled case studies with architecture diagrams, decisions, implementation status, challenges, outcomes/limitations and verified links
- Optimized StyleHub POS owner-portal QA screenshots served from a pinned repository commit
- Open-source status records with direct PR links, including merged, open, closed-unmerged and no-match states
- VIBE and Mizaan school ecosystem pages marked complete and handed over, while unsupported technical details remain explicitly “not publicly available” rather than inferred

Public evidence availability:

- No public VIBE implementation repository was found in the reviewed `bilalkazii` repositories.
- The public MizaanTech repository is a corporate website, not the school ecosystem implementation.
- StyleHub POS camera/printer hardware and live deployment are not independently verifiable; Karting deployment is not independently verifiable.
- Open-source contribution status remains a dated public-record verification. Phase 5 adds live GitHub profile and calendar data, while the verified contribution cards remain a checked snapshot.
- VIBE and Mizaan retain `noindex` while public-facing content and evidence require review.

Documentation and evidence improvements are optional future portfolio enhancements, not outstanding development deliverables.

## Phase 5 — GitHub, Open Source and Professional Presence

**Status: complete and production-build validated**

Implemented:

- Dedicated GitHub profile section with public profile totals, newest repositories, recently updated repositories, recent public events and a contribution calendar
- Public GitHub REST API data for the profile and repositories; public GitHub events for recent activity
- GitHub public contribution graph parser with exact per-day counts, month/weekday labels, focusable non-zero days and native date/count tooltips
- Graceful last-verified snapshot fallback when the GitHub API is unavailable, plus an explicit unavailable state when the contribution graph cannot be retrieved
- "Building Beyond My Own Projects" open-source section with exact supporting copy
- Verified contribution cards and a chronological timeline with working All / Merged / Open / Closed / Issues filters
- Dedicated verified contribution detail routes for the five substantial PR records, with repository overview, problem, contribution, technical approach, implementation, review, outcome and original links. The documentation-only RedTeam-Tools PR links directly to GitHub instead of receiving a case study.
- Separate ecosystem investigation listing for OpenBB, PyRIT, OpenHands, Zeek, FeatureGraph and FastF1; exploration is not presented as contribution
- "Let's Connect Beyond Code" LinkedIn section with the verified profile URL and professional headline
- GitHub and LinkedIn links in the header, hero, contact, footer and professional presence section, centralised in `src/data/site.ts`

Data sources and limitations:

- Profile totals, repositories and public events come from `api.github.com`.
- GitHub does not expose the contribution calendar through the unauthenticated REST API. The calendar is parsed from GitHub's public contribution fragment and may require the fallback if the markup changes or the request fails.
- GitHub's unauthenticated REST limit is 60 requests per hour. An optional server-only `GITHUB_TOKEN` increases that limit; it is never sent to the browser. No token is required for the default experience.
- Data is fetched at build time and cached with `use cache` + `cacheLife("hours")`; underlying fetches request a one-hour revalidation. The rendered source and retrieval date are visible in the UI.
- Recent public activity reflects GitHub public events only, not private activity or a complete contribution history.
- Verified contributions were checked against public GitHub PR and issue records on December 9, 2026. The current data set contains four merged PRs, one open PR, one closed-unmerged PR and one opened issue. OpenBB, OpenHands, Zeek and FastF1 have no verified matching PR and remain exploration-only.
- LinkedIn integration uses only the verified public profile URL. No LinkedIn follower, connection, endorsement, post or employment data is scraped or displayed.

## Phase 6 — Accessibility, SEO, Performance and Production Readiness

**Status: implementation and production-artifact SEO complete; live-domain sign-off blocked on DNS/HTTPS/hosting access and external performance/device testing**

Implemented:

- Fixed footer label contrast without changing the palette.
- Fixed the logo accessible name while preserving the visible “Bilal Kazi” text and home-link purpose.
- Fixed the contribution-timeline link-name mismatch.
- Added mobile-menu focus entry, focus trapping, Escape return, `role="dialog"`, `aria-modal` and the existing `aria-expanded` / `aria-controls` relationship.
- Added a branded 404 page with automatic `noindex` and a proxy route guard. Unknown project, contribution and top-level paths now return HTTP 404.
- Configured the server-only production origin `https://bilalkazii.com` and added absolute per-route canonical/Open Graph URLs, `metadataBase`, a populated 9-URL sitemap, a `robots.txt` sitemap reference, and safe Person JSON-LD `knowsAbout` fields using the approved domains.
- Preserved VIBE and Mizaan `noindex, follow`; retained normal indexing for other documented routes.
- Added conservative security headers and disabled the `X-Powered-By` header. No CSP was added because the site relies on inline framework scripts, styles and the R3F bundle; an over-restrictive policy would break completed functionality.
- Left the 3D journey, visual identity, approved project delivery statuses, contribution statuses and verified LinkedIn URL unchanged.

Verification:

- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- axe WCAG 2.2 A/AA scans found **no violations** on the homepage, all five project routes, all five contribution routes and the branded 404.
- Mobile navigation focus entry, focus trap and Escape return were verified.
- Responsive checks at 320, 375, 390, 768, 1024 and 1440px found no page-level horizontal overflow; the contribution calendar retains internal horizontal scrolling.
- All public routes return HTTP 200; unknown routes return HTTP 404 with automatic `noindex`.
- No broken images or unsafe external links were found.
- `npm audit --omit=dev` reports 0 production vulnerabilities.
- No production source maps were emitted; server-only environment references are limited to `GITHUB_TOKEN` and `SITE_URL`.

Performance observations (not Lighthouse):

- Local production build in headless Chromium using SwiftShader, not a real-device run.
- Initial page JavaScript was 8 requests / approximately 206 KB transfer before the journey approached the viewport. Near the journey, the lazy 3D path adds two requests and approximately 251 KB transfer.
- CLS was 0 in all observed runs.
- Local TTFB ranged roughly 19–156 ms.
- FCP/LCP varied significantly between cold headless runs (roughly 0.43–3.07 s), so no reliable performance score is claimed.
- Lighthouse, INP, real mobile GPU behavior, cross-browser performance and production CDN behavior are **unmeasured** in this environment.
- Reduced-motion and WebGL-disabled runs both use the static eight-chapter journey with no canvas.

Known Phase 6 limitations:

- The production artifact targets `https://bilalkazii.com`, but public DNS returns NXDOMAIN for both the apex and `www`; HTTPS, the hosted canonical tags, `robots.txt` and `/sitemap.xml` cannot be verified until DNS, TLS and hosting are configured and this build is deployed. `SITE_URL` must also be set in the hosting environment.
- Root Open Graph images are absent on routes that do not define an explicit image; the POS route retains its verified repository QA image. No OG image assets were invented.
- CSP and HSTS are not configured. HSTS requires a confirmed HTTPS production domain; CSP requires a tested policy for Next.js inline scripts and R3F assets.
- The branded 404 intentionally logs the requested document/RSC 404 responses in the browser console; normal routes had no console errors or hydration warnings.
- The existing non-blocking `THREE.Clock` deprecation warning remains.
- Real-device frame rate, Lighthouse scores, INP, cross-browser checks and deployment/CDN verification remain external launch gates.

Still planned for later phases:

- Verified experience timeline and downloadable CV
- Contact form and additional verified social profiles
- Deployment configuration, DNS/TLS setup, hosting environment variables and analytics only if requested
- Final live-domain, real-device and Lighthouse launch verification after deployment

## Validation

The following checks passed for Phases 2–6:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Chromium production checks at 320, 375, 390, 768, 1024 and 1440px widths, plus 844×390, 667×375 and 320×320 viewports
- Forward/backward scroll checks across all eight milestone intervals, keyboard activation of the final CTA, reduced-motion changes, and WebGL-disabled fallback
- Phase 3 content, technology counts, expandable details keyboard operation, and responsive layouts
- All five case-study routes, project-card navigation, return navigation, metadata, screenshot loading, and external evidence links
- Separate completion and evidence states on cards and routes; VIBE and Mizaan retained `noindex` while evidence review continues
- Desktop, tablet and mobile route layouts with no horizontal overflow; axe checks found no case-study article violations
- Live GitHub profile and calendar rendering, exact calendar focus labels and internal horizontal scrolling at 320–768px
- Contribution filters with keyboard focus and Enter activation returned 4 merged, 1 open, 1 closed and 1 issue record
- All five substantial contribution detail routes returned HTTP 200 with distinct metadata and all eight sections; the minor documentation-only PR remains card/PR-link only
- GitHub/LinkedIn links present in the header, hero, contact, footer and professional presence section; LinkedIn opens in a new tab with `noopener noreferrer`
- Scoped axe checks found no violations in the GitHub, open-source or LinkedIn sections
- An isolated invalid-token build confirmed the GitHub API fallback warning and verified snapshot while the public calendar remained available; an invalid contribution fragment produced the explicit unavailable state
- The client static bundle contained neither the `GITHUB_TOKEN` identifier nor the test token value
- axe WCAG 2.2 A/AA scans found no violations on the homepage, all project routes, all contribution routes and the branded 404; mobile menu focus entry/trapping/return also passed
- Footer contrast, logo accessible-name and contribution-timeline link-name issues are fixed
- Unknown project, contribution and top-level paths return HTTP 404 with the branded page; VIBE and Mizaan retain `noindex, follow`
- All tested routes had distinct titles/descriptions, no broken images, no unsafe external targets and no unexpected console errors; expected 404 document/RSC requests log on the 404 route
- Security headers are present, `X-Powered-By` is absent, no production source maps were emitted, and `npm audit --omit=dev` reports zero vulnerabilities
- Responsive page-level overflow checks pass at 320, 375, 390, 768, 1024 and 1440px; the contribution calendar scrolls internally
- Production build with `SITE_URL=https://bilalkazii.com` emits absolute canonical and Open Graph URLs for all documented routes
- `/sitemap.xml` contains 9 absolute URLs: the homepage, three public project routes and five contribution routes; VIBE and Mizaan remain excluded because they are `noindex`
- `robots.txt` contains `Sitemap: https://bilalkazii.com/sitemap.xml`
- VIBE and Mizaan serve `noindex, follow`; other documented routes serve `index, follow`; the branded 404 serves `noindex`
- The client static JavaScript contains neither the `SITE_URL` identifier nor the production-domain string
- Public DNS returned NXDOMAIN for `bilalkazii.com` and `www.bilalkazii.com`, so live HTTPS and hosted SEO output remain unverified

The GitHub calendar may lag the live graph by the configured cache window. Production browser checks used headless Chromium with SwiftShader; Lighthouse, INP, real-device frame rate/cross-browser checks and hosted-domain canonical/sitemap/robots verification remain external launch gates. Three.js currently emits a non-blocking `THREE.Clock` deprecation warning.

See [IMPLEMENTATION_ROADMAP.md](./IMPLEMENTATION_ROADMAP.md) for the phased plan.
