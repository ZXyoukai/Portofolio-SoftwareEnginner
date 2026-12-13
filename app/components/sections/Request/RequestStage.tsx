import {
  ROUTE_PATH,
  ROUTE_UNIT,
  ROUTE_VIEWBOX,
  STATION_KEYS,
} from "@/app/components/sections/Request/requestRoute";
import type { RequestPlayback } from "@/app/components/sections/Request/useRequestPlayback";
import { PHASE_KEYS } from "@/app/components/sections/Request/requestTiming";
import { cn } from "@/app/lib/utils";
import type { Dictionary } from "@/app/types/dictionary";

interface RequestStageProps extends Pick<
  RequestPlayback,
  "stageRef" | "trailRef" | "headRef" | "phase"
> {
  stations: Dictionary["request"]["stations"];
}

/** Station where each phase happens. The way back belongs to the browser. */
const STATION_OF_PHASE: readonly number[] = [1, 2, 3, 0, 0];

export default function RequestStage({
  stations,
  stageRef,
  trailRef,
  headRef,
  phase,
}: Readonly<RequestStageProps>) {
  const here = phase < 0 ? 0 : (STATION_OF_PHASE[phase] ?? 0);

  return (
    <div ref={stageRef} aria-hidden="true" className="scroll-mt-28">
      <svg viewBox={ROUTE_VIEWBOX} className="block h-auto w-full overflow-visible" focusable="false">
        <path
          d={ROUTE_PATH}
          className="sona-line text-border-strong [stroke-width:5] md:[stroke-width:2.5]"
        />
        <path
          ref={trailRef}
          d={ROUTE_PATH}
          pathLength={1}
          strokeDasharray="1 2"
          strokeDashoffset={1}
          className="sona-line text-signal [stroke-width:7] md:[stroke-width:4]"
        />
        {STATION_KEYS.map((key, index) => (
          <circle
            key={key}
            cx={(2 * index + 1) * ROUTE_UNIT}
            cy={ROUTE_UNIT}
            className={cn(
              "transition-[r,fill] duration-fast ease-standard",
              phase >= index || phase === PHASE_KEYS.length ? "fill-signal" : "fill-border-strong",
              here === index && phase < PHASE_KEYS.length ? "[r:17px]" : "[r:10px]",
            )}
          />
        ))}
        <circle
          ref={headRef}
          cx={0.5 * ROUTE_UNIT}
          cy={1.5 * ROUTE_UNIT}
          className="fill-fg-base [r:13px] md:[r:8px]"
        />
      </svg>
      <ol className="mt-5 grid list-none grid-cols-4 text-center text-sm font-medium md:mt-7 md:text-lg">
        {STATION_KEYS.map((key) => (
          <li key={key}>{stations[key]}</li>
        ))}
      </ol>
    </div>
  );
}
