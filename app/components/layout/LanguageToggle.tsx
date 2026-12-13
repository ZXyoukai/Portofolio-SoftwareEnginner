"use client";

import { useRouter } from "next/navigation";
import { switchLocalePath } from "@/app/lib/i18n/hrefs";
import { useLanguage } from "@/app/lib/i18n/LanguageProvider";
import { LOCALES, type Locale } from "@/app/lib/i18n/locales";
import { cn } from "@/app/lib/utils";

function rememberLocale(next: Locale): void {
  document.cookie = `NEXT_LOCALE=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export default function LanguageToggle() {
  const { lang, t } = useLanguage();
  const router = useRouter();

  const choose = (next: Locale) => {
    if (next === lang) return;
    rememberLocale(next);
    const { pathname, search, hash } = window.location;
    router.push(switchLocalePath(pathname, search, hash, next));
  };

  return (
    <div
      role="group"
      aria-label={t.languageToggle.groupLabel}
      className="inline-flex shrink-0 items-stretch"
    >
      {LOCALES.map((code) => {
        const option = t.languageToggle.options[code];
        const selected = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={selected}
            aria-label={`${option.short} — ${option.name}`}
            onClick={() => choose(code)}
            className={cn(
              "inline-flex h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-medium",
              "transition-colors duration-color ease-standard",
              "focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
              selected
                ? "text-signal underline decoration-2 underline-offset-[6px]"
                : "text-fg-muted hover:bg-bg-press hover:text-fg-base active:text-signal",
            )}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
