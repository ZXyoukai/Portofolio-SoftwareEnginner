import { cn } from "@/app/lib/utils";
import type { DiagramSpec } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

interface ProjectLayersProps {
  lang: Locale;
  diagram: DiagramSpec;
  className?: string;
}

/** The layers of one system, joined by a line. */
export default function ProjectLayers({
  lang,
  diagram,
  className,
}: Readonly<ProjectLayersProps>) {
  return (
    <ul
      aria-label={diagram.alt[lang]}
      className={cn(
        "grid grid-cols-2 gap-x-5 gap-y-7 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none",
        className,
      )}
    >
      {diagram.bars.map((bar) => (
        <li key={bar.label[lang]} className="relative border-t border-border-strong pt-4">
          <span
            aria-hidden="true"
            className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-signal"
          />
          <p className="font-semibold text-fg-base">{bar.label[lang]}</p>
          <p className="mt-0.5 text-sm text-pretty text-fg-muted">{bar.items[lang].join(" · ")}</p>
        </li>
      ))}
    </ul>
  );
}
