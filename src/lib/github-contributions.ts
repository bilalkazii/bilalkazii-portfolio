import type { ContributionDay, GitHubCalendar } from "../data/github";

const DAY_TAG_PATTERN =
  /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g;
const TOOLTIP_PATTERN =
  /<tool-tip\b[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g;
const TOTAL_PATTERN =
  /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s*contributions?/i;

function parseCount(text: string) {
  if (/no contributions/i.test(text)) return 0;

  const match = text.match(/([\d,]+)\s+contributions?/i);
  return match ? Number(match[1].replace(/,/g, "")) : 0;
}

export function parseContributionCalendar(
  html: string,
  fetchedAt: string,
): GitHubCalendar {
  const dayTags = [...html.matchAll(DAY_TAG_PATTERN)];
  const daysById = new Map<string, ContributionDay>();

  for (const [tag] of dayTags) {
    const date = tag.match(/data-date="([^"]+)"/)?.[1];
    const id = tag.match(/id="([^"]+)"/)?.[1];
    const level = Number(tag.match(/data-level="(\d+)"/)?.[1] ?? 0);

    if (date && id) {
      daysById.set(id, { date, count: 0, level });
    }
  }

  for (const [, id, text] of html.matchAll(TOOLTIP_PATTERN)) {
    const day = daysById.get(id);
    if (day) day.count = parseCount(text);
  }

  const days = [...daysById.values()].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const totalMatch = html.match(TOTAL_PATTERN);
  const total = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : days.reduce((sum, day) => sum + day.count, 0);

  if (days.length === 0) {
    return {
      status: "unavailable",
      total: null,
      days: [],
      from: null,
      to: null,
      source: "GitHub public contribution graph",
      fetchedAt,
      error: "The public contribution graph could not be parsed.",
    };
  }

  return {
    status: "available",
    total,
    days,
    from: days[0].date,
    to: days[days.length - 1].date,
    source: "GitHub public contribution graph",
    fetchedAt,
  };
}
