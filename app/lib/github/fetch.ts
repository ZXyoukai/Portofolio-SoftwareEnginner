if (typeof window !== "undefined") throw new Error("github fetch is server-only");

import { cache } from "react";

import type { GitHubRepoRef, RepoStats } from "@/app/lib/github/types";

const GITHUB_API = "https://api.github.com";
const REVALIDATE_SECONDS = 3600;
const REQUEST_TIMEOUT_MS = 8000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** `https://github.com/{owner}/{repo}` — anything else, including a live site URL, is ignored. */
function parseGitHubUrl(githubUrl: string): GitHubRepoRef | null {
  let url: URL;
  try {
    url = new URL(githubUrl.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const host = url.hostname.toLowerCase();
  if (host !== "github.com" && host !== "www.github.com") return null;
  const [owner, rawRepo] = url.pathname.split("/").filter(Boolean);
  if (!owner || !rawRepo) return null;
  const repo = rawRepo.replace(/\.git$/i, "");
  if (!repo) return null;
  return { owner, repo };
}

function toRepoStats(value: unknown): RepoStats | null {
  if (!isRecord(value)) return null;
  const name = value.name;
  const stars = value.stargazers_count;
  const language = value.language;
  const updatedAt = value.updated_at;
  if (typeof name !== "string" || name.trim().length === 0) return null;
  if (typeof stars !== "number" || !Number.isInteger(stars) || stars < 0) return null;
  if (language !== null && typeof language !== "string") return null;
  if (typeof updatedAt !== "string" || updatedAt.length === 0) return null;
  return {
    name: name.trim(),
    stars,
    language: language === "" ? null : language,
    updatedAt,
  };
}

function requestHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "domgermano-portfolio",
  };
  const token = process.env.GITHUB_TOKEN;
  if (typeof token === "string" && token.trim().length > 0) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

/**
 * One network read per owner/repo inside a render. The locale is not part of the key.
 * Any failure, including timeout, 404 and a missing token, resolves to null.
 */
const loadByRef = cache(async (owner: string, repo: string): Promise<RepoStats | null> => {
  try {
    const response = await fetch(
      `${GITHUB_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      {
        headers: requestHeaders(),
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      },
    );
    if (!response.ok) return null;
    const payload: unknown = await response.json();
    return toRepoStats(payload);
  } catch {
    return null;
  }
});

/** Public repo stats. A non-GitHub URL, including a live site, resolves to null. */
export async function getRepoStats(githubUrl: string): Promise<RepoStats | null> {
  const ref = parseGitHubUrl(githubUrl);
  if (!ref) return null;
  return loadByRef(ref.owner, ref.repo);
}
