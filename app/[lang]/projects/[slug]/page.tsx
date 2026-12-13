import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/app/components/sections/CaseStudy";
import { relatedStudies } from "@/app/components/sections/CaseStudy/relatedStudies";
import { getArchiveStudies, getStudy, listIndexableSlugs } from "@/app/content/studies";
import { SITE_NAME } from "@/app/lib/constants";
import { HAS_CV } from "@/app/lib/cv.server";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import { isLocale } from "@/app/lib/i18n/locales";
import { caseStudyJsonLd, serializeJsonLd } from "@/app/lib/jsonLd";
import type { CaseStudyViewProps } from "@/app/types/sections";

interface ProjectPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { lang: string };
}): Array<{ slug: string }> {
  if (!isLocale(params.lang)) return [];
  return listIndexableSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Readonly<ProjectPageProps>): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const study = getStudy(slug);
  if (!study) return {};
  const path = `/${lang}/projects/${slug}`;
  const title = study.caseTitle[lang];
  const description = study.metaDescription[lang];
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        pt: `/pt/projects/${slug}`,
        en: `/en/projects/${slug}`,
        "x-default": `/pt/projects/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "article",
      locale: lang === "pt" ? "pt_AO" : "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ProjectPage({ params }: Readonly<ProjectPageProps>) {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const study = getStudy(slug);
  if (!study) notFound();
  const dict = await getDictionary(lang);
  const jsonLd = caseStudyJsonLd({
    name: study.caseTitle[lang],
    description: study.metaDescription[lang],
    codeRepository: study.repos[0]?.url ?? null,
    authorName: SITE_NAME,
  });
  const viewProps = {
    lang,
    chrome: dict.caseStudy,
    projects: dict.projects,
    contact: dict.contact,
    common: dict.common,
    study,
    next: relatedStudies(getArchiveStudies(), study),
    showCv: HAS_CV,
  } satisfies CaseStudyViewProps;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <main id="main-content">
        <CaseStudyView {...viewProps} />
      </main>
    </>
  );
}
