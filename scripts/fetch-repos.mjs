#!/usr/bin/env node
/**
 * Build-time GitHub sync.
 *
 * Fetches every public repository of the configured user from the GitHub REST API
 * and stores the normalized result in src/data/repos.json, which the site renders.
 *
 * If the API is unavailable or rate-limited, the previous src/data/repos.json is
 * left untouched, so the site always builds with the last successful snapshot.
 * This script never fails the build.
 *
 * Optional env vars:
 *   GITHUB_TOKEN    raises the API rate limit (a token with no scopes is enough)
 *   GITHUB_API_URL  override the API base (used for local testing)
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const USERNAME = "cale295";
const API_BASE = (process.env.GITHUB_API_URL || "https://api.github.com").replace(/\/$/, "");
const OUT_FILE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/data/repos.json",
);
const PER_PAGE = 100;
const MAX_PAGES = 10;

function validHomepage(value) {
  if (!value) return null;
  const trimmed = String(value).trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    return url.hostname.includes(".") ? url.toString() : null;
  } catch {
    return null;
  }
}

function normalize(r) {
  return {
    id: r.id,
    name: r.name,
    description: r.description?.trim() || null,
    url: r.html_url,
    homepage: validHomepage(r.homepage),
    language: r.language ?? null,
    topics: Array.isArray(r.topics) ? r.topics : [],
    stars: r.stargazers_count ?? 0,
    updatedAt: r.pushed_at ?? r.updated_at,
    isFork: Boolean(r.fork),
    isArchived: Boolean(r.archived),
    isEmpty: r.size === 0,
  };
}

async function fetchAll() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${USERNAME}-portfolio-build`,
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const all = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = `${API_BASE}/users/${USERNAME}/repos?sort=updated&per_page=${PER_PAGE}&page=${page}`;
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) {
      throw new Error(`GitHub API responded ${res.status} ${res.statusText} (page ${page})`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch)) throw new Error("Unexpected response shape from GitHub API");
    all.push(...batch);
    if (batch.length < PER_PAGE) break;
  }
  return all.filter((r) => !r.private).map(normalize);
}

async function readExisting() {
  try {
    return JSON.parse(await readFile(OUT_FILE, "utf8"));
  } catch {
    return null;
  }
}

async function main() {
  try {
    const repos = await fetchAll();
    const snapshot = { username: USERNAME, fetchedAt: new Date().toISOString(), repos };
    await writeFile(OUT_FILE, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
    console.log(`[repos] Saved ${repos.length} public repositories for ${USERNAME}.`);
  } catch (error) {
    const existing = await readExisting();
    const kept = existing?.repos?.length ?? 0;
    console.warn(`[repos] Could not refresh from GitHub: ${error.message}`);
    console.warn(
      kept
        ? `[repos] Keeping last snapshot (${kept} repositories, fetched ${existing.fetchedAt}).`
        : "[repos] No previous snapshot exists; the site will fetch from GitHub in the browser instead.",
    );
  }
}

await main();
