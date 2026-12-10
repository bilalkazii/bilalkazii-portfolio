# Implementation Roadmap

## Product intent

Build a premium, emerald-green personal portfolio for Bilal Kazi that feels engineered and personal — not a generic developer template. The visual direction follows the supplied reference: generous whitespace, confident display typography, rounded white cards, soft shadows, a winding journey motif and a restrained mint-and-emerald palette.

Core message: **“Building Technology That Creates Real Impact.”**

Personal brand: **Bilal Kazi — Engineer | Technology Builder | Problem Solver**

Professional domains:

1. Software & Product Engineering
2. AI & Intelligent Systems
3. Cloud & Infrastructure
4. Motorsport & Automotive Technology
5. Cybersecurity

## Delivery principles

- Mobile-first and fully responsive.
- Design quality and maintainability over speed.
- Never invent personal details, employment history, project metrics or GitHub activity.
- Prefer verified sources, especially for open-source data.
- Keep motion purposeful and respect `prefers-reduced-motion`.
- Add heavy dependencies only when the experience justifies them.
- Preserve the supplied layout language: light mint canvas, white rounded cards, emerald accents, soft depth.

## Phase 0 — Repository audit

**Status: complete**

Findings:

- The workspace contained no project files, no `package.json` and no Git repository.
- There was no existing implementation to preserve.
- The project was initialized with the current Next.js 16.5 canonical scaffold conventions (App Router, TypeScript, Tailwind v4 via Turbopack, ESLint flat config, Cache Components enabled).

## Phase 1 — Foundation

**Status: complete**

### Delivered

- Next.js 16.5 + React 19 + TypeScript + Tailwind CSS v4 setup.
- Global design tokens, Manrope typography, base styles and utility patterns.
- Responsive sticky header with a mobile menu, Escape handling and scroll lock.
- Hero composition:
  - Eyebrow, four-line display headline with emerald emphasis.
  - Verified-profile GitHub CTA and project anchor CTA.
  - Scroll prompt.
- Reserved journey stage:
  - Static SVG winding road, trees and three focus-area milestone cards.
  - GSAP float animation with a reduced-motion guard.
  - Dimensions and layout reserved for a future 3D scene.
- Stats strip with only factual or positioning values (domains, selected builds, roles, GitHub, craft).
- Reusable components: `Button`, `Card`, `Badge`, `SectionHeading`, `Reveal`.
- Domains section with five cards.
- Featured work section with four project cards, abstract brand-aligned covers and a GitHub continuation row.
- About section with a non-photographic brand composition and focus-area chips.
- Dedicated Open Source foundation with a verified GitHub profile link and no hard-coded counts.
- Contact section and footer.
- Metadata, JSON-LD person data, custom favicon, skip link.
- README and this roadmap.
- Validated with ESLint, TypeScript and a production build at responsive widths.

### Deliberately excluded

- Full 3D journey and scroll choreography.
- Project detail routes and real case-study content.
- Live GitHub API data.
- Experience timeline and CV download.
- Contact form, email, location and social profiles.

## Phase 2 — 3D winding journey and motion system

**Status: complete and production-validated**

### Goal

Deliver a performant, tactile 3D winding-road experience while preserving the existing Concept 5 layout, white/mint/emerald palette and content hierarchy.

### Delivered

- Lazy-loaded React Three Fiber canvas with a spline road, raised terrain, seeded/instanced trees, shrubs and rocks, soft depth-tested cloud billboards, milestone rings and final beacon.
- Smoothed camera motion driven by GSAP ScrollTrigger progress.
- One shared progress-to-milestone mapping used for the active 3D ring, overlay chapter, chapter rail/count and `aria-current` chapter state.
- Responsive geometry and quality tiers, with DPR clamped to the active tier and rendering paused while the stage is off-screen.
- Dynamic `prefers-reduced-motion` change handling and static fallbacks for reduced motion, unavailable WebGL, context loss and render errors.
- Portrait-specific loading poster and viewport-height-aware stage/final-card sizing for short landscape screens.
- Screen-reader chapter list without a continuously firing live region; native final CTA links remain keyboard accessible.

### Dependencies introduced only in this phase

- `three`
- `@react-three/fiber`
- Optionally `@react-three/drei` if it removes meaningful custom code

### Validation completed

- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- Fresh production server returned HTTP 200 and was tested separately from the pre-existing server.
- Desktop and mobile scroll checks covered the start, middle, final state and backward scrolling.
- Chapter start/middle/end probes passed for all eight intervals; first and final milestone selection and the screen-reader current-step state stayed aligned.
- Layout and card bounds were checked at 320, 375, 390, 768, 1024 and 1440px widths, plus 844×390, 667×375 and 320×320 viewports. No horizontal overflow or clipped final card was observed.
- Initial and dynamically changed reduced-motion states, WebGL-disabled fallback, keyboard CTA activation and console/page errors were checked.
- Cloud and portrait-poster screenshots were compared before and after the visual changes.

