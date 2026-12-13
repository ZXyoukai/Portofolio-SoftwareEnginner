import SkillGroup from "@/app/components/sections/Skills/SkillGroup";
import { evidenceForGroup } from "@/app/components/sections/Skills/skillEvidence";
import { getArchiveStudies } from "@/app/content/studies";
import type { SkillGroupData } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

interface UsesListProps {
  lang: Locale;
  groups: readonly SkillGroupData[];
  copy: Dictionary["skills"];
}

export default function UsesList({ lang, groups, copy }: Readonly<UsesListProps>) {
  const studies = getArchiveStudies();
  const visible = groups.filter((group) => group.id === "work" || group.id === "curriculum");

  return (
    <div className="mt-12 flex flex-col">
      {visible.map((group) => (
        <SkillGroup
          key={group.id}
          headingId={`uses-${group.id}`}
          title={copy.groups[group.id]}
          note={copy.groupNotes[group.id]}
          chips={evidenceForGroup(group, studies, lang)}
          as="h2"
        />
      ))}
    </div>
  );
}
