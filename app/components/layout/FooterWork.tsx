import { projectPath } from "@/app/lib/i18n/hrefs";
import type { Locale } from "@/app/lib/i18n/locales";
import type { CaseStudy } from "@/app/types/content";

interface FooterWorkProps {
  title: string;
  /** Accessible name; must differ from the #work section landmark */
  navLabel: string;
  lang: Locale;
  studies: readonly CaseStudy[];
}

export default function FooterWork({ title, navLabel, lang, studies }: Readonly<FooterWorkProps>) {
  return (
    <nav aria-label={navLabel}>
      <p className="font-medium text-fg-base">{title}</p>
      <ul className="mt-4 flex flex-col">
        {studies.map((study) => (
          <li key={study.id}>
            <a
              href={projectPath(lang, study.id)}
              className="group flex min-h-11 flex-col justify-center py-1"
            >
              <span className="text-fg-base transition-colors duration-color ease-standard group-hover:text-signal">
                {study.title[lang]}
              </span>
              <span className="text-sm text-fg-muted">{study.kindLabel[lang]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
