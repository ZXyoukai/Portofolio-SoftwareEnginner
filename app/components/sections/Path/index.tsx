import PathEducation from "@/app/components/sections/Path/PathEducation";
import PathPortrait from "@/app/components/sections/Path/PathPortrait";
import TraceSection from "@/app/components/ui/TraceSection";
import { LINKEDIN_URL } from "@/app/lib/constants";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import type { CaseStudy } from "@/app/types/content";
import type { PathProps } from "@/app/types/sections";

const CURRICULUM_IDS = ["inception", "webserv", "born2beroot", "netpractice"] as const;

function curriculumStudies(studies: readonly CaseStudy[]): readonly CaseStudy[] {
  return CURRICULUM_IDS.flatMap((id) => {
    const study = studies.find(
      (item) => item.id === id && item.tags.includes("curriculum"),
    );
    return study ? [study] : [];
  });
}

export default async function Path({ lang, path, studies }: Readonly<PathProps>) {
  const { common } = await getDictionary(lang);
  const curriculum = curriculumStudies(studies);

  return (
    <TraceSection id="path" titled label={path.title}>
      <div className="grid items-start gap-10 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
        <div>
          <PathPortrait
            alt={path.photoAlt}
            caption={path.photoCaption}
            linkedinLabel={path.linkedin}
            linkedinHref={LINKEDIN_URL}
            newTabLabel={common.opensInNewTab}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-8">
          {path.paragraphs.map((paragraph) => (
            <p key={paragraph} className="measure text-pretty text-fg-base">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
      <div className="mt-12 lg:mt-16">
        <PathEducation lang={lang} path={path} curriculum={curriculum} />
      </div>
    </TraceSection>
  );
}
