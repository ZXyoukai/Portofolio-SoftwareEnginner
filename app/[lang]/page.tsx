import { notFound } from "next/navigation";
import Contact from "@/app/components/sections/Contact";
import Experience from "@/app/components/sections/Experience";
import Hero from "@/app/components/sections/Hero";
import Path from "@/app/components/sections/Path";
import Request from "@/app/components/sections/Request";
import Skills from "@/app/components/sections/Skills";
import Work from "@/app/components/sections/Work";
import { experience as jobs } from "@/app/content/experience";
import { countTechnologies, skillGroups } from "@/app/content/skills";
import { getArchiveStudies } from "@/app/content/studies";
import { HAS_CV } from "@/app/lib/cv.server";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import { isLocale } from "@/app/lib/i18n/locales";
import type {
  ContactProps,
  ExperienceProps,
  HeroProps,
  PathProps,
  RequestProps,
  SkillsProps,
  WorkProps,
} from "@/app/types/sections";

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export default async function HomePage({ params }: Readonly<HomePageProps>) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const dict = await getDictionary(lang);
  const studies = getArchiveStudies();

  const heroProps = {
    lang,
    hero: dict.hero,
    common: dict.common,
    showCv: HAS_CV,
  } satisfies HeroProps;
  const workProps = {
    lang,
    work: dict.work,
    projects: dict.projects,
    studies,
  } satisfies WorkProps;
  const requestProps = { request: dict.request } satisfies RequestProps;
  const experienceProps = {
    lang,
    copy: dict.experience,
    jobs,
    metrics: dict.metrics,
    projectCount: studies.length,
    technologyCount: countTechnologies(),
  } satisfies ExperienceProps;
  const skillsProps = {
    lang,
    copy: dict.skills,
    groups: skillGroups,
  } satisfies SkillsProps;
  const pathProps = { lang, path: dict.path, studies } satisfies PathProps;
  const contactProps = {
    lang,
    contact: dict.contact,
    common: dict.common,
  } satisfies ContactProps;

  return (
    <main id="main-content">
      <Hero {...heroProps} />
      <Work {...workProps} />
      <Request key={lang} {...requestProps} />
      <Experience {...experienceProps} />
      <Skills {...skillsProps} />
      <Path {...pathProps} />
      <Contact {...contactProps} />
    </main>
  );
}
