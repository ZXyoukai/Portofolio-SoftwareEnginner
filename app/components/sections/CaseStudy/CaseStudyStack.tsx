import Badge from "@/app/components/ui/Badge";
import type { CaseStudy } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

export interface CaseStudyStackProps {
  study: CaseStudy;
  lang: Locale;
}

export default function CaseStudyStack({ study, lang }: Readonly<CaseStudyStackProps>) {
  const legend = study.stackLegend[lang];

  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {study.stack.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
      {legend.length > 0 ? (
        <ul className="measure mt-6 flex flex-col gap-2">
          {legend.map((item) => (
            <li key={item} className="text-sm text-pretty text-fg-muted">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
