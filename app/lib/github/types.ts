export type { RepoStats } from "@/app/types/content";

/** Two path segments taken from `https://github.com/{owner}/{repo}`. */
export interface GitHubRepoRef {
  owner: string;
  repo: string;
}
