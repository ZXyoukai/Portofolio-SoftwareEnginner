import { Suspense } from "react";
import Link from "next/link";
import RepoMetaSlot from "@/app/components/github/RepoMetaSlot";
import { projectPath } from "@/app/lib/i18n/hrefs";
import { cn } from "@/app/lib/utils";
import type { CaseStudy } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

interface ProjectTeaserLinksProps {
  lang: Locale;
  study: CaseStudy;
  projects: Dictionary["projects"];
  common: Dictionary["common"];
  className?: string;
}

export default function ProjectTeaserLinks({
  lang,
  study,
  projects,
  common,
  className,
}: Readonly<ProjectTeaserLinksProps>) {
  const repo = study.repos[0];

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <Link
          href={projectPath(lang, study.id)}
          className="trace-link inline-flex min-h-11 items-center font-medium"
        >
          {projects.ctaCase}
        </Link>
        {repo ? (
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="trace-link inline-flex min-h-11 items-center"
          >
            {projects.ctaCode}
            <span className="sr-only"> {common.opensInNewTab}</span>
          </a>
        ) : null}
        {study.liveUrl ? (
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="trace-link inline-flex min-h-11 items-center"
          >
            {projects.ctaLive}
            <span className="sr-only"> {common.opensInNewTab}</span>
          </a>
        ) : null}
      </div>
      {repo ? (
        <Suspense fallback={null}>
          <RepoMetaSlot
            githubUrl={repo.url}
            lang={lang}
            labels={{
              stars: projects.stars,
              updated: projects.updated,
              language: projects.language,
            }}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
