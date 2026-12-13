export const LOCALES = ["pt", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt";

/** Set by proxy.ts so the global 404, which has no route params, can read the path. */
export const PATHNAME_HEADER = "x-pathname";

export function isLocale(value: string): value is Locale {
  return value === "pt" || value === "en";
}

export type SectionId =
  | "hero"
  | "work"
  | "experience"
  | "skills"
  | "path"
  | "contact";
