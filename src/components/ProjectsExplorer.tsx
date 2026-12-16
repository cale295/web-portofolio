"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import {
  fetchReposFromBrowser,
  isProfileRepo,
  type Repo,
  type RepoSnapshot,
} from "@/lib/github";
import { ArrowUpRightIcon, ForkIcon, GithubIcon, StarIcon } from "./Icons";
import { ButtonLink, Chip } from "./ui";

type Status = "loading" | "ready" | "error";
type Sort = "updated" | "stars";

const PAGE_SIZE = 9;
const MAX_TOPICS = 4;

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : dateFormat.format(d);
}

function RepoCard({ repo }: { repo: Repo }) {
  const topics = repo.topics.slice(0, MAX_TOPICS);
  const extraTopics = repo.topics.length - topics.length;
  const updated = formatDate(repo.updatedAt);

  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
      <header className="flex items-start justify-between gap-3">
        <h3 className="break-all font-mono text-sm font-semibold text-foreground">{repo.name}</h3>
        <div className="flex shrink-0 gap-1.5">
          {repo.isFork ? (
            <span
              title="This repository is a fork of another project."
              className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-0.5 text-[11px] text-muted"
            >
              <ForkIcon /> Fork
            </span>
          ) : null}
          {repo.isArchived ? (
            <span className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted">
              Archived
            </span>
          ) : null}
        </div>
      </header>

      {repo.description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted">{repo.description}</p>
      ) : null}

      {topics.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Topics">
          {topics.map((topic) => (
            <li key={topic}>
              <Chip>{topic}</Chip>
            </li>
          ))}
          {extraTopics > 0 ? (
            <li>
              <Chip>+{extraTopics}</Chip>
            </li>
          ) : null}
        </ul>
      ) : null}

      <div className="mt-auto pt-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-subtle">
          {repo.language ? (
            <span className="inline-flex items-center gap-1.5 text-muted">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
              {repo.language}
            </span>
          ) : null}
          {repo.stars > 0 ? (
            <span className="inline-flex items-center gap-1" title={`${repo.stars} stars`}>
              <StarIcon />
              {repo.stars}
              <span className="sr-only"> stars</span>
            </span>
          ) : null}
          {updated ? <span>Updated {updated}</span> : null}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <ButtonLink
            href={repo.url}
            external
            icon={<GithubIcon className="text-base" />}
            className="!px-3.5 !py-2 text-xs"
          >
            View Repository
          </ButtonLink>
          {repo.homepage ? (
            <ButtonLink
              href={repo.homepage}
              external
              variant="primary"
              icon={<ArrowUpRightIcon className="text-base" />}
              className="!px-3.5 !py-2 text-xs"
            >
              Live Demo
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function SkeletonGrid() {
  return (
    <ul
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-hidden="true"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <li
          key={i}
          className="h-52 animate-pulse rounded-xl border border-border bg-surface"
        />
      ))}
    </ul>
  );
}

function StateMessage({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      role="status"
      className="rounded-xl border border-dashed border-border-strong bg-surface/50 px-6 py-14 text-center"
    >
      <p className="font-medium text-foreground">{title}</p>
      {children ? <p className="mx-auto mt-2 max-w-md text-sm text-muted">{children}</p> : null}
      {action ? <div className="mt-6 flex justify-center gap-3">{action}</div> : null}
    </div>
  );
}

