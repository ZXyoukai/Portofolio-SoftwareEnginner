import type { Locale, SectionId } from "@/app/lib/i18n/locales";

export function localeHome(lang: Locale): string {
  return `/${lang}`;
}

export function localePath(lang: Locale, pathname: string): string {
  if (pathname === "/") return `/${lang}`;
  return `/${lang}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function sectionHref(lang: Locale, id: SectionId, onHome: boolean): string {
  return onHome ? `#${id}` : `/${lang}#${id}`;
}

/** `search` includes "?" and `hash` includes "#" when present (window.location). */
export function switchLocalePath(
  pathname: string,
  search: string,
  hash: string,
  next: Locale,
): string {
  const stripped = pathname.replace(/^\/(pt|en)(?=\/|$)/, "") || "/";
  const path = stripped === "/" ? `/${next}` : `/${next}${stripped}`;
  return `${path}${search}${hash}`;
}

export function projectPath(lang: Locale, slug: string): string {
  return `/${lang}/projects/${slug}`;
}
