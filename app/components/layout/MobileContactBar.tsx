"use client";

import { buttonClasses } from "@/app/components/ui/Button";
import { useContactInView } from "@/app/components/layout/useContactInView";
import { sectionHref } from "@/app/lib/i18n/hrefs";
import { useLanguage } from "@/app/lib/i18n/LanguageProvider";

export default function MobileContactBar() {
  const { lang, t } = useLanguage();
  const contactVisible = useContactInView();
  if (contactVisible) return null;

  return (
    <nav
      aria-label={t.mobileBar.contact}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-bg-base px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <a
        href={sectionHref(lang, "contact", false)}
        className={buttonClasses("primary", "md", "w-full")}
      >
        {t.mobileBar.contact}
      </a>
    </nav>
  );
}
