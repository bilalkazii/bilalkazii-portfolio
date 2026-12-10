import { NextResponse, type NextRequest } from "next/server";

const projectSlugs = new Set([
  "vibe",
  "mizaan-school-ecosystem",
  "offline-first-retail-pos",
  "karting-platform",
  "open-source-engineering",
]);

const contributionSlugs = new Set([
  "featuregraph-stats",
  "tachyoncms-soak-testing",
  "egui-charts-option-chain",
  "agent-bench-docker-limits",
  "pyrit-cjk-masking",
]);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 2) {
    const [section, slug] = segments;
    const unknownProject =
      section === "projects" && !projectSlugs.has(slug);
    const unknownContribution =
      section === "open-source" && !contributionSlugs.has(slug);

    if (unknownProject || unknownContribution) {
      return NextResponse.rewrite(new URL("/_not-found", request.url), {
        status: 404,
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/projects/:path*", "/open-source/:path*"],
};
