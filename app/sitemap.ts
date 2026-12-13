import type { MetadataRoute } from "next";
import { listIndexableSlugs } from "@/app/content/studies";
import { SITE_URL } from "@/app/lib/constants";
import { LOCALES, type Locale } from "@/app/lib/i18n/locales";

function localized(path: string): MetadataRoute.Sitemap {
  const languages: Record<Locale | "x-default", string> = {
    pt: `${SITE_URL}/pt${path}`,
    en: `${SITE_URL}/en${path}`,
    "x-default": `${SITE_URL}/pt${path}`,
  };
  return LOCALES.map((lang) => ({
    url: languages[lang],
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/projects",
    "/uses",
    ...listIndexableSlugs().map((slug) => `/projects/${slug}`),
  ];
  return paths.flatMap((path) => localized(path));
}