An axe scan found no journey- or Phase 3 profile-specific contrast violations. The previously reported footer contrast and logo accessible-name issues were resolved in Phase 6. Real-device frame-rate testing, Lighthouse scoring and cross-browser checks remain external launch gates. Chromium emitted a non-blocking `THREE.Clock` deprecation warning; no browser errors or hydration warnings were observed.

## Phase 3 — Professional Identity and Technology Stack

**Status: complete and production-validated**

### Goal

Position Bilal Kazi as a multidisciplinary Technology Builder, Engineer and Problem Solver without implying a DevOps-only focus or unverified career history.

### Delivered

- Updated About section with the supplied headline and description while preserving the existing Concept 5 composition.
- Five data-driven domain cards with distinct vector illustrations, descriptions, hands-on technology examples, hover states and native expandable details.
- Technology Stack section grouped by software engineering, AI, cloud/infrastructure, cybersecurity and motorsport technology. The supplied technologies are labeled hands-on per Bilal's confirmation; no proficiency ratings or learning-only items are invented.
- Four engineering philosophy cards, seven professional capability cards and a career direction section spanning software, AI, cloud, cybersecurity, platform engineering and motorsport technology.
- Reused the existing `Card`, `Badge`, `SectionHeading`, `Button` and `Reveal` patterns without adding dependencies or altering the 3D journey.

### Validation

- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- Fresh production server returned HTTP 200; no browser errors were observed.
- Responsive layout was checked at 320, 375, 390, 768, 1024 and 1440px widths, plus 844×390 short landscape. No horizontal overflow was observed.
- Verified five domain cards, 34 technology entries, four philosophy cards, seven capability cards and six career-direction interests.
- Verified keyboard expansion for domain details and a full-site axe scan with no Phase 3 profile-section violations.
- All listed stack items are labeled hands-on per Bilal's confirmation; no learning-only technologies or proficiency percentages are presented.

## Phase 4 — Featured Projects and Engineering Case Studies

**Status: complete — all contracted project scope delivered and handed over**

### Goal

Turn the existing Featured Projects section into a source-backed engineering portfolio without inventing implementation details or outcomes.

### Delivered

- Five static project routes using a reusable case-study template, structured data and route-specific metadata.
- Client-confirmed completion state for all five projects, displayed separately from evidence availability.
- Source-reviewed StyleHub POS and Karting implementation details with architecture diagrams, decisions, limitations and repository links.
- Optimized, pinned StyleHub POS owner-portal QA screenshots; no stock imagery.
- Open Source Engineering evidence page linking each verified PR and labeling merged, open, closed-unmerged and no-match states.
- Requested ecosystems OpenBB, PyRIT, OpenHands, Zeek, FeatureGraph and FastF1 are shown with their reviewed public PR status; additional verified PRs are listed separately.
- VIBE and Mizaan are marked complete and handed over; unavailable public technical evidence is marked “not publicly available” without downgrading delivery status.
- Evidence-review improvements are optional portfolio enhancements, not outstanding development deliverables.

### Validation completed

- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- Fresh production server returned HTTP 200; all five valid routes returned HTTP 200 and route-specific titles.
- Project-card navigation and return-to-projects navigation were verified.
- Desktop, tablet and mobile widths were checked for every route with no horizontal overflow.
- StyleHub POS screenshots loaded through Next.js image optimization; the case-study articles passed the axe WCAG checks.
- Completion and evidence states were verified separately on all cards and routes; VIBE and Mizaan retained `noindex`.
- No production deployment, user, revenue or performance metrics were added.

### Optional future evidence improvements

- VIBE approved screenshots, architecture or public-facing technical material for independent verification.
- Mizaan school ecosystem approved screenshots or implementation details. The public `mizaantech-website` repo is only a corporate website.
- POS physical scanner/printer captures or deployment confirmation.
- Karting screenshots or a public demo.
- Verified outcome metrics if Bilal chooses to publish them.
- These enhancements do not affect the complete, handed-over project delivery status.

## Phase 5 — GitHub, Open Source and Professional Presence

**Status: complete and production-validated**

### Goal

Add a credible GitHub profile, verified open-source contribution experience and LinkedIn professional presence without fabricated metrics or private-data scraping.

### Delivered

