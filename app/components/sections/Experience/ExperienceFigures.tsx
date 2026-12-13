import { cn } from "@/app/lib/utils";
import type { ExperienceProps } from "@/app/types/sections";

interface ExperienceFiguresProps
  extends Pick<ExperienceProps, "metrics" | "projectCount" | "technologyCount"> {
  className?: string;
}

interface Figure {
  id: "years" | "projects" | "technologies" | "fixCycle";
  value: string;
  label: string;
}

export default function ExperienceFigures({
  metrics,
  projectCount,
  technologyCount,
  className,
}: Readonly<ExperienceFiguresProps>) {
  const figures: readonly Figure[] = [
    { id: "years", value: metrics.yearsValue, label: metrics.yearsLabel },
    { id: "projects", value: String(projectCount), label: metrics.projectsLabel },
    { id: "technologies", value: String(technologyCount), label: metrics.technologiesLabel },
    { id: "fixCycle", value: metrics.fixCycleValue, label: metrics.fixCycleLabel },
  ];

  return (
    <ul
      aria-label={metrics.ariaLabel}
      className={cn("grid max-w-[24rem] grid-cols-2 gap-x-6 gap-y-6", className)}
    >
      {figures.map((figure) => (
        <li key={figure.id}>
          <span className="block font-display text-heading tabular-nums text-fg-base">
            {figure.value}
          </span>{" "}
          <span className="block text-sm text-pretty text-fg-muted">{figure.label}</span>
        </li>
      ))}
    </ul>
  );
}
