import CaseStudyActions from "@/app/components/sections/CaseStudy/CaseStudyActions";
import CaseStudyCode from "@/app/components/sections/CaseStudy/CaseStudyCode";
import CaseStudyHeader from "@/app/components/sections/CaseStudy/CaseStudyHeader";
import CaseStudyNext from "@/app/components/sections/CaseStudy/CaseStudyNext";
import CaseStudySection from "@/app/components/sections/CaseStudy/CaseStudySection";
import CaseStudyStack from "@/app/components/sections/CaseStudy/CaseStudyStack";
import ProjectLayers from "@/app/components/sections/Projects/ProjectLayers";
import type { CaseStudyViewProps } from "@/app/types/sections";

export default function CaseStudyView({
  lang,
  chrome,
  projects,
  contact,
  common,
  study,
  next,
}: Readonly<CaseStudyViewProps>) {
  const showCode = study.repos.length > 0 || study.repoNote !== null;
  const actions = (
    <CaseStudyActions
      lang={lang}
      study={study}
      projects={projects}
      contact={contact}
      common={common}
      chrome={chrome}
    />
  );

  return (
    <>
      <CaseStudyHeader lang={lang} study={study} projects={projects} actions={actions} />
      <div className="mx-auto w-full max-w-page px-5 pb-20 lg:px-8 lg:pb-28 [&>section:first-child]:border-t-0">
        <CaseStudySection id="context" title={chrome.context}>
          <p className="measure text-lg text-pretty text-fg-base">{study.context[lang]}</p>
        </CaseStudySection>
        <CaseStudySection id="problem" title={chrome.problem}>
          <p className="measure font-display text-heading text-pretty text-fg-base">
            {study.problem[lang]}
          </p>
        </CaseStudySection>
        <CaseStudySection id="built" title={chrome.built}>
          <p className="measure text-lg text-pretty text-fg-base">{study.built[lang]}</p>
        </CaseStudySection>
        <CaseStudySection id="constraints" title={chrome.constraints}>
          <ul className="measure flex list-disc flex-col gap-3 pl-5 text-pretty text-fg-base marker:text-signal">
            {study.constraints[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>
        {study.diagram ? (
          <CaseStudySection id="diagram" title={chrome.diagram}>
            <ProjectLayers lang={lang} diagram={study.diagram} className="pt-2" />
          </CaseStudySection>
        ) : null}
        <CaseStudySection id="stack" title={chrome.stack}>
          <CaseStudyStack study={study} lang={lang} />
        </CaseStudySection>
        <CaseStudySection id="result" title={chrome.result}>
          <p className="measure text-lg text-pretty text-fg-base">{study.result[lang]}</p>
        </CaseStudySection>
        {showCode ? (
          <CaseStudySection id="code" title={chrome.code}>
            <CaseStudyCode study={study} lang={lang} common={common} />
          </CaseStudySection>
        ) : null}
        <CaseStudyNext lang={lang} studies={next} title={chrome.next} actions={actions} />
      </div>
    </>
  );
}
