import Link from "next/link";
import ProjectFilters from "@/app/components/sections/Projects/ProjectFilters";
import ProjectTeaser from "@/app/components/sections/Projects/ProjectTeaser";
import PageHead from "@/app/components/ui/PageHead";
import { projectsIndexPath } from "@/app/components/sections/Projects/projectTags";
import type { ProjectArchiveProps } from "@/app/types/sections";

export default function ProjectArchive({
  lang,
  projects,
  common,
  studies,
  activeTag,
}: Readonly<ProjectArchiveProps>) {
  const visible =
    activeTag === "all" ? studies : studies.filter((study) => study.tags.includes(activeTag));

  return (
    <>
      <PageHead>
        <h1 className="font-display text-title text-fg-base">{projects.indexTitle}</h1>
        <p className="measure mt-4 mb-9 text-lg text-pretty text-fg-muted">{projects.indexLede}</p>
        <ProjectFilters lang={lang} projects={projects} activeTag={activeTag} />
      </PageHead>
      <div className="mx-auto w-full max-w-page px-5 py-12 lg:px-8 lg:pt-16 lg:pb-28">
        {visible.length === 0 ? (
          <div>
            <p className="measure text-fg-muted">{projects.emptyFilter}</p>
            <Link
              href={projectsIndexPath(lang, "all")}
              className="trace-link mt-4 inline-flex min-h-11 items-center"
            >
              {projects.filters.all}
            </Link>
          </div>
        ) : (
          <ul className="list-none border-t border-border">
            {visible.map((study) => (
              <li key={study.id} className="min-w-0 border-b border-border">
                <ProjectTeaser lang={lang} study={study} projects={projects} common={common} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
