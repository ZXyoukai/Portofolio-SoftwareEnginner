import Link from "next/link";
import PathRow from "@/app/components/sections/Path/PathRow";
import Sona from "@/app/components/ui/Sona";
import { projectPath } from "@/app/lib/i18n/hrefs";
import type { CaseStudy } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

export interface PathEducationProps {
  lang: Locale;
  path: Dictionary["path"];
  curriculum: readonly CaseStudy[];
}

export default function PathEducation({ lang, path, curriculum }: Readonly<PathEducationProps>) {
  return (
    <div className="border-b border-border">
      <PathRow id="curriculum" title={path.curriculumTitle}>
        <p className="measure text-pretty">{path.school42}</p>
        <ul aria-labelledby="path-curriculum" className="mt-5 grid gap-3 sm:grid-cols-2">
          {curriculum.map((study) => (
            <li key={study.id}>
              <Link
                href={projectPath(lang, study.id)}
                className="flex min-h-[3.75rem] items-center gap-4 rounded-md border border-border-strong px-4 py-2 font-medium transition-colors duration-color ease-standard hover:border-signal hover:text-signal"
              >
                <Sona id={study.id} weight="icon" className="size-9 shrink-0 text-signal" />
                {study.title[lang]}
              </Link>
            </li>
          ))}
        </ul>
      </PathRow>
      <PathRow id="training" title={path.isc2Title}>
        <p className="measure text-pretty">{path.oscarRibas}</p>
        <p className="measure mt-3 text-pretty">{path.isc2}</p>
      </PathRow>
      <PathRow id="languages" title={path.languagesLabel}>
        <p className="measure text-pretty">{path.languages}</p>
        <p className="measure mt-3 text-pretty text-fg-muted">{path.linux}</p>
      </PathRow>
      <PathRow id="soft-skills" title={path.softSkillsTitle}>
        <ul
          aria-labelledby="path-soft-skills"
          className="grid list-disc gap-x-8 gap-y-2 pl-5 marker:text-signal sm:grid-cols-2"
        >
          {path.softSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </PathRow>
    </div>
  );
}
