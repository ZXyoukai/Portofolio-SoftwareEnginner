import type { GitHubRepo } from "@/app/types";

const GITHUB_API = "https://api.github.com";

/** Fetch a single public repository */
export async function getRepo(
  owner: string,
  repo: string
): Promise<GitHubRepo | null> {
  if (!owner || !repo) return null;

  try {
    const res = await fetch(`${GITHUB_API}/repos/${owner}/${repo}`, {
      next: { revalidate: 3600 }, // cache for 1 hour
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as GitHubRepo;
  } catch {
    return null;
  }
}

/** Fetch all public repos for a user (sorted by updated_at) */
export async function getRepos(username: string): Promise<GitHubRepo[]> {
  if (!username) return [];

  try {
    const res = await fetch(
      `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=20`,
      {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }
    );
    if (!res.ok) return [];
    return (await res.json()) as GitHubRepo[];
  } catch {
    return [];
  }
}

/** Extract stars from a nullable GitHubRepo */
export function getStars(repo: GitHubRepo | null): number {
  return repo?.stargazers_count ?? 0;
}
