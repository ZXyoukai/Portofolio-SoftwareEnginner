import { cn } from "@/app/lib/utils";
import type { ArchLayer } from "@/app/types";
import { ChevronDown } from "lucide-react";

interface ProjectArchDiagramProps {
  layers: ArchLayer[];
  label: string;
}

export default function ProjectArchDiagram({
  layers,
  label,
}: Readonly<ProjectArchDiagramProps>) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex flex-col items-center gap-1 w-full py-4 px-3"
    >
      {layers.map((layer, idx) => (
        <div key={layer.label} className="w-full flex flex-col items-center">
          {/* Layer block */}
          <div
            className={cn(
              "w-full rounded-lg border px-3 py-2",
              "flex flex-col gap-0.5",
              layer.color
            )}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">
              {layer.label}
            </span>
            <div className="flex flex-wrap gap-1 mt-0.5">
              {layer.items.map((item) => (
                <span
                  key={item}
                  className="text-[10px] font-mono bg-black/10 dark:bg-white/10 rounded px-1.5 py-0.5"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Arrow between layers */}
          {idx < layers.length - 1 && (
            <ChevronDown
              size={14}
              aria-hidden="true"
              className="text-[var(--fg-subtle)] my-0.5"
            />
          )}
        </div>
      ))}
    </div>
  );
}