- GitHub profile section with public profile totals, newest and recently updated repositories, recent public events and a contribution calendar.
- GitHub public REST API retrieval for profile, repositories and public events, plus a parser for GitHub's public contribution graph.
- Contribution calendar with 368 day cells, month and weekday labels, exact focusable date/count labels, native tooltips, a legend, source/retrieval metadata, horizontal scrolling on mobile and an explicit unavailable state.
- Last-verified public snapshot fallback when the GitHub profile/repository API is unavailable. The UI labels the fallback and preserves the retrieval distinction.
- “Building Beyond My Own Projects” section with the supplied positioning copy.
- Seven verified public records: four merged PRs, one open PR, one closed-unmerged PR and one opened issue. Working All / Merged / Open / Closed / Issues filters, contribution cards and a chronological timeline.
- Five dedicated contribution detail routes for substantial PR records, with repository overview, problem, contribution, technical approach, implementation, review process, outcome and original GitHub links. The documentation-only RedTeam-Tools PR links directly to GitHub.
- Separate ecosystem investigation records for OpenBB, PyRIT, OpenHands, Zeek, FeatureGraph and FastF1. Exploration is not presented as contribution.
- “Let's Connect Beyond Code” LinkedIn section using only the verified profile URL and professional headline.
- GitHub and LinkedIn links centralised in `src/data/site.ts` and reused in the header, hero, contact, footer and professional presence section.
- No new runtime dependencies.

### Data, caching and limitations

- GitHub REST limit without authentication is 60 requests/hour. An optional server-only `GITHUB_TOKEN` can raise the limit; it is not required and is never sent to the browser.
- The unauthenticated REST API does not expose the contribution calendar, so the public contribution fragment is parsed server-side. A markup change or failed request falls back to an explicit unavailable state with a GitHub link.
- Data is cached with `use cache` and `cacheLife("hours")`; underlying requests use a one-hour revalidation. The source and retrieval date are visible in the UI.
- Public events are supplemental recent activity, not a full contribution history and not private activity.
- Public contribution and issue records were checked on December 9, 2026. Merged status was verified against the original GitHub records, not inferred from fork ownership.
- LinkedIn data is limited to the verified profile URL and professional positioning supplied for this project. No LinkedIn counts, posts, endorsements or employment history are scraped.

### Validation completed

- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- Fresh production server returned HTTP 200; all five substantial contribution detail routes returned HTTP 200 with distinct metadata.
- Filters returned the expected 4 merged, 1 open, 1 closed and 1 issue records; keyboard focus and Enter activation were verified.
- Calendar rendered 368 cells and seven focusable non-zero days with exact date/count labels; live total was 54 contributions at retrieval.
- Responsive checks passed at 320, 375, 390, 768, 1024 and 1440px with no page overflow; the calendar scrolls internally on narrow screens.
- GitHub, open-source and LinkedIn sections passed scoped axe WCAG checks.
- An isolated invalid-token build confirmed the API fallback warning and snapshot while the public calendar remained available; an invalid contribution fragment produced the explicit unavailable state.
- GitHub/LinkedIn links were present in the header, hero, contact, footer and professional presence section. LinkedIn opens in a new tab with `noopener noreferrer`.
- The client static bundle contained neither `GITHUB_TOKEN` nor the test token value.

## Phase 6 — Accessibility, SEO, Performance and Production Readiness

**Status: implementation and production-artifact SEO complete; live-domain sign-off blocked on DNS/HTTPS/hosting access and external performance/device testing**

### Delivered

- Full-route accessibility audit with axe WCAG 2.2 A/AA and manual keyboard checks.
- Fixed footer contrast, logo accessible-name mismatch and contribution-timeline link-name mismatch.
- Added mobile-navigation focus entry, focus trap, Escape return and `aria-modal` dialog semantics while retaining `aria-expanded` / `aria-controls`.
- Added a branded 404 page and proxy route guard. Unknown project, contribution and top-level routes now return HTTP 404 rather than streamed 200 responses.
- Configured server-only `SITE_URL=https://bilalkazii.com` and added absolute per-route canonical/Open Graph URLs, `metadataBase`, a populated 9-URL sitemap, a `robots.txt` sitemap reference, and safe Person JSON-LD `knowsAbout` data.
- Preserved VIBE and Mizaan `noindex, follow` and normal indexing for other documented routes.
- Added conservative security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) and disabled `X-Powered-By`.
- Confirmed no production source maps and no client exposure of server-only environment values.
- Did not alter the 3D journey, visual identity, project statuses, contribution statuses or verified LinkedIn URL.

### Verified

- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- axe found no violations on the homepage, all five project routes, all five contribution routes and the branded 404.
- Mobile menu focus entry/trapping and Escape focus return pass.
- All public routes return 200; unknown routes return 404. VIBE and Mizaan remain `noindex, follow`; other documented routes remain `index, follow`.
- Production build emits absolute canonical/Open Graph URLs using `https://bilalkazii.com`; `/sitemap.xml` contains 9 URLs and `robots.txt` references it.
- Client static JavaScript contains neither `SITE_URL` nor the production-domain string.
- Public DNS returned NXDOMAIN for the apex and `www`; HTTPS and hosted SEO output remain unverified.
- Responsive checks at 320, 375, 390, 768, 1024 and 1440px show no page-level horizontal overflow.
- No broken images or unsafe external targets; no unexpected runtime/hydration errors on normal routes.
- `npm audit --omit=dev` reports 0 production vulnerabilities.
- Reduced-motion and WebGL-disabled runs retain the static eight-chapter journey.

