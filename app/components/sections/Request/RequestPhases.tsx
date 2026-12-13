import type { RefObject } from "react";
import { PHASE_KEYS, formatMs, type RequestSample } from "@/app/components/sections/Request/requestTiming";
import { cn } from "@/app/lib/utils";
import type { Dictionary } from "@/app/types/dictionary";

interface RequestPhasesProps {
  phases: Dictionary["request"]["phases"];
  sample: RequestSample | null;
  /** Phase under way. Rows up to it show their time. */
  current: number;
  barsRef: RefObject<(HTMLSpanElement | null)[]>;
}

function share(value: number, total: number): string {
  return `${total > 0 ? (value / total) * 100 : 0}%`;
}

/** The same request to scale: each bar starts and ends when the phase really did. */
export default function RequestPhases({ phases, sample, current, barsRef }: Readonly<RequestPhasesProps>) {
  return (
    <ol className="list-none border-t border-border">
      {PHASE_KEYS.map((key, index) => {
        const phase = sample?.phases[index];
        const reached = current >= index;
        return (
          <li
            key={key}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 border-b border-border py-3 lg:grid-cols-[8.5rem_18rem_minmax(0,1fr)_5.5rem]"
          >
            <p
              className={cn(
                "font-semibold transition-colors duration-fast ease-standard",
                current === index ? "text-signal" : "text-fg-base",
              )}
            >
              {phases[key].name}
            </p>
            <p className="text-sm text-pretty text-fg-muted max-lg:col-start-1 max-lg:row-start-2">
              {phases[key].note}
            </p>
            <div className="relative h-2 overflow-hidden rounded-full bg-bg-card max-lg:col-span-2 max-lg:row-start-3">
              {phase && sample && phase.end > phase.start ? (
                <span
                  ref={(node) => {
                    barsRef.current[index] = node;
                  }}
                  aria-hidden="true"
                  className="absolute inset-y-0 min-w-1 origin-left rounded-full bg-signal"
                  style={{
                    transform: "scaleX(0)",
                    left: `min(${share(phase.start, sample.total)}, calc(100% - 0.25rem))`,
                    width: share(phase.end - phase.start, sample.total),
                  }}
                />
              ) : null}
            </div>
            <p className="text-right font-semibold tabular-nums max-lg:col-start-2 max-lg:row-start-1">
              {phase && reached ? formatMs(phase.end - phase.start) : "–"}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
