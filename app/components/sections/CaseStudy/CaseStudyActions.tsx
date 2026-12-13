import Button from "@/app/components/ui/Button";
import { EMAIL } from "@/app/lib/constants";
import type { CaseStudy } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

export interface CaseStudyActionsProps {
  lang: Locale;
  study: CaseStudy;
  projects: Dictionary["projects"];
  contact: Dictionary["contact"];
  common: Dictionary["common"];
  chrome: Dictionary["caseStudy"];
}

export default function CaseStudyActions({
  lang,
  study,
  projects,
  contact,
  common,
  chrome,
}: Readonly<CaseStudyActionsProps>) {
  const repo = study.repos[0];
  const subject = chrome.contactAbout.replaceAll("{title}", study.title[lang]);
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {repo ? (
        <Button href={repo.url} target="_blank" rel="noopener noreferrer" size="lg">
          {projects.ctaCode}
          <span className="sr-only"> {common.opensInNewTab}</span>
        </Button>
      ) : (
        <Button href={mailto} size="lg">
          {contact.title}
        </Button>
      )}
      {repo ? (
        <Button href={mailto} variant="secondary" size="lg">
          {contact.title}
        </Button>
      ) : null}
      {study.liveUrl ? (
        <Button
          href={study.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="lg"
        >
          {projects.ctaLive}
          <span className="sr-only"> {common.opensInNewTab}</span>
        </Button>
      ) : null}
    </div>
  );
}
