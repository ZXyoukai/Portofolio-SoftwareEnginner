import type { CaseStudy } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

export interface CaseStudyCodeProps {
  study: CaseStudy;
  lang: Locale;
  common: Dictionary["common"];
}

export default function CaseStudyCode({ study, lang, common }: Readonly<CaseStudyCodeProps>) {
  const note = study.repoNote ? study.repoNote[lang] : null;

  return (
    <div>
      {study.repos.length > 0 ? (
        <ul className="measure flex flex-col gap-1">
          {study.repos.map((repo) => (
            <li key={repo.url} className="min-w-0">
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="trace-link inline-flex min-h-11 items-center break-words"
              >
                {repo.name}
                <span className="sr-only"> {common.opensInNewTab}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {note ? <p className="measure mt-4 text-sm text-fg-muted">{note}</p> : null}
    </div>
  );
}
