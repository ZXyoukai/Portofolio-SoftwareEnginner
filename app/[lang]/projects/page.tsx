import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectArchive from "@/app/components/sections/Projects/ProjectArchive";
import { parseProjectType } from "@/app/components/sections/Projects/projectTags";
import { getArchiveStudies } from "@/app/content/studies";
import { SITE_NAME } from "@/app/lib/constants";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import { isLocale } from "@/app/lib/i18n/locales";
import type { ProjectArchiveProps } from "@/app/types/sections";

interface ProjectsIndexProps {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ type?: string | string[] }>;
}

export async function generateMetadata({
  params,
}: Readonly<Pick<ProjectsIndexProps, "params">>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const path = `/${lang}/projects`;
  return {
    title: { absolute: dict.projects.indexTitle },
    description: dict.projects.indexLede,
    alternates: {
      canonical: path,
      languages: {
        pt: "/pt/projects",
        en: "/en/projects",
        "x-default": "/pt/projects",
      },
    },
    openGraph: {
      title: dict.projects.indexTitle,
      description: dict.projects.indexLede,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: lang === "pt" ? "pt_AO" : "en_GB",
      images: [`/${lang}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.projects.indexTitle,
      description: dict.projects.indexLede,
    },
  };
}

export default async function ProjectsIndexPage({
  params,
  searchParams,
}: Readonly<ProjectsIndexProps>) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const { type } = await searchParams;
  const dict = await getDictionary(lang);
  const archiveProps = {
    lang,
    projects: dict.projects,
    common: dict.common,
    studies: getArchiveStudies(),
    activeTag: parseProjectType(type),
  } satisfies ProjectArchiveProps;

  return (
    <main id="main-content">
      <ProjectArchive {...archiveProps} />
    </main>
  );
}
