import {
  AlertTriangle,
  ArrowUpRight,
  BookMarked,
  CalendarDays,
  GitFork,
  Users,
} from "lucide-react";

import { GithubIcon as Github } from "@/components/icons/github";
import { ContributionCalendar } from "@/components/sections/contribution-calendar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type {
  GitHubActivity,
  GitHubRepository,
} from "@/data/github";
import { siteConfig } from "@/data/site";
import { getGitHubSnapshot } from "@/lib/github-api";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function RepositoryItem({
  repository,
  dateLabel,
}: {
  repository: GitHubRepository;
  dateLabel: string;
}) {
  return (
    <li>
      <a
        href={repository.htmlUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-xl border border-line bg-white/80 p-3 transition-colors hover:border-brand/25 hover:bg-mint/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <span className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1.5 text-xs font-bold text-ink group-hover:text-brand-strong">
            <span className="truncate">{repository.name}</span>
            {repository.isFork ? (
              <GitFork
                className="size-3 shrink-0 text-muted"
                aria-label="Fork"
              />
            ) : null}
          </span>
          <ArrowUpRight
            className="size-3.5 shrink-0 text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
            aria-hidden="true"
          />
        </span>
        <span className="mt-1 block truncate text-[10px] leading-4 text-muted">
          {repository.description}
        </span>
        <span className="mt-2 flex items-center justify-between gap-2 text-[9px] font-semibold text-muted">
          <span className="flex items-center gap-1.5">
            {repository.language ? (
              <>
                <span
                  className="size-1.5 rounded-full bg-brand/70"
                  aria-hidden="true"
                />
                {repository.language}
              </>
            ) : (
              "Public repository"
            )}
          </span>
          <span>{dateLabel}</span>
        </span>
      </a>
    </li>
  );
}

function ActivityItem({ activity }: { activity: GitHubActivity }) {
  return (
    <li className="border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0">
      <a
        href={activity.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="text-xs font-bold leading-5 text-ink group-hover:text-brand-strong">
            {activity.label}
          </span>
          <time
            dateTime={activity.createdAt}
            className="shrink-0 text-[9px] font-semibold text-muted"
          >
            {formatDate(activity.createdAt)}
          </time>
        </span>
        <span className="mt-0.5 block truncate text-[10px] leading-4 text-muted">
          {activity.repoName} · {activity.detail}
        </span>
      </a>
    </li>
  );
}

export async function GitHubProfile() {
  const snapshot = await getGitHubSnapshot();
  const newest = [...snapshot.repositories]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);
  const updated = [...snapshot.repositories]
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
    .slice(0, 4);

  return (
    <section
      id="github"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="GitHub profile"
            title={
              <>
                Code in public.{" "}
                <span className="text-brand">Activity in the open.</span>
              </>
            }
            description="Public repositories, profile totals and contribution activity retrieved from GitHub, with no invented metrics."
            action={
              <Button
                href={siteConfig.github}
                external
                icon={Github}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                View GitHub profile
              </Button>
            }
          />
        </Reveal>

        {snapshot.warnings.length > 0 ? (
          <Reveal delay={0.04}>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#eadcba] bg-[#fbf7eb] px-4 py-3 text-xs leading-5 text-[#72551b]">
              <AlertTriangle
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Public GitHub fallback in use.</p>
                <p className="mt-0.5">{snapshot.warnings.join(" ")}</p>
              </div>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={0.08}>
          <div className="mt-9 grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
            <Card className="flex min-w-0 flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white shadow-soft">
                  <Github
                    className="size-5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <span className="rounded-full border border-line bg-mint px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {snapshot.source === "live" ? "Live public data" : "Verified snapshot"}
                </span>
              </div>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                GitHub profile
              </p>
              <h3 className="mt-1 text-2xl font-extrabold tracking-[-0.04em] text-ink">
                @{snapshot.profile.login}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {snapshot.profile.name} · {siteConfig.shortRole}
              </p>

              <dl className="mt-6 grid grid-cols-3 gap-2">
                {[
                  ["Repositories", snapshot.profile.publicRepos],
                  ["Followers", snapshot.profile.followers],
                  ["Following", snapshot.profile.following],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-line bg-canvas px-3 py-3"
                  >
                    <dd className="text-lg font-extrabold leading-none tracking-[-0.03em] text-ink">
                      {formatNumber(Number(value))}
                    </dd>
                    <dt className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
                      {label}
                    </dt>
                  </div>
                ))}
              </dl>

              <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[11px]">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">GitHub member since</dt>
                  <dd className="font-semibold text-ink-soft">
                    {formatDate(snapshot.profile.createdAt)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Profile updated</dt>
                  <dd className="font-semibold text-ink-soft">
                    {formatDate(snapshot.profile.updatedAt)}
                  </dd>
                </div>
              </dl>

              <a
                href={snapshot.profile.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                Open @{snapshot.profile.login} on GitHub
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Card>

            <ContributionCalendar
              calendar={snapshot.calendar}
              githubUrl={siteConfig.github}
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <Card className="min-w-0 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                  <BookMarked className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                    Repositories
                  </p>
                  <h3 className="text-base font-extrabold tracking-[-0.025em] text-ink">
                    Recent and recently updated
                  </h3>
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                    Newest repositories
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {newest.map((repository) => (
                      <RepositoryItem
                        key={repository.id}
                        repository={repository}
                        dateLabel={`Created ${formatDate(repository.createdAt)}`}
                      />
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                    Recently updated
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {updated.map((repository) => (
                      <RepositoryItem
                        key={repository.id}
                        repository={repository}
                        dateLabel={`Updated ${formatDate(repository.pushedAt)}`}
                      />
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="min-w-0 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Users className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                    Public activity
                  </p>
                  <h3 className="text-base font-extrabold tracking-[-0.025em] text-ink">
                    Recent GitHub events
                  </h3>
                </div>
              </div>

              {snapshot.recentActivity.length > 0 ? (
                <ul className="mt-4">
                  {snapshot.recentActivity.slice(0, 5).map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                  ))}
                </ul>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-canvas/70 p-4 text-xs leading-5 text-muted">
                  Recent public events were unavailable.{" "}
                  <a
                    href={`${siteConfig.github}?tab=overview`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    View activity on GitHub
                  </a>
                  .
                </div>
              )}
            </Card>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] leading-4 text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3" aria-hidden="true" />
              GitHub public REST API and public contribution graph
            </span>
            <span>
              Cached for up to one hour. Contribution totals reflect GitHub&apos;s
              last-year graph at retrieval time.
            </span>
            <span>
              Retrieved{" "}
              <time dateTime={snapshot.retrievedAt}>
                {formatDate(snapshot.retrievedAt)}
              </time>
              .
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
