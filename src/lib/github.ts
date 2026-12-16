import { profile } from "@/data/profile";

export type Repo = {
  id: number;
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  updatedAt: string;
  isFork: boolean;
  isArchived: boolean;
  isEmpty: boolean;
};

export type RepoSnapshot = {
  username: string;
  /** ISO timestamp of the last successful build-time fetch, or null if none yet. */
  fetchedAt: string | null;
  repos: Repo[];
};

/** Subset of the GitHub REST API response that we use. */
type ApiRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  pushed_at: string | null;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  size: number;
  private?: boolean;
};

function validHomepage(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    return url.hostname.includes(".") ? url.toString() : null;
  } catch {
    return null;
  }
}

export function normalizeRepo(r: ApiRepo): Repo {
  return {
    id: r.id,
    name: r.name,
    description: r.description?.trim() || null,
    url: r.html_url,
    homepage: validHomepage(r.homepage),
    language: r.language,
    topics: r.topics ?? [],
    stars: r.stargazers_count,
    updatedAt: r.pushed_at ?? r.updated_at,
    isFork: r.fork,
    isArchived: r.archived,
    isEmpty: r.size === 0,
  };
}

export const REPOS_API_URL = `https://api.github.com/users/${profile.github.username}/repos?sort=updated&per_page=100`;

/** Client-side fallback, used only when the build-time snapshot has no repositories. */
export async function fetchReposFromBrowser(signal?: AbortSignal): Promise<Repo[]> {
  const res = await fetch(REPOS_API_URL, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) {
    throw new Error(
      res.status === 403 || res.status === 429
        ? "GitHub rate limit reached."
        : `GitHub API responded with ${res.status}.`,
    );
  }
  const data = (await res.json()) as ApiRepo[];
  return data.filter((r) => !r.private).map(normalizeRepo);
}

/** The special `<username>/<username>` repository only holds the GitHub profile README. */
export function isProfileRepo(repo: Repo): boolean {
  return repo.name.toLowerCase() === profile.github.username.toLowerCase();
}