### Measured performance observations

- Local production build, headless Chromium, SwiftShader; not a Lighthouse or real-device run.
- Initial JavaScript: 8 requests / roughly 206 KB transfer. Lazy 3D path adds roughly 251 KB when the journey approaches.
- CLS: 0 in all observed runs.
- Local TTFB: roughly 19–156 ms.
- FCP/LCP varied roughly 0.43–3.07 s across cold/warm headless runs; no reliable score is claimed.
- Lighthouse, INP, real mobile GPU behavior, cross-browser performance and production CDN behavior remain **unmeasured**.

### Remaining launch blockers and limitations

- The production artifact targets `https://bilalkazii.com`, but public DNS returns NXDOMAIN for both the apex and `www`. DNS/TLS must be configured, the build deployed, and `SITE_URL` set in the hosting environment before live canonical, HTTPS, `robots.txt` and sitemap verification is possible.
- Root OG images are absent on routes without an explicit image; the POS route keeps its verified repository image. No OG image assets were invented.
- CSP and HSTS are not configured. HSTS needs a confirmed HTTPS domain; CSP needs a tested policy for Next.js inline scripts and R3F assets.
- The branded 404 logs its expected document/RSC 404 responses in the browser console.
- The non-blocking `THREE.Clock` deprecation warning remains.
- Lighthouse, INP, real-device, cross-browser and deployment/CDN checks remain external launch gates.

## Phase 7 — Experience, CV, Contact and Final Content

**Status: planned / blocked on verified content**

- Add a verified experience and education timeline only after details are supplied.
- Add a real CV file and an accessible download CTA.
- Add a contact form with validation/spam protection or a verified mailto.
- Add any additional verified social profiles.
- Optionally add a short “now” note.
- Complete final external launch checks after DNS/TLS, deployment and hosting environment variables are configured.

### Content required from Bilal

- CV file.
- Email address and preferred contact method.
- Employment/education details that can be published.
- Any additional verified social profile URLs beyond GitHub and LinkedIn.
- Preferred location/availability wording, if any.

Do not fabricate any of the above. The production domain has been supplied as `https://bilalkazii.com`; DNS, TLS and hosting access remain external deployment requirements.

## Known gaps and decisions

| Item | Current status |
| --- | --- |
| 3D journey | Implemented and production-validated in Phase 2; static SVG overview remains the fallback |
| Professional identity and stack | Implemented and production-validated in Phase 3 |
| Project case studies | Phase 4 complete; all five projects delivered and handed over. Public evidence availability varies and remains an optional review item. |
| CV download | Not offered until a real file is supplied |
| Email / social profiles | GitHub and LinkedIn are verified; no email, location or additional profiles are invented |
| Experience timeline | Omitted; no verified history supplied |
| Project metrics | Omitted; no verified outcomes supplied |
| GitHub profile and calendar | Public API + public contribution graph, cached for one hour with verified snapshot fallback; optional server-only token |
| Open-source contribution status | Seven verified public records checked December 9, 2026; exploration listed separately from contributions |
| LinkedIn | Verified public profile URL and professional positioning only; no counts or private data |
| Public activity completeness | Recent public events only; not a complete contribution or commit history |
| Project links | Verified repositories and PRs are linked; no live deployment URLs are claimed |
| Project imagery | POS uses source-repository QA captures; other public project screenshots are not available. Delivery status is unaffected. |
| Production domain / SITE_URL | Configured as `https://bilalkazii.com`; production artifact has absolute canonicals, 9-URL sitemap and robots sitemap reference. Public DNS returns NXDOMAIN; deploy, DNS/TLS and hosting env remain required. |
| Root OG image | Absent on routes without an explicit image; POS retains its verified image. No images invented. |
| CSP / HSTS | Intentionally not configured pending tested CSP and confirmed HTTPS domain |
| Performance verification | CLS observed at 0 and local transfer sizes recorded; Lighthouse, INP and real-device/GPU/cross-browser checks unmeasured |
| 404 diagnostics | Expected document/RSC 404 logs occur on the branded 404 route |

## Recommended next step

Phases 1–5 are complete. Phase 6 code-side remediation and production-artifact SEO are complete for `https://bilalkazii.com`, but final sign-off is blocked because public DNS returns NXDOMAIN. Configure DNS/TLS, deploy the build and set `SITE_URL` in hosting; then verify live HTTPS/canonical/sitemap/robots plus Lighthouse, INP, real-device and cross-browser checks. Do not start Phase 7 or deploy without explicit approval.
