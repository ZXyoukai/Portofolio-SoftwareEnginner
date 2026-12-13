import type { ReactNode } from "react";
import Link from "next/link";
import Sona from "@/app/components/ui/Sona";
import { projectPath } from "@/app/lib/i18n/hrefs";
import type { CaseStudy } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

export interface CaseStudyNextProps {
  lang: Locale;
  studies: readonly CaseStudy[];
  title: string;
  actions: ReactNode;
}

export default function CaseStudyNext({
  lang,
  studies,
  title,
  actions,
}: Readonly<CaseStudyNextProps>) {
  return (
    <section aria-labelledby="case-next" className="border-t border-border pt-10 lg:pt-14">
      {actions}
      <h2 id="case-next" className="mt-16 font-display text-title text-fg-base">
        {title}
      </h2>
      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {studies.map((study) => (
          <li key={study.id} className="min-w-0">
            <article className="trace-card group relative flex h-full items-start gap-6">
              <Sona id={study.id} className="h-20 w-20 shrink-0 text-signal sm:h-28 sm:w-28" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-signal">{study.kindLabel[lang]}</p>
                <h3 className="mt-1 font-display text-heading text-fg-base transition-colors duration-color ease-standard group-hover:text-signal">
                  <Link
                    href={projectPath(lang, study.id)}
                    className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-signal"
                  >
                    {study.title[lang]}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-pretty text-fg-muted">{study.card[lang]}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
