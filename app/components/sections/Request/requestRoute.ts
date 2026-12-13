import type { RequestSample } from "@/app/components/sections/Request/requestTiming";
import { smoothPath, type Point } from "@/app/lib/sona";

/**
 * The route is one closed line around four dots: browser, DNS, connection, server.
 * It weaves one way going out and the other way coming back, like the drawings.
 */
export const STATION_KEYS = ["browser", "dns", "connection", "server"] as const;

/**
 * Large units on purpose: browsers measure short curves coarsely, and the drawn line
 * would fall behind the dot that leads it.
 */
export const ROUTE_UNIT = 100;
export const ROUTE_VIEWBOX = `0 ${0.18 * ROUTE_UNIT} ${8 * ROUTE_UNIT} ${1.64 * ROUTE_UNIT}`;

const ROUTE_POINTS: readonly Point[] = [
  [0, 1], [1, 0], [2, 1], [3, 2], [4, 1], [5, 0], [6, 1], [7, 2],
  [8, 1], [7, 0], [6, 1], [5, 2], [4, 1], [3, 0], [2, 1], [1, 2],
];

export const ROUTE_PATH = smoothPath(
  ROUTE_POINTS.map(([x, y]) => [x * ROUTE_UNIT, y * ROUTE_UNIT] as const),
);

/** Length of a bend and of a straight crossing, for the curves that `smoothPath` draws. */
const BEND = 1.1478;
const CROSSING = Math.SQRT2;
const STEP = BEND + CROSSING;
const LEAVE = 2 * BEND + CROSSING / 2;
const ROUTE_LENGTH = 10 * BEND + 6 * CROSSING;

/** Where each phase ends, as a share of the line. The first stop is the way to the DNS. */
const STOPS: readonly number[] = [
  0,
  LEAVE,
  LEAVE + STEP,
  LEAVE + 2 * STEP,
  LEAVE + 2 * STEP + 3 * BEND + CROSSING,
  LEAVE + 4 * STEP + 3 * BEND + CROSSING,
  ROUTE_LENGTH,
].map((length) => length / ROUTE_LENGTH);

/** On screen every leg gets a minimum, and the slow phases of the request stay slow. */
const LEAVE_MS = 200;
const PHASE_MS = 240;
const SHARED_MS = 1200;

interface Leg {
  /** Screen time when the leg ends. */
  until: number;
  duration: number;
  line: readonly [number, number];
  clock: readonly [number, number];
}

export interface RouteFrame {
  /** Share of the line already drawn. */
  line: number;
  /** Real ms since the request left. */
  clock: number;
  /** Phase under way: -1 while leaving, and the number of phases once finished. */
  phase: number;
  /** Progress inside that phase. */
  progress: number;
  done: boolean;
}

export function planRoute(sample: RequestSample): readonly Leg[] {
  const busy = sample.phases.reduce((sum, phase) => sum + phase.end - phase.start, 0) || 1;
  const first = sample.phases[0]?.start ?? 0;
  const legs: Leg[] = [
    { until: LEAVE_MS, duration: LEAVE_MS, line: [0, STOPS[1] ?? 0], clock: [0, first] },
  ];
  let until = LEAVE_MS;
  let clock = first;
  sample.phases.forEach((phase, index) => {
    const duration = PHASE_MS + ((phase.end - phase.start) / busy) * SHARED_MS;
    until += duration;
    const line = [STOPS[index + 1] ?? 1, STOPS[index + 2] ?? 1] as const;
    legs.push({ until, duration, line, clock: [clock, phase.end] });
    clock = phase.end;
  });
  return legs;
}

function between([from, to]: readonly [number, number], progress: number): number {
  return from + (to - from) * progress;
}

export function routeFrame(legs: readonly Leg[], elapsed: number): RouteFrame {
  const index = legs.findIndex((leg) => elapsed < leg.until);
  const leg = legs[index];
  if (!leg) {
    const clock = legs.at(-1)?.clock[1] ?? 0;
    return { line: 1, clock, phase: legs.length - 1, progress: 1, done: true };
  }
  const progress = 1 - (leg.until - elapsed) / leg.duration;
  return {
    line: between(leg.line, progress),
    clock: between(leg.clock, progress),
    phase: index - 1,
    progress,
    done: false,
  };
}
