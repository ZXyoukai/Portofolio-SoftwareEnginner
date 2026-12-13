import SkillCluster from "@/app/components/sections/Skills/SkillCluster";
import {
  clusterEvidence,
  type SkillEvidence,
} from "@/app/components/sections/Skills/skillEvidence";

interface SkillGroupProps {
  headingId: string;
  title: string;
  note: string;
  chips: readonly SkillEvidence[];
  as: "h2" | "h3";
}

/** Skills that a public project proves sit under that project. The rest close the group. */
export default function SkillGroup({
  headingId,
  title,
  note,
  chips,
  as: Heading,
}: Readonly<SkillGroupProps>) {
  return (
    <div className="grid gap-x-16 gap-y-6 border-t border-border py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="min-w-0">
        <Heading id={headingId} className="font-display text-heading text-fg-base">
          {title}
        </Heading>
        <p className="mt-2 text-sm text-pretty text-fg-muted">{note}</p>
      </div>
      <div className="grid min-w-0 gap-x-8 gap-y-7 sm:grid-cols-2">
        {clusterEvidence(chips).map((cluster) => (
          <SkillCluster key={cluster.id} cluster={cluster} headingId={headingId} />
        ))}
      </div>
    </div>
  );
}
