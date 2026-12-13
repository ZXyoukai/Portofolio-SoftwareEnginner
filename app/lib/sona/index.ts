import { gridFrom, traceLoops, type Point } from "@/app/lib/sona/curve";
import { singleLineMirrors } from "@/app/lib/sona/mirrors";
import { SONA_SHAPES, type SonaId, type SonaShape } from "@/app/lib/sona/shapes";

export type { SonaId } from "@/app/lib/sona/shapes";
export type { Point } from "@/app/lib/sona/curve";

export interface SonaDrawing {
  /** One closed line, in `viewBox` coordinates. */
  path: string;
  dots: readonly Point[];
  width: number;
  height: number;
}

const drawings = new Map<SonaId, SonaDrawing>();

/** Smooth curves through the segment midpoints, in relative steps to keep the SVG short. */
export function smoothPath(points: readonly Point[]): string {
  const last = points[points.length - 1];
  const first = points[0];
  if (!last || !first) return "";
  let path = `M${(last[0] + first[0]) / 2} ${(last[1] + first[1]) / 2}`;
  points.forEach(([x, y], index) => {
    const [px, py] = points[index - 1] ?? last;
    const [nx, ny] = points[index + 1] ?? first;
    const before = [(x - px) / 2, (y - py) / 2];
    const whole = [(nx - px) / 2, (ny - py) / 2];
    path += `q${before[0]} ${before[1]} ${whole[0]} ${whole[1]}`;
  });
  return `${path}z`;
}

export function sonaDrawing(id: SonaId): SonaDrawing {
  const known = drawings.get(id);
  if (known) return known;

  const shape: SonaShape = SONA_SHAPES[id];
  const grid = gridFrom(shape.rows);
  const mirrors = singleLineMirrors(grid, { seed: id, ...shape });
  const loops = traceLoops(grid, mirrors);
  if (loops.length !== 1) throw new Error(`sona "${id}": ${loops.length} lines instead of one`);

  const drawing: SonaDrawing = {
    path: smoothPath(loops[0] ?? []),
    dots: grid.dots,
    width: 2 * grid.cols,
    height: 2 * grid.rows,
  };
  drawings.set(id, drawing);
  return drawing;
}
