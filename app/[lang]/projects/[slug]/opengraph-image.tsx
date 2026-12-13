import { notFound } from "next/navigation";
import { getStudy, listIndexableSlugs } from "@/app/content/studies";
import { SITE_NAME } from "@/app/lib/constants";
import { ogContentType, ogSize, renderCard } from "@/app/lib/og-card";
import { isLocale, LOCALES, type Locale } from "@/app/lib/i18n/locales";

export const alt = SITE_NAME;
export const size = ogSize;
export const contentType = ogContentType;

export const dynamicParams = false;

/** This route does not run under the layout, so it has to list the languages as well. */
export function generateStaticParams(): Array<{ lang: Locale; slug: string }> {
  return LOCALES.flatMap((lang) => listIndexableSlugs().map((slug) => ({ lang, slug })));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const study = getStudy(slug);
  if (!study) notFound();
  return renderCard(study.caseTitle[lang], study.id);
}
