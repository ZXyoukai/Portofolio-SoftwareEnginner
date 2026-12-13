import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, PATHNAME_HEADER, type Locale } from "@/app/lib/i18n/locales";

const LOCALE_COOKIE = "NEXT_LOCALE";

function hasLocalePrefix(pathname: string): boolean {
  return (
    pathname === "/pt" ||
    pathname === "/en" ||
    pathname.startsWith("/pt/") ||
    pathname.startsWith("/en/")
  );
}

function continueWithPath(request: NextRequest): NextResponse {
  const headers = new Headers(request.headers);
  headers.set(PATHNAME_HEADER, request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

/** Cookie wins. Otherwise the first Accept-Language tag; `en*` → en, else pt. */
function negotiate(request: NextRequest): Locale {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookie === "pt" || cookie === "en") return cookie;
  const header = request.headers.get("accept-language");
  if (!header) return DEFAULT_LOCALE;
  const first = header.split(",")[0]?.split(";")[0]?.trim().toLowerCase() ?? "";
  if (first.startsWith("en")) return "en";
  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocalePrefix(pathname)) {
    return continueWithPath(request);
  }
  const locale = pathname === "/" ? negotiate(request) : DEFAULT_LOCALE;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/((?!_next|.*\\.).*)"],
};
