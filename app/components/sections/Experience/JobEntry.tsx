import { ChevronDown } from "lucide-react";
import type { ExperienceEntry } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

interface JobEntryProps {
  job: ExperienceEntry;
  lang: Locale;
  detailsLabel: string;
}

export default function JobEntry({ job, lang, detailsLabel }: Readonly<JobEntryProps>) {
  return (
    <li className="grid gap-x-8 gap-y-2 border-t border-border py-8 sm:grid-cols-[11.875rem_minmax(0,1fr)]">
      <p className="text-sm text-pretty text-fg-muted sm:pt-1.5">{job.period[lang]}</p>
      <div className="min-w-0">
        <h3 className="font-display text-heading text-fg-base">{job.company}</h3>
        <p className="mt-0.5 font-medium text-signal">{job.role[lang]}</p>
        <p className="measure mt-3 text-pretty text-fg-base">{job.summary[lang]}</p>
        <details className="group mt-2">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors duration-color ease-standard hover:text-fg-base [&::-webkit-details-marker]:hidden">
            {detailsLabel}
            <span className="sr-only">: {job.company}</span>
            <ChevronDown
              className="size-4 transition-transform duration-fast ease-standard group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ul className="measure mt-2 flex list-disc flex-col gap-2.5 pl-5 text-pretty text-fg-muted marker:text-signal">
            {job.bullets[lang].map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </details>
      </div>
    </li>
  );
}
