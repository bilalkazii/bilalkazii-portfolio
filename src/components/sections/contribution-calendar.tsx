import { ArrowUpRight, CalendarDays } from "lucide-react";

import type { ContributionDay, GitHubCalendar } from "@/data/github";
import { cn } from "@/lib/cn";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const levelStyles = [
  "bg-line/80",
  "bg-brand/20",
  "bg-brand/40",
  "bg-brand/65",
  "bg-brand",
];

function asDate(value: string) {
  return new Date(`${value}T00:00:00Z`);
}

function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function formatDate(value: string, includeYear = true) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: includeYear ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(asDate(value));
}

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  }).format(new Date(value));
}

function buildWeeks(days: ContributionDay[]) {
  if (days.length === 0) return [];

  const byDate = new Map(days.map((day) => [day.date, day]));
  const first = asDate(days[0].date);
  const last = asDate(days[days.length - 1].date);
  const weekStart = addDays(first, -first.getUTCDay());
  const weeks: (ContributionDay | null)[][] = [];

  for (let cursor = weekStart; cursor <= last; cursor = addDays(cursor, 7)) {
    const week: (ContributionDay | null)[] = [];

    for (let index = 0; index < 7; index += 1) {
      const date = addDays(cursor, index);
      if (date < first || date > last) {
        week.push(null);
      } else {
        week.push(byDate.get(isoDate(date)) ?? null);
      }
    }

    weeks.push(week);
  }

  return weeks;
}

function dayLabel(day: ContributionDay) {
  if (day.count === 0) {
    return `No contributions on ${formatDate(day.date)}`;
  }

  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`;
}

export function ContributionCalendar({
  calendar,
  githubUrl,
}: {
  calendar: GitHubCalendar;
  githubUrl: string;
}) {
  if (calendar.status === "unavailable") {
    return (
      <div className="flex h-full min-w-0 flex-col rounded-[1.75rem] border border-line bg-white p-5 shadow-soft sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
            <CalendarDays className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Contribution calendar
            </p>
            <p className="mt-1 text-sm font-extrabold text-ink">
              Public calendar unavailable
            </p>
          </div>
        </div>
        <p className="mt-5 flex-1 text-sm leading-6 text-muted">
          GitHub&apos;s public contribution graph could not be retrieved when
          this page was generated. No placeholder activity has been substituted.
        </p>
        <a
          href={`${githubUrl}?tab=overview`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          View the live contribution graph
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  const weeks = buildWeeks(calendar.days);
  const visibleDays = weeks.flat().filter((day): day is ContributionDay => Boolean(day));
  const total =
    calendar.total ??
    visibleDays.reduce((sum, day) => sum + day.count, 0);
  const firstDate = calendar.from ?? visibleDays[0]?.date ?? "";
  const lastDate = calendar.to ?? visibleDays[visibleDays.length - 1]?.date ?? "";

  return (
    <div className="min-w-0 rounded-[1.75rem] border border-line bg-white p-5 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
            <CalendarDays className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Contribution calendar
            </p>
            <p className="mt-1 text-sm font-extrabold text-ink">
              {total} contribution{total === 1 ? "" : "s"} in the last year
            </p>
          </div>
        </div>
        <p className="text-right text-[10px] font-semibold leading-4 text-muted">
          {formatDate(firstDate)} – {formatDate(lastDate)}
        </p>
      </div>

      <p className="sr-only">
        GitHub contribution calendar from {formatDate(firstDate)} to{" "}
        {formatDate(lastDate)} with {total} contribution
        {total === 1 ? "" : "s"}. Non-zero day cells can be focused to hear the
        exact date and count.
      </p>

      <div className="mt-5 overflow-x-auto pb-2">
        <div
          className="min-w-max"
          role="group"
          aria-label="GitHub contribution calendar"
        >
          <div
            className="relative ml-8 h-4"
            style={{ width: `${weeks.length * 13}px` }}
            aria-hidden="true"
          >
            {weeks.map((week, index) => {
              const firstOfMonth = week.find(
                (day) => day && day.date.endsWith("-01"),
              );
              const label =
                firstOfMonth ?? (index === 0 ? week.find(Boolean) : null);

              if (!label) return null;

              return (
                <span
                  key={label.date}
                  className="absolute top-0 whitespace-nowrap text-[9px] font-semibold text-muted"
                  style={{ left: `${index * 13}px` }}
                >
                  {MONTHS[asDate(label.date).getUTCMonth()]}
                </span>
              );
            })}
          </div>

          <div className="flex gap-2">
            <div
              className="grid grid-rows-[repeat(7,10px)] gap-[3px] text-[8px] font-semibold leading-none text-muted"
              aria-hidden="true"
            >
              {WEEKDAYS.map((day) => (
                <span key={day} className="flex h-[10px] items-center">
                  {day}
                </span>
              ))}
            </div>
            <div className="grid grid-flow-col grid-rows-[repeat(7,10px)] gap-[3px]">
              {weeks.flat().map((day, index) =>
                day ? (
                  <span
                    key={day.date}
                    role={day.count > 0 ? "img" : undefined}
                    tabIndex={day.count > 0 ? 0 : undefined}
                    aria-label={day.count > 0 ? dayLabel(day) : undefined}
                    title={dayLabel(day)}
                    className={cn(
                      "size-[10px] rounded-[2px]",
                      levelStyles[Math.min(4, Math.max(0, day.level))],
                      day.count > 0 &&
                        "cursor-help focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    )}
                  />
                ) : (
                  <span key={`empty-${index}`} className="size-[10px]" />
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
        <div className="flex items-center gap-2 text-[10px] font-semibold text-muted">
          <span>Less</span>
          <span className="flex gap-1" aria-hidden="true">
            {levelStyles.map((style, index) => (
              <span
                key={style}
                className={cn("size-2.5 rounded-[2px]", style)}
                title={`Intensity level ${index}`}
              />
            ))}
          </span>
          <span>More</span>
        </div>
        <a
          href={`${githubUrl}?tab=overview`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[10px] font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          View on GitHub
          <ArrowUpRight className="size-3" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-3 text-[10px] leading-4 text-muted">
        Source: {calendar.source}. Retrieved {formatTimestamp(calendar.fetchedAt)}.
        Non-zero days are keyboard-focusable for exact date and count.
      </p>
    </div>
  );
}
