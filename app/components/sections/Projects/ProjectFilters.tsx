import Link from "next/link";
import { PROJECT_FILTERS, projectsIndexPath } from "@/app/components/sections/Projects/projectTags";
import { cn } from "@/app/lib/utils";
import type { ProjectTag } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

export interface ProjectFiltersProps {
  lang: Locale;
  projects: Dictionary["projects"];
  activeTag: ProjectTag | "all";
}

export default function ProjectFilters({
  lang,
  projects,
  activeTag,
}: Readonly<ProjectFiltersProps>) {
  return (
    <nav aria-label={projects.filterLabel}>
      <ul className="flex flex-wrap gap-2">
        {PROJECT_FILTERS.map((tag) => {
          const current = activeTag === tag;
          return (
            <li key={tag}>
              <Link
                href={projectsIndexPath(lang, tag)}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium",
                  "transition-colors duration-color ease-standard",
                  current
                    ? "border-signal-fill bg-signal-fill text-signal-on"
                    : "border-border-strong text-fg-base hover:border-signal hover:text-signal",
                )}
              >
                {projects.filters[tag]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
