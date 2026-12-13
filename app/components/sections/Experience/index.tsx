import ExperienceFigures from "@/app/components/sections/Experience/ExperienceFigures";
import JobEntry from "@/app/components/sections/Experience/JobEntry";
import SectionHeader from "@/app/components/ui/SectionHeader";
import TraceSection from "@/app/components/ui/TraceSection";
import type { ExperienceProps } from "@/app/types/sections";

export default function Experience({
  lang,
  copy,
  jobs,
  metrics,
  projectCount,
  technologyCount,
}: Readonly<ExperienceProps>) {
  return (
    <TraceSection id="experience" label={copy.title}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <SectionHeader title={copy.title} className="mb-4" />
          <p className="max-w-[24em] text-lg text-pretty text-fg-muted">{copy.subtitle}</p>
          <ExperienceFigures
            metrics={metrics}
            projectCount={projectCount}
            technologyCount={technologyCount}
            className="mt-9"
          />
        </div>
        <ol className="border-b border-border">
          {jobs.map((job) => (
            <JobEntry key={job.id} job={job} lang={lang} detailsLabel={copy.details} />
          ))}
        </ol>
      </div>
    </TraceSection>
  );
}