export function ProjectsExplorer({ snapshot }: { snapshot: RepoSnapshot }) {
  const hasSnapshot = snapshot.repos.length > 0;

  const [status, setStatus] = useState<Status>(hasSnapshot ? "ready" : "loading");
  const [repos, setRepos] = useState<Repo[]>(snapshot.repos);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const [language, setLanguage] = useState("All");
  const [sort, setSort] = useState<Sort>("updated");
  const [includeForks, setIncludeForks] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Fallback: when the build produced no snapshot, ask GitHub from the browser.
  useEffect(() => {
    if (hasSnapshot) return;
    const controller = new AbortController();
    fetchReposFromBrowser(controller.signal)
      .then((result) => {
        setRepos(result);
        setStatus("ready");
      })
      .catch((e: unknown) => {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : "Something went wrong.");
        setStatus("error");
      });
    return () => controller.abort();
  }, [hasSnapshot, attempt]);

  const retry = () => {
    setError(null);
    setStatus("loading");
    setAttempt((n) => n + 1);
  };

  // Empty repositories and the profile README repository are not projects.
  const candidates = useMemo(
    () => repos.filter((r) => !r.isEmpty && !isProfileRepo(r)),
    [repos],
  );
  const forkCount = candidates.filter((r) => r.isFork).length;
  const pool = useMemo(
    () => (includeForks ? candidates : candidates.filter((r) => !r.isFork)),
    [candidates, includeForks],
  );

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of pool) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [pool]);

  // If the chosen language disappears (e.g. forks toggled off), fall back to All.
  const activeLanguage =
    language === "All" || languages.some(([l]) => l === language) ? language : "All";

  const filtered = useMemo(() => {
    const list = pool.filter((r) => activeLanguage === "All" || r.language === activeLanguage);
    return [...list].sort((a, b) =>
      sort === "stars"
        ? b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt)
        : b.updatedAt.localeCompare(a.updatedAt),
    );
  }, [pool, activeLanguage, sort]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  const githubButton = (
    <ButtonLink
      href={profile.github.url}
      external
      icon={<GithubIcon className="text-base" />}
    >
      View All on GitHub
    </ButtonLink>
  );

  if (status === "loading") {
    return (
      <div role="status" aria-live="polite">
        <span className="sr-only">Loading repositories from GitHub…</span>
        <SkeletonGrid />
      </div>
    );
  }

  if (status === "error") {
    return (
      <StateMessage
        title="Couldn't load repositories from GitHub"
        action={
          <>
            <button
              type="button"
              onClick={retry}
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-[#04202a] transition-colors hover:bg-white"
            >
              Try again
            </button>
            {githubButton}
          </>
        }
      >
        {error} You can still browse every repository directly on GitHub.
      </StateMessage>
    );
  }

  if (candidates.length === 0) {
    return (
      <StateMessage title="No public repositories to show yet" action={githubButton}>
        New repositories will appear here automatically after the next site update.
      </StateMessage>
    );
  }

  const pill = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
      active
        ? "border-accent/60 bg-accent/10 text-accent"
        : "border-border text-muted hover:border-border-strong hover:text-foreground"
    }`;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by programming language" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeLanguage === "All"}
            className={pill(activeLanguage === "All")}
            onClick={() => {
              setLanguage("All");
              setVisible(PAGE_SIZE);
            }}
          >
            All <span className="text-subtle">{pool.length}</span>
          </button>
          {languages.map(([lang, count]) => (
            <button
              key={lang}
              type="button"
              aria-pressed={activeLanguage === lang}
              className={pill(activeLanguage === lang)}
              onClick={() => {
                setLanguage(lang);
                setVisible(PAGE_SIZE);
              }}
            >
              {lang} <span className="text-subtle">{count}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          {forkCount > 0 ? (
            <label className="inline-flex cursor-pointer items-center gap-2 text-muted">
              <input
                type="checkbox"
                checked={includeForks}
                onChange={(e) => {
                  setIncludeForks(e.target.checked);
                  setVisible(PAGE_SIZE);
                }}
                className="h-4 w-4 accent-[#22d3ee]"
              />
              Include forks ({forkCount})
            </label>
          ) : null}
          <label className="inline-flex items-center gap-2 text-muted">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
            >
              <option value="updated">Recently updated</option>
              <option value="stars">Most stars</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mb-5 text-xs text-subtle" aria-live="polite">
        Showing {shown.length} of {filtered.length}{" "}
        {filtered.length === 1 ? "repository" : "repositories"}
        {activeLanguage !== "All" ? ` in ${activeLanguage}` : ""}
        {snapshot.fetchedAt ? ` · synced ${formatDate(snapshot.fetchedAt)}` : ""}
        {includeForks ? " · forks are labelled" : ""}
      </p>

      {filtered.length === 0 ? (
        <StateMessage title="No repositories match this filter" />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((repo) => (
            <li key={repo.id}>
              <RepoCard repo={repo} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        {remaining > 0 ? (
          <>
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-lg border border-border-strong bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.07]"
            >
              Show more ({remaining})
            </button>
            <button
              type="button"
              onClick={() => setVisible(filtered.length)}
              className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              Show all
            </button>
          </>
        ) : null}
        {githubButton}
      </div>
    </div>
  );
}
