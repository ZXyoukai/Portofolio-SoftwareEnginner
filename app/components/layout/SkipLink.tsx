"use client";

import { useLanguage } from "@/app/lib/i18n/LanguageProvider";

export default function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only rounded-full bg-signal-fill font-sans text-sm text-signal-on focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:inline-flex focus:h-11 focus:items-center focus:px-6"
    >
      {t.navbar.skipToContent}
    </a>
  );
}
