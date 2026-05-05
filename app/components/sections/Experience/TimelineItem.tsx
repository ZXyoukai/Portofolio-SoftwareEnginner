import { MapPin } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { ExperienceItem } from "@/app/types";

interface TimelineItemProps {
  item: ExperienceItem;
  present: string;
  isLast: boolean;
}

export default function TimelineItem({
  item,
  present,
  isLast,
}: Readonly<TimelineItemProps>) {
  const period = item.current
    ? item.period.replace("Present", present)
    : item.period;

  return (
    <article className="relative flex gap-6 md:gap-8">

      {/* ── Timeline connector ─────────────────────────────────── */}
      <div className="flex flex-col items-center shrink-0">
        {/* Diamond dot — rotate-45 square replaces rounded-full circle */}
        <div
          aria-hidden="true"
          className={cn(
            "w-3 h-3 rotate-45 mt-1.5 shrink-0",
            item.current
              ? "bg-[var(--accent)]"
              : "bg-[var(--bg-subtle)] ring-1 ring-[var(--border-strong)]"
          )}
        />
        {/* Vertical line */}
        {!isLast && (
          <div
            aria-hidden="true"
            className="w-px flex-1 mt-2 bg-[var(--border)] min-h-8"
          />
        )}
      </div>

      {/* ── Content ────────────────────────────────────────────── */}
      <div
        className={cn(
          "flex-1 pb-10",
          isLast && "pb-0"
        )}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
          <div>
            <h3 className="text-base font-semibold text-[var(--fg-base)]">
              {item.role}
            </h3>
            <p className="text-sm font-medium text-[var(--accent)]">
              {item.company}
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
            {/* Period badge — background tint + bottom underline, no box border, no rounding */}
            <span
              className={cn(
                "text-xs font-medium px-2.5 py-0.5",
                item.current
                  ? "bg-[var(--accent-subtle)] text-[var(--accent)] border-b border-[var(--accent)]/50"
                  : "bg-[var(--bg-card)] text-[var(--fg-muted)] border-b border-[var(--border)]"
              )}
            >
              {period}
            </span>
            <span className="flex items-center gap-1 text-xs text-[var(--fg-subtle)]">
              <MapPin size={11} aria-hidden="true" />
              {item.location}
            </span>
          </div>
        </div>

        {/* Bullets */}
        <ul className="flex flex-col gap-2" role="list">
          {item.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-sm text-[var(--fg-muted)] leading-relaxed"
            >
              {/* Square bullet — no rounding */}
              <span
                aria-hidden="true"
                className="mt-1.5 w-1.5 h-1.5 bg-[var(--accent)] shrink-0"
              />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
