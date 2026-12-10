import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircleHelp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import type {
  ArchitectureStep,
  EvidenceStatus,
  OpenSourceRecord,
  Project,
  ProjectFact,
  TechnologyStatus,
} from "@/data/case-studies";
import { cn } from "@/lib/cn";

const evidenceLabels: Record<EvidenceStatus, string> = {
  source: "In inspected source",
  partial: "Partially verified",
  unverified: "Not independently verifiable",
  "not-implemented": "Not in documented V1 scope",
  merged: "Merged",
  open: "Open",
  "closed-not-merged": "Closed, not merged",
  "no-match": "No matching PR verified",
};

const evidenceStyles: Record<EvidenceStatus, string> = {
  source: "border-brand/15 bg-brand-soft text-brand-strong",
  partial: "border-line bg-mint text-ink-soft",
  unverified: "border-line bg-white text-muted",
  "not-implemented": "border-line bg-canvas text-muted",
  merged: "border-brand/15 bg-brand-soft text-brand-strong",
  open: "border-line bg-mint text-ink-soft",
  "closed-not-merged": "border-line bg-white text-muted",
  "no-match": "border-line bg-white text-muted",
};

const technologyLabels: Record<TechnologyStatus, string> = {
  source: "In source",
  partial: "Hardware not independently verifiable",
  reference: "Reference implementation",
  "migration-target": "Production backend",
  unverified: "Not independently verifiable",
};

const technologyStyles: Record<TechnologyStatus, string> = {
  source: "border-brand/15 bg-brand-soft text-brand-strong",
  partial: "border-line bg-mint text-ink-soft",
  reference: "border-line bg-mint text-ink-soft",
  "migration-target": "border-line bg-white text-muted",
  unverified: "border-line bg-white text-muted",
};

function EvidenceBadge({ status }: { status: EvidenceStatus }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-[10px] font-bold leading-tight",
        evidenceStyles[status],
      )}
    >
      {evidenceLabels[status]}
    </span>
  );
}

function EvidenceMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-dashed border-line-strong bg-white/70 p-4 text-sm leading-6 text-muted">
      <CircleHelp className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}

function CaseStudySection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `case-section-${number}`;

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-3 border-t border-line py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:py-9"
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
        {number}
      </p>
      <div>
        <h2
          id={headingId}
          className="text-xl font-extrabold tracking-[-0.03em] text-ink sm:text-2xl"
        >
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </div>
    </section>
  );
}

function ArchitectureDiagram({
  title,
  description,
  steps,
  note,
}: {
  title: string;
  description: string;
  steps: ArchitectureStep[];
  note?: string;
}) {
  return (
    <div className="rounded-[1.75rem] border border-line bg-white p-4 shadow-soft sm:p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
        {title}
      </p>
      <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
      <div
        role="list"
        aria-label={title}
        className="mt-5 grid gap-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]"
      >
        {steps.map((step, index) => (
          <Fragment key={step.title}>
            <div
              role="listitem"
              className="min-w-0 rounded-2xl border border-line bg-gradient-to-br from-white to-mint/80 p-3.5 sm:p-4"
            >
              <span className="text-[10px] font-bold tracking-[0.16em] text-brand">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-sm font-extrabold leading-snug text-ink">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-muted">
                {step.detail}
              </p>
            </div>
            {index < steps.length - 1 ? (
              <span
                key={`${step.title}-arrow`}
                aria-hidden="true"
                className="grid place-items-center text-brand"
              >
                <ArrowDown className="size-4 md:hidden" />
                <ArrowRight className="hidden size-4 md:block" />
              </span>
            ) : null}
          </Fragment>
        ))}
      </div>
      {note ? (
        <p className="mt-4 border-t border-line pt-3 text-xs leading-5 text-muted">
          {note}
        </p>
      ) : null}
    </div>
  );
}

