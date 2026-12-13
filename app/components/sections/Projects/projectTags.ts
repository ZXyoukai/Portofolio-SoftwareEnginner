import type { ProjectTag } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

const TAGS: readonly ProjectTag[] = [
  "api",
  "infrastructure",
  "hackathon",
  "mobile",
  "curriculum",
];

export const PROJECT_FILTERS: readonly ("all" | ProjectTag)[] = [
  "all",
  "api",
  "infrastructure",
  "hackathon",
  "mobile",
  "curriculum",
];

export function isProjectTag(value: string): value is ProjectTag {
  return TAGS.some((tag) => tag === value);
}

/** Unknown or empty `type` falls back to the full archive. */
export function parseProjectType(value: string | string[] | undefined): "all" | ProjectTag {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === undefined || raw.length === 0 || raw === "all") return "all";
  if (isProjectTag(raw)) return raw;
  return "all";
}

export function projectsIndexPath(lang: Locale, tag: "all" | ProjectTag): string {
  if (tag === "all") return `/${lang}/projects`;
  return `/${lang}/projects?type=${tag}`;
}
