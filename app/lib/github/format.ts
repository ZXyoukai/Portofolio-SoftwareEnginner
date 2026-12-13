import type { Locale } from "@/app/types/locale";

function intlLocale(lang: Locale): "pt-PT" | "en-GB" {
  return lang === "pt" ? "pt-PT" : "en-GB";
}

/**
 * Calendar day in UTC so the server HTML and a later client format match.
 * An unusable timestamp returns an empty string; the line then omits the date.
 */
export function formatRepoDate(iso: string, lang: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return new Intl.DateTimeFormat(intlLocale(lang), {
      timeZone: "UTC",
      dateStyle: "medium",
    }).format(date);
  } catch {
    return "";
  }
}

/** Locale digits for a star count. The caller hides the row when the count is 0. */
export function formatStarCount(stars: number, lang: Locale): string {
  if (!Number.isFinite(stars)) return "";
  return new Intl.NumberFormat(intlLocale(lang)).format(stars);
}
