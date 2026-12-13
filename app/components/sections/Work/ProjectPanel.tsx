import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Sona from "@/app/components/ui/Sona";
import { projectPath } from "@/app/lib/i18n/hrefs";
import type { CaseStudy } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

interface ProjectPanelProps {
  lang: Locale;
  study: CaseStudy;
  index: number;
}

export default function ProjectPanel({
  lang,
  study,
  index,
}: Readonly<ProjectPanelProps>) {
  return (
    <article className="py-2">
      <Link
        href={projectPath(lang, study.id)}
        aria-labelledby={`work-${study.id}`}
        className="group grid grid-cols-[2ch_minmax(0,1fr)_auto] items-start gap-x-4 px-1 py-4 transition-colors duration-color hover:bg-bg-card md:grid-cols-[3ch_minmax(0,1fr)_minmax(0,1fr)_3.5rem_1.25rem] md:items-center md:gap-x-6 md:px-2"
      >
        <span aria-hidden="true" className="pt-1 font-mono text-xs tabular-nums text-fg-muted md:pt-0">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <h3 id={`work-${study.id}`} className="font-display text-heading underline-offset-4 group-hover:underline">
            {study.title[lang]}
          </h3>
          <p className="mt-1 text-sm text-fg-muted">{study.kindLabel[lang]}</p>
        </div>
        <p className="col-start-2 row-start-2 mt-2 text-sm text-pretty text-fg-muted md:col-start-3 md:row-start-1 md:mt-0">
          {study.card[lang]}
        </p>
        <Sona id={study.id} className="col-start-3 row-start-1 size-10 text-signal md:col-start-4 md:size-12" />
        <ArrowUpRight aria-hidden="true" className="hidden size-4 text-signal md:block" />
      </Link>
    </article>
  );
}
