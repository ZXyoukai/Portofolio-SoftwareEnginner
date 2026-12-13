import Link from "next/link";
import ProjectTeaserLinks from "@/app/components/sections/Projects/ProjectTeaserLinks";
import ProjectTransition from "@/app/components/sections/Projects/ProjectTransition";
import Sona from "@/app/components/ui/Sona";
import { projectPath } from "@/app/lib/i18n/hrefs";
import type { CaseStudy } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

export interface ProjectTeaserProps {
  lang: Locale;
  study: CaseStudy;
  projects: Dictionary["projects"];
  common: Dictionary["common"];
}

export default function ProjectTeaser({
  lang,
  study,
  projects,
  common,
}: Readonly<ProjectTeaserProps>) {
  return (
    <article className="grid items-center gap-x-6 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_8rem] sm:gap-x-12 sm:py-8">
      <div className="min-w-0">
        <p className="text-sm font-medium text-fg-muted">{study.kindLabel[lang]}</p>
        <h2 className="mt-1 font-display text-heading text-fg-base">
          <Link
            href={projectPath(lang, study.id)}
            className="transition-colors duration-color ease-standard hover:text-signal"
          >
            {study.title[lang]}
          </Link>
        </h2>
        <p className="measure mt-2 text-pretty text-fg-muted">{study.card[lang]}</p>
        <ProjectTeaserLinks
          lang={lang}
          study={study}
          projects={projects}
          common={common}
          className="pt-4"
        />
      </div>
      <ProjectTransition name={`project-${study.id}`}>
        <Sona id={study.id} className="size-16 text-signal sm:size-24" />
      </ProjectTransition>
    </article>
  );
}
