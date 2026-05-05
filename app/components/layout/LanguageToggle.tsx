"use client";

import { useLanguage } from "@/app/hooks/useLanguage";
import { cn } from "@/app/lib/utils";
import type { Lang } from "@/app/types";

const LANGS: { value: Lang; label: string }[] = [
  { value: "pt", label: "PT" },
  { value: "en", label: "EN" },
];

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="flex items-center gap-1 rounded-lg p-1 bg-[var(--bg-card)]"
    >
      {LANGS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => setLang(value)}
          aria-pressed={lang === value}
          aria-label={`Switch language to ${label}`}
          className={cn(
            "px-2.5 py-1 rounded-md text-xs font-semibold transition-colors duration-200",
            lang === value
              ? "bg-[var(--accent)] text-white"
              : "text-[var(--fg-muted)] hover:text-[var(--fg-base)] hover:bg-[var(--bg-subtle)]"
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
