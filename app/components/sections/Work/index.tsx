import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProjectPanel from "@/app/components/sections/Work/ProjectPanel";
import TraceSection from "@/app/components/ui/TraceSection";
import { localePath } from "@/app/lib/i18n/hrefs";
import type { WorkProps } from "@/app/types/sections";

export default function Work({ lang, work, projects, studies }: Readonly<WorkProps>) {
  return (
    <TraceSection id="work" titled label={work.title} className="border-t border-border">
      <p className="measure -mt-6 mb-9 text-lg text-pretty text-fg-muted">{work.lede}</p>
      <ol aria-label={work.listLabel} className="list-none border-t border-border">
        {studies.map((study, index) => (
          <li key={study.id} className="border-b border-border">
            <ProjectPanel lang={lang} study={study} index={index} />
          </li>
        ))}
      </ol>
      <Link href={localePath(lang, "/projects")} className="trace-link mt-6 inline-flex min-h-11 items-center gap-2 font-semibold">
        {projects.archiveTitle}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </TraceSection>
  );
}
