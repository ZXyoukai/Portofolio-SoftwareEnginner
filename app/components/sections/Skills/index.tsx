import SkillGroup from "@/app/components/sections/Skills/SkillGroup";
import { evidenceForGroup } from "@/app/components/sections/Skills/skillEvidence";
import TraceSection from "@/app/components/ui/TraceSection";
import { getArchiveStudies } from "@/app/content/studies";
import type { SkillsProps } from "@/app/types/sections";

export default function Skills({ lang, copy, groups }: Readonly<SkillsProps>) {
  const studies = getArchiveStudies();

  return (
    <TraceSection id="skills" titled label={copy.title}>
      <p className="measure -mt-6 text-lg text-pretty text-fg-muted">{copy.subtitle}</p>
      <div className="mt-10 flex flex-col">
        {groups.map((group) => (
          <SkillGroup
            key={group.id}
            headingId={`skills-${group.id}`}
            title={copy.groups[group.id]}
            note={copy.groupNotes[group.id]}
            chips={evidenceForGroup(group, studies, lang)}
            as="h3"
          />
        ))}
      </div>
    </TraceSection>
  );
}