function FactList({ facts }: { facts: ProjectFact[] }) {
  if (facts.length === 0) {
    return (
      <EvidenceMessage>
        No details were published in the source material reviewed for this case
        study.
      </EvidenceMessage>
    );
  }

  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {facts.map((fact) => (
        <li
          key={fact.title}
          className="rounded-2xl border border-line bg-white p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold leading-snug text-ink">
              {fact.title}
            </h3>
            <EvidenceBadge status={fact.status} />
          </div>
          <p className="mt-2 text-xs leading-5 text-muted">{fact.detail}</p>
          {fact.href ? (
            <a
              href={fact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              View evidence
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function OpenSourceRecordCard({ record }: { record: OpenSourceRecord }) {
  return (
    <li className="rounded-2xl border border-line bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <a
          href={record.repository}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-extrabold text-ink hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {record.name}
        </a>
        <EvidenceBadge status={record.status} />
      </div>
      <p className="mt-2 text-xs leading-5 text-muted">{record.detail}</p>
      {record.pullRequest ? (
        <a
          href={record.pullRequest}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-start gap-1 text-xs font-bold leading-5 text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {record.pullRequestTitle}
          <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        </a>
      ) : null}
    </li>
  );
}

function OpenSourceEvidence({
  evidence,
}: {
  evidence: NonNullable<Project["caseStudy"]["openSource"]>;
}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
          Requested ecosystems
        </p>
        <p className="mt-2 text-xs leading-5 text-muted">
          Public author search checked {evidence.checkedAt}. A no-match result
          means no matching PR was found in that search, not proof of no work.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {evidence.requestedRepositories.map((record) => (
            <OpenSourceRecordCard key={record.name} record={record} />
          ))}
        </ul>
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
          Other verified public PR records
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {evidence.verifiedPullRequests.map((record) => (
            <OpenSourceRecordCard key={record.pullRequest} record={record} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectGallery({ project }: { project: Project }) {
  const { screenshotsNote } = project.caseStudy;
  const screenshots = project.caseStudy.screenshots.slice(1);

  if (screenshots.length === 0) {
    return (
      <EvidenceMessage>
        {screenshotsNote ??
          "No approved project screenshots or visual demonstrations were available in the evidence reviewed."}
      </EvidenceMessage>
    );
  }

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {screenshots.map((screenshot) => (
          <figure
            key={screenshot.src}
            className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
          >
            <div className="relative aspect-[16/10] bg-canvas">
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 40vw"
                className="object-contain"
              />
            </div>
            <figcaption className="border-t border-line px-4 py-3 text-xs leading-5 text-muted">
              {screenshot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      {screenshotsNote ? (
        <p className="mt-3 text-xs leading-5 text-muted">{screenshotsNote}</p>
      ) : null}
    </div>
  );
}

function ProjectCover({ project }: { project: Project }) {
  const Icon = project.icon;
  const cover = project.caseStudy.screenshots[0];

  return (
    <div className="relative aspect-[1.45] overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-brand-soft via-white to-mint shadow-card">
      {cover ? (
        <>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-contain p-2"
            preload
          />
          <span className="absolute inset-x-3 bottom-3 rounded-xl border border-white/90 bg-white/90 px-3 py-2 text-[10px] font-semibold leading-4 text-ink-soft backdrop-blur">
            Repository QA capture. Displayed figures are not claimed business
            outcomes.
          </span>
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-grid-soft opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-12 size-48 rounded-full border border-brand/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -left-10 size-52 rounded-full border border-brand/10"
          />
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid size-24 place-items-center rounded-[1.75rem] border border-white/80 bg-white/85 text-brand shadow-float sm:size-28">
              <Icon className="size-12" strokeWidth={1.4} aria-hidden="true" />
            </div>
          </div>
          <span className="absolute bottom-4 left-4 rounded-full border border-white/90 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
            Project artwork, not a screenshot
          </span>
        </>
      )}
    </div>
  );
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  const evidence = project.caseStudy;
  const evidenceStatus: EvidenceStatus =
    project.evidenceLevel === "verified"
      ? "source"
      : project.evidenceLevel === "partial"
        ? "partial"
        : "unverified";

  return (
    <article className="pb-16 pt-8 sm:pb-20 sm:pt-12">
      <div className="container-page">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full text-sm font-bold text-brand hover:text-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to featured projects
        </Link>

        <header className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
              Project case study / 01
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand" dot>
                {project.category}
              </Badge>
              <span className="inline-flex w-fit items-center rounded-full border border-brand/15 bg-brand-soft px-2.5 py-1 text-[10px] font-bold leading-tight text-brand-strong">
                {project.deliveryLabel}
              </span>
              <EvidenceBadge status={evidenceStatus} />
            </div>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.055em] text-ink">
              {project.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {project.summary}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Project topics">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-soft"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl border-l-2 border-brand/30 pl-4 text-sm leading-6 text-ink-soft">
              <span className="font-bold text-ink">{project.deliveryNote}</span>{" "}
              Public evidence: {project.evidenceLabel}. Evidence labels below
              distinguish what is publicly verifiable.
            </p>
          </div>
          <ProjectCover project={project} />
        </header>

        <div className="mt-10 border-t border-line sm:mt-14">
          <CaseStudySection number="02" title="Project overview">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {evidence.overview}
            </p>
          </CaseStudySection>

          <CaseStudySection number="03" title="Problem being solved">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {evidence.problem}
            </p>
          </CaseStudySection>

          <CaseStudySection number="04" title="My role and contributions">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {evidence.role}
            </p>
          </CaseStudySection>

          <CaseStudySection number="05" title="Technical architecture">
            {evidence.architecture ? (
              <ArchitectureDiagram {...evidence.architecture} />
            ) : (
              <EvidenceMessage>
                {evidence.architectureNote ??
                  "No implementation architecture was found in the reviewed sources, so no diagram is inferred."}
              </EvidenceMessage>
            )}
          </CaseStudySection>

          <CaseStudySection number="06" title="Technology stack">
            {evidence.technologies.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {evidence.technologies.map((technology) => (
                  <li
                    key={technology.name}
                    className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-4"
                  >
                    <span className="text-sm font-bold text-ink">
                      {technology.name}
                    </span>
                    <span
                      className={cn(
                        "inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-[10px] font-bold leading-tight",
                        technologyStyles[technology.status],
                      )}
                    >
                      {technologyLabels[technology.status]}
                    </span>
                    {technology.note ? (
                      <span className="text-xs leading-5 text-muted">
                        {technology.note}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <EvidenceMessage>
                No technology stack was published in the evidence reviewed.
              </EvidenceMessage>
            )}
          </CaseStudySection>

          <CaseStudySection number="07" title="Key engineering decisions">
            <FactList facts={evidence.decisions} />
          </CaseStudySection>

          <CaseStudySection number="08" title="Implementation highlights">
            {evidence.openSource ? (
              <OpenSourceEvidence evidence={evidence.openSource} />
            ) : (
              <FactList facts={evidence.highlights} />
            )}
          </CaseStudySection>

          <CaseStudySection number="09" title="Challenges and solutions">
            <FactList facts={evidence.challenges} />
          </CaseStudySection>

          <CaseStudySection number="10" title="Screenshots and visual demonstrations">
            <ProjectGallery project={project} />
          </CaseStudySection>

          <CaseStudySection number="11" title="Outcomes and lessons learned">
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {evidence.outcomes}
            </p>
          </CaseStudySection>

          <CaseStudySection number="12" title="GitHub and project links">
            {evidence.links.length > 0 ? (
              <ul className="flex flex-wrap gap-3">
                {evidence.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2.5 text-sm font-bold text-brand-strong shadow-soft transition-colors hover:border-brand/40 hover:bg-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    {link.note ? (
                      <p className="mt-2 max-w-xs text-xs leading-5 text-muted">
                        {link.note}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <EvidenceMessage>
                No public repository or live project link was verified for this
                case study.
              </EvidenceMessage>
            )}
          </CaseStudySection>
        </div>
      </div>
    </article>
  );
}
