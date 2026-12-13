import {
  isInterior,
  pointKey,
  traceLoops,
  type Grid,
  type Mirror,
  type Mirrors,
  type Point,
} from "@/app/lib/sona/curve";

export type Symmetry = "both" | "sides" | "none";

export interface MirrorPlan {
  seed: string;
  symmetry: Symmetry;
  /** Share of the crossings that get a mirror. Zero gives a plain braid. */
  density: number;
}

const ATTEMPTS = 500;
const MIN_MIRRORS = 3;

/** Seeded generator: the same name always gives the same drawing. */
function seededRandom(seed: string): () => number {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  return () => {
    state = Math.imul(state ^ (state >>> 15), 2246822507);
    state = Math.imul(state ^ (state >>> 13), 3266489909);
    state ^= state >>> 16;
    return (state >>> 0) / 4294967296;
  };
}

function reflections(grid: Grid, symmetry: Symmetry, x: number, y: number): readonly Point[] {
  const mx = 2 * grid.cols - x;
  const my = 2 * grid.rows - y;
  if (symmetry === "none") return [[x, y]];
  if (symmetry === "sides") return [[x, y], [mx, y]];
  return [[x, y], [mx, y], [x, my], [mx, my]];
}

/** Splits the lines without closing the passage between the two cells. */
function openMirror(x: number): Mirror {
  return x % 2 === 0 ? "h" : "v";
}

function scatter(grid: Grid, plan: MirrorPlan, random: () => number): Map<string, Mirror> {
  const mirrors = new Map<string, Mirror>();
  const solid = grid.dots.length === grid.cols * grid.rows;
  const endX = plan.symmetry === "none" ? 2 * grid.cols - 1 : grid.cols;
  const endY = plan.symmetry === "both" ? grid.rows : 2 * grid.rows - 1;
  for (let y = 1; y <= endY; y += 1) {
    for (let x = 1; x <= endX; x += 1) {
      if ((x + y) % 2 === 0 || !isInterior(grid, x, y)) continue;
      if (random() >= plan.density) continue;
      const kind = solid ? (random() < 0.5 ? "v" : "h") : openMirror(x);
      for (const [a, b] of reflections(grid, plan.symmetry, x, y)) mirrors.set(pointKey(a, b), kind);
    }
  }
  return mirrors;
}

/** A mirror where two different lines cross joins them into one. */
function joinLoops(grid: Grid, mirrors: Map<string, Mirror>): void {
  for (;;) {
    const loops = traceLoops(grid, mirrors);
    if (loops.length === 1) return;
    const first = new Set((loops[0] ?? []).map(([x, y]) => pointKey(x, y)));
    const meeting = loops
      .slice(1)
      .flat()
      .find(([x, y]) => first.has(pointKey(x, y)) && isInterior(grid, x, y));
    if (!meeting) return;
    const key = pointKey(...meeting);
    if (mirrors.has(key)) mirrors.delete(key);
    else mirrors.set(key, openMirror(meeting[0]));
  }
}

/** Mirrors that leave a single closed line over the whole silhouette. */
export function singleLineMirrors(grid: Grid, plan: MirrorPlan): Mirrors {
  const random = seededRandom(plan.seed);
  let best = new Map<string, Mirror>();
  let fewest = Number.POSITIVE_INFINITY;
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    const mirrors = scatter(grid, plan, random);
    const count = traceLoops(grid, mirrors).length;
    if (count === 1 && (mirrors.size >= MIN_MIRRORS || plan.density === 0)) return mirrors;
    if (count < fewest) {
      fewest = count;
      best = mirrors;
    }
    if (plan.density === 0) break;
  }
  joinLoops(grid, best);
  return best;
}
