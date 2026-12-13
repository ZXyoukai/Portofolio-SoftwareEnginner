import type { ReactNode } from "react";
import ProjectTransition from "@/app/components/sections/Projects/ProjectTransition";
import PageHead from "@/app/components/ui/PageHead";
import Sona from "@/app/components/ui/Sona";
import type { CaseStudy } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

export interface CaseStudyHeaderProps {
  lang: Locale;
  study: CaseStudy;
  projects: Dictionary["projects"];
  actions: ReactNode;
}

export default function CaseStudyHeader({
  lang,
  study,
  projects,
  actions,
}: Readonly<CaseStudyHeaderProps>) {
  const tags = study.tags.map((tag) => projects.filters[tag]).join(" · ");

  return (
    <PageHead className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
      <ProjectTransition name={`project-${study.id}`}>
        <Sona
          id={study.id}
          weight="hero"
          className="h-auto max-h-60 w-44 shrink-0 text-signal sm:w-56 lg:order-2 lg:max-h-[24rem] lg:w-[22rem]"
        />
      </ProjectTransition>
      <div className="min-w-0">
        <p className="text-kicker text-signal">
          {study.kindLabel[lang]}
          {study.period ? <span className="text-fg-muted"> · {study.period[lang]}</span> : null}
        </p>
        <h1 className="mt-3 max-w-[20em] font-display text-title text-balance text-fg-base">
          {study.caseTitle[lang]}
        </h1>
        <p className="measure mt-5 text-lg text-pretty text-fg-muted">{study.card[lang]}</p>
        <p className="mt-3 text-sm text-fg-muted">{tags}</p>
        <div className="mt-8">{actions}</div>
      </div>
    </PageHead>
  );
}
