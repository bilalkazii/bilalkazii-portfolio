import { cacheLife } from "next/cache";

import {
  githubFallbackProfile,
  githubFallbackRepositories,
  githubSnapshotDate,
  type GitHubActivity,
  type GitHubCalendar,
  type GitHubProfile,
  type GitHubRepository,
  type GitHubSnapshot,
} from "../data/github";
import { parseContributionCalendar } from "./github-contributions";

const GITHUB_LOGIN = "bilalkazii";
const API_BASE = "https://api.github.com";
const REQUEST_TIMEOUT_MS = 8_000;

type RawUser = {
  login: string;
  name: string | null;
  html_url: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
};

type RawRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
};

type RawEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: {
    action?: string;
    ref?: string;
    ref_type?: string;
    size?: number;
    number?: number;
    issue?: {
      number?: number;
      title?: string;
      html_url?: string;
    };
  };
};

function requestHeaders(accept: string) {
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "bilalkazii-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

async function fetchWithTimeout(url: string, accept: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      headers: requestHeaders(accept),
      signal: controller.signal,
      next: { revalidate: 3600 },
    });

    if (!response.ok) return null;
    return response;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchJson<T>(path: string) {
  const response = await fetchWithTimeout(
    `${API_BASE}${path}`,
    "application/vnd.github+json",
  );

  if (!response) return null;

  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function fetchContributionsHtml() {
  const response = await fetchWithTimeout(
    `https://github.com/users/${GITHUB_LOGIN}/contributions`,
    "text/html",
  );

  if (!response) return null;

  try {
    return await response.text();
  } catch {
    return null;
  }
}

function mapProfile(user: RawUser): GitHubProfile {
  return {
    login: user.login,
    name: user.name ?? "Bilal Kazi",
    htmlUrl: user.html_url,
    publicRepos: user.public_repos,
    publicGists: user.public_gists,
    followers: user.followers,
    following: user.following,
    createdAt: user.created_at,
    updatedAt: user.updated_at,
  };
}

function mapRepository(repository: RawRepository): GitHubRepository {
  return {
    id: repository.id,
    name: repository.name,
    fullName: repository.full_name,
    htmlUrl: repository.html_url,
    description:
      repository.description?.trim() || "No public description provided.",
    language: repository.language,
    stargazers: repository.stargazers_count,
    forks: repository.forks_count,
    isFork: repository.fork,
    createdAt: repository.created_at,
    updatedAt: repository.updated_at,
    pushedAt: repository.pushed_at,
    homepage: repository.homepage || null,
  };
}

function mapActivity(event: RawEvent): GitHubActivity | null {
  const repoName = event.repo.name;
  const repoUrl = `https://github.com/${repoName}`;
  const create = (
    label: string,
    detail: string,
    url = repoUrl,
  ): GitHubActivity => ({
    id: event.id,
    label,
    detail,
    repoName,
    repoUrl,
    createdAt: event.created_at,
    url,
  });

  if (event.type === "PushEvent") {
    const branch = event.payload?.ref?.replace("refs/heads/", "") ?? "branch";
    const count = event.payload?.size ?? 1;
    return create(
      "Pushed code",
      `${count} commit${count === 1 ? "" : "s"} to ${branch}`,
      `${repoUrl}/commits`,
    );
  }

  if (event.type === "PullRequestEvent") {
    const number = event.payload?.number;
    if (!number) return null;
    const action =
      event.payload?.action === "merged"
        ? "Merged pull request"
        : event.payload?.action === "opened"
          ? "Opened pull request"
          : "Updated pull request";
    return create(action, `Pull request #${number}`, `${repoUrl}/pull/${number}`);
  }

  if (event.type === "CreateEvent") {
    if (event.payload?.ref_type === "repository") {
      return create("Created a repository", repoName);
    }
    return create(
      `Created ${event.payload?.ref_type ?? "ref"}`,
      event.payload?.ref ?? repoName,
    );
  }

  if (event.type === "DeleteEvent") {
    return create(
      `Deleted ${event.payload?.ref_type ?? "ref"}`,
      event.payload?.ref ?? repoName,
    );
  }

  if (event.type === "WatchEvent") {
    return create("Starred a repository", "Repository starred");
  }

  if (event.type === "IssueCommentEvent") {
    const issue = event.payload?.issue;
    return create(
      "Commented on an issue",
      issue?.title
        ? `#${issue.number ?? ""} · ${issue.title}`.trim()
        : `Issue #${issue?.number ?? ""}`.trim(),
      issue?.html_url ?? repoUrl,
    );
  }

  if (event.type === "PublicEvent") {
    return create("Published a repository", "Repository made public");
  }

  return null;
}

function unavailableCalendar(fetchedAt: string): GitHubCalendar {
  return {
    status: "unavailable",
    total: null,
    days: [],
    from: null,
    to: null,
    source: "GitHub public contribution graph",
    fetchedAt,
    error:
      "GitHub's public contribution graph was unavailable when this page was generated.",
  };
}

export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  "use cache";
  cacheLife("hours");

  const fetchedAt = new Date().toISOString();
  const [user, repositories, events, contributionHtml] = await Promise.all([
    fetchJson<RawUser>(`/users/${GITHUB_LOGIN}`),
    fetchJson<RawRepository[]>(
      `/users/${GITHUB_LOGIN}/repos?per_page=100&sort=updated&direction=desc`,
    ),
    fetchJson<RawEvent[]>(
      `/users/${GITHUB_LOGIN}/events/public?per_page=30`,
    ),
    fetchContributionsHtml(),
  ]);

  const warnings: string[] = [];
  const liveProfile = user !== null;
  const liveRepositories = Array.isArray(repositories);

  if (!liveProfile) {
    warnings.push(
      "GitHub profile API was unavailable; showing the last verified public snapshot.",
    );
  }

  if (!liveRepositories) {
    warnings.push(
      "GitHub repository API was unavailable; showing the last verified public snapshot.",
    );
  }

  const activity = Array.isArray(events)
    ? events
        .map(mapActivity)
        .filter((event): event is GitHubActivity => event !== null)
        .slice(0, 6)
    : [];

  if (!Array.isArray(events)) {
    warnings.push(
      "Recent public GitHub events were unavailable; open GitHub to see current activity.",
    );
  }

  const calendar = contributionHtml
    ? parseContributionCalendar(contributionHtml, fetchedAt)
    : unavailableCalendar(fetchedAt);

  if (calendar.status === "unavailable") {
    warnings.push(
      "The contribution calendar could not be retrieved; the GitHub profile remains the source of truth.",
    );
  }

  return {
    source: liveProfile && liveRepositories ? "live" : "snapshot",
    retrievedAt: liveProfile || liveRepositories ? fetchedAt : githubSnapshotDate,
    profile: user ? mapProfile(user) : githubFallbackProfile,
    repositories: repositories
      ? repositories.map(mapRepository)
      : githubFallbackRepositories,
    recentActivity: activity,
    calendar,
    warnings,
  };
}
