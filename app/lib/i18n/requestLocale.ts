import { headers } from "next/headers";
import { DEFAULT_LOCALE, PATHNAME_HEADER, type Locale } from "@/app/lib/i18n/locales";

/** Path wins. Without it, the first Accept-Language tag; `en*` → en, else pt. */
export function localeFromRequest(pathname: string, acceptLanguage: string | null): Locale {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/pt" || pathname.startsWith("/pt/")) return "pt";
  const first = (acceptLanguage ?? "").split(",")[0]?.split(";")[0]?.trim().toLowerCase() ?? "";
  if (first.startsWith("en")) return "en";
  return DEFAULT_LOCALE;
}

export async function requestLocale(): Promise<Locale> {
  try {
    const headerList = await headers();
    return localeFromRequest(
      headerList.get(PATHNAME_HEADER) ?? "",
      headerList.get("accept-language"),
    );
  } catch {
    return DEFAULT_LOCALE;
  }
}
