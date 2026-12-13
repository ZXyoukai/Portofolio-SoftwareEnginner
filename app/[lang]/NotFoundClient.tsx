"use client";

import NotFoundView from "@/app/lib/i18n/NotFoundView";
import { useLanguage } from "@/app/lib/i18n/LanguageProvider";
import { localeHome, sectionHref } from "@/app/lib/i18n/hrefs";

export default function NotFoundClient() {
  const { lang, t } = useLanguage();
  const home = localeHome(lang);
  return (
    <NotFoundView
      codeLabel={t.notFound.codeLabel}
      title={t.notFound.title}
      body={t.notFound.body}
      ctaHome={t.notFound.ctaHome}
      ctaWork={t.notFound.ctaWork}
      ctaContact={t.notFound.ctaContact}
      homeHref={home}
      workHref={sectionHref(lang, "work", false)}
      contactHref={sectionHref(lang, "contact", false)}
    />
  );
}
