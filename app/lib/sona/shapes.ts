import type { Symmetry } from "@/app/lib/sona/mirrors";
import type { StudyId } from "@/app/types/content";

export interface SonaShape {
  symmetry: Symmetry;
  density: number;
  rows: readonly string[];
}

/** The projects plus the three site marks: hero, logo and contact. */
export type SonaId = StudyId | "domingos-franco" | "dgf" | "luanda";

function block(cols: number, rows: number): readonly string[] {
  return Array.from({ length: rows }, () => "#".repeat(cols));
}

/**
 * One drawing per project, each with the silhouette of what the project is.
 * Inspired by the Chokwe sona; none of them copies a traditional drawing.
 */
export const SONA_SHAPES = {
  "domingos-franco": { symmetry: "both", density: 0.3, rows: block(7, 8) },
  dgf: { symmetry: "both", density: 0.3, rows: block(3, 4) },
  luanda: { symmetry: "both", density: 0.3, rows: block(5, 6) },
  // Boxes inside boxes.
  inception: {
    symmetry: "sides",
    density: 0.2,
    rows: ["#######", "#.....#", "#.###.#", "#.###.#", "#.###.#", "#..#..#", "#######"],
  },
  // Map pin.
  mapazzz: {
    symmetry: "sides",
    density: 0.2,
    rows: [".###.", "#####", "##.##", "#####", ".###.", ".###.", "..#.."],
  },
  // Chart columns.
  "rcs-bi": {
    symmetry: "none",
    density: 0.1,
    rows: ["......#", "....#.#", "..#.#.#", "#.#.#.#", "#######"],
  },
  // Client and server, linked.
  webserv: {
    symmetry: "both",
    density: 0.2,
    rows: ["##...##", "##...##", "#######", "##...##", "##...##"],
  },
  // A centre that listens to four sides.
  "rcs-network-monitor": {
    symmetry: "both",
    density: 0.2,
    rows: ["..###..", "...#...", "#..#..#", "#######", "#..#..#", "...#...", "..###.."],
  },
  // Roots.
  born2beroot: {
    symmetry: "sides",
    density: 0.2,
    rows: ["..###..", "...#...", ".#####.", ".#.#.#.", "##.#.##", "#..#..#"],
  },
  // Four networks routed to each other.
  netpractice: {
    symmetry: "both",
    density: 0.2,
    rows: ["##.##", "#####", ".#.#.", "#####", "##.##"],
  },
  // A route with stops.
  "42route": {
    symmetry: "none",
    density: 0.1,
    rows: ["######", ".....#", "######", "#.....", "######"],
  },
  // A cargo truck.
  "kenda-app": {
    symmetry: "none",
    density: 0.2,
    rows: ["####..", "#####.", "######", "######", ".#..#."],
  },
} as const satisfies Record<SonaId, SonaShape>;
