import { ChevronDown } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { ArchDiagram, Lang } from "@/app/types";

interface DiagramCardProps {
  diagram: ArchDiagram;
  lang: Lang;
}

export default function DiagramCard({
  diagram,
  lang,
}: Readonly<DiagramCardProps>) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-2xl overflow-hidden",
        "bg-[var(--bg-base)] border border-[var(--border)]",
        "hover:border-[var(--accent)]/40 hover:shadow-xl hover:shadow-[var(--accent)]/5",
        "transition-all duration-300"
      )}
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="px-6 pt-6 pb-4 border-b border-[var(--border)]">
        <h3 className="text-base font-bold text-[var(--fg-base)]">
          {diagram.title[lang]}
        </h3>
        <p className="mt-1.5 text-sm text-[var(--fg-muted)] leading-relaxed">
          {diagram.description[lang]}
        </p>
      </div>

      {/* ── Layers diagram ─────────────────────────────────────── */}
      <div
        role="img"
        aria-label={`${diagram.title[lang]} architecture diagram`}
        className="flex flex-col items-center gap-1 px-6 py-5"
      >
        {diagram.layers.map((layer, idx) => (
          <div key={layer.label} className="w-full flex flex-col items-center">
            {/* Layer block */}
            <div
              className={cn(
                "w-full rounded-xl border px-4 py-3",
                "flex flex-col gap-1",
                layer.color
              )}
            >
              {/* Layer label */}
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                {layer.label}
              </span>

              {/* Items */}
              <div className="flex flex-wrap gap-1.5 mt-1">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className={cn(
                      "text-xs font-mono px-2 py-0.5 rounded-md",
                      "bg-black/10 dark:bg-white/10"
                    )}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Arrow connector */}
            {idx < diagram.layers.length - 1 && (
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="text-[var(--fg-subtle)] my-1"
              />
            )}
          </div>
        ))}
      </div>
    </article>
  );
}
