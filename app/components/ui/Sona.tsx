import { sonaDrawing, type SonaId } from "@/app/lib/sona";
import { cn } from "@/app/lib/utils";

/** `hero` is the finest line, `icon` the thickest and without the dot grid. */
export type SonaWeight = "hero" | "large" | "icon";

export interface SonaProps {
  id: SonaId;
  weight?: SonaWeight;
  /**
   * `load` draws the line once, slowly. `swap` is quicker and plays each time the
   * drawing is shown again. Reduced motion shows both finished.
   */
  animated?: "load" | "swap";
  className?: string;
}

const WEIGHT: Record<SonaWeight, { stroke: number; dot: number }> = {
  hero: { stroke: 0.17, dot: 0.14 },
  large: { stroke: 0.2, dot: 0.17 },
  icon: { stroke: 0.42, dot: 0 },
};

const MOTION = { load: "sona-draw", swap: "sona-swap" } as const;

/** Decorative one-line drawing, inspired by the Chokwe sona. Colour comes from `text-*`. */
export default function Sona({
  id,
  weight = "large",
  animated,
  className,
}: Readonly<SonaProps>) {
  const { path, dots, width, height } = sonaDrawing(id);
  const { stroke, dot } = WEIGHT[weight];

  return (
    <svg
      viewBox={`-0.3 -0.3 ${width + 0.6} ${height + 0.6}`}
      className={cn(animated && MOTION[animated], className)}
      aria-hidden="true"
      focusable="false"
    >
      {dot > 0
        ? dots.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} className="sona-dot" cx={cx} cy={cy} r={dot} />
          ))
        : null}
      <path className="sona-line" d={path} pathLength={1} strokeWidth={stroke} />
    </svg>
  );
}
