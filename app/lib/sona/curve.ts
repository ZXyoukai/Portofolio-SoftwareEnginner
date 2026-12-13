/**
 * Mirror curves: one line that walks around the dots of a grid, as in the sona
 * drawn on sand. Here the grid can have any silhouette.
 *
 * Doubled coordinates: dots sit on (odd, odd) and the line crosses the middle of
 * the edges between cells. It reflects on the border and on every mirror.
 */
export type Point = readonly [number, number];
export type Mirror = "v" | "h";
export type Mirrors = ReadonlyMap<string, Mirror>;

export interface Grid {
  cols: number;
  rows: number;
  has: (x: number, y: number) => boolean;
  dots: readonly Point[];
}

export function pointKey(x: number, y: number): string {
  return `${x},${y}`;
}

export function gridFrom(shape: readonly string[]): Grid {
  const cols = Math.max(...shape.map((row) => row.length));
  const dots: Point[] = [];
  shape.forEach((row, j) => {
    [...row].forEach((cell, i) => {
      if (cell === "#") dots.push([2 * i + 1, 2 * j + 1]);
    });
  });
  const filled = new Set(dots.map(([x, y]) => pointKey(x, y)));
  return { cols, rows: shape.length, has: (x, y) => filled.has(pointKey(x, y)), dots };
}

/** Middle of an edge with a cell on both sides: the line may cross itself there. */
export function isInterior(grid: Grid, x: number, y: number): boolean {
  return x % 2 === 0
    ? grid.has(x - 1, y) && grid.has(x + 1, y)
    : grid.has(x, y - 1) && grid.has(x, y + 1);
}

function mirrorAt(grid: Grid, mirrors: Mirrors, x: number, y: number): Mirror | undefined {
  if (isInterior(grid, x, y)) return mirrors.get(pointKey(x, y));
  return x % 2 === 0 ? "v" : "h";
}

function cellAhead(x: number, y: number, dx: number, dy: number): Point {
  return x % 2 === 0 ? [x + dx, y] : [x, y + dy];
}

function segmentKey(x: number, y: number, dx: number, dy: number): string {
  return `${pointKey(Math.min(x, x + dx), Math.min(y, y + dy))},${dx * dy}`;
}

/** Every closed line that the grid and its mirrors draw. */
export function traceLoops(grid: Grid, mirrors: Mirrors): readonly (readonly Point[])[] {
  const seen = new Set<string>();
  const loops: Point[][] = [];

  for (let y = 0; y <= 2 * grid.rows; y += 1) {
    for (let x = 0; x <= 2 * grid.cols; x += 1) {
      if ((x + y) % 2 === 0) continue;
      for (const startDy of [1, -1]) {
        if (!grid.has(...cellAhead(x, y, 1, startDy))) continue;
        if (seen.has(segmentKey(x, y, 1, startDy))) continue;
        loops.push(traceLoop(grid, mirrors, [x, y], startDy, seen));
      }
    }
  }
  return loops;
}

function traceLoop(
  grid: Grid,
  mirrors: Mirrors,
  start: Point,
  startDy: number,
  seen: Set<string>,
): Point[] {
  const points: Point[] = [];
  let [x, y] = start;
  let dx = 1;
  let dy = startDy;
  do {
    points.push([x, y]);
    seen.add(segmentKey(x, y, dx, dy));
    x += dx;
    y += dy;
    const mirror = mirrorAt(grid, mirrors, x, y);
    if (mirror === "v") dx = -dx;
    if (mirror === "h") dy = -dy;
  } while (x !== start[0] || y !== start[1] || dx !== 1 || dy !== startDy);
  return points;
}
