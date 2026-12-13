import SkillChip from "@/app/components/sections/Skills/SkillChip";
import { cn } from "@/app/lib/utils";
import type { SkillCluster as SkillClusterData } from "@/app/components/sections/Skills/skillEvidence";

interface SkillClusterProps {
  cluster: SkillClusterData;
  headingId: string;
}

export default function SkillCluster({ cluster, headingId }: Readonly<SkillClusterProps>) {
  const labelId = cluster.title ? `${headingId}-${cluster.id}` : undefined;

  return (
    <div className={cn("flex min-w-0 flex-col gap-3", !cluster.title && "sm:col-span-2")}>
      {cluster.title ? (
        <p id={labelId} className="font-medium text-pretty text-fg-base">
          {cluster.title}
        </p>
      ) : null}
      <ul className="flex flex-wrap gap-2" aria-labelledby={labelId}>
        {cluster.chips.map((chip) => (
          <li key={chip.skill} className="max-w-full">
            <SkillChip evidence={chip} />
          </li>
        ))}
      </ul>
    </div>
  );
}
