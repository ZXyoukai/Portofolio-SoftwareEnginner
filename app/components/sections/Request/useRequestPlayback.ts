import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { planRoute, routeFrame } from "@/app/components/sections/Request/requestRoute";
import { PHASE_KEYS, formatMs, type RequestSample } from "@/app/components/sections/Request/requestTiming";
import { motionOkNow } from "@/app/lib/motionPrefs";

export interface RequestPlayback {
  stageRef: RefObject<HTMLDivElement | null>;
  trailRef: RefObject<SVGPathElement | null>;
  headRef: RefObject<SVGCircleElement | null>;
  clockRef: RefObject<HTMLSpanElement | null>;
  barsRef: RefObject<(HTMLSpanElement | null)[]>;
  /** Phase under way. -1 before the first, `PHASE_KEYS.length` once finished. */
  phase: number;
}

const VISIBLE_SHARE = 0.5;

/** Plays a sample when the line is on screen. Frames write to the DOM, not to state. */
export function useRequestPlayback(sample: RequestSample | null): RequestPlayback {
  const stageRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGCircleElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [progress, setProgress] = useState<{ sample: RequestSample; phase: number } | null>(null);
  const phase = progress?.sample === sample ? progress?.phase ?? -1 : -1;

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const trail = trailRef.current;
    if (clockRef.current) clockRef.current.textContent = "–";
    if (trail) {
      trail.style.strokeDashoffset = "1";
      const start = trail.getPointAtLength(0);
      headRef.current?.setAttribute("cx", String(start.x));
      headRef.current?.setAttribute("cy", String(start.y));
    }
    if (!sample || !stage) return;
    const legs = planRoute(sample);
    const trailLength = trail?.getTotalLength() ?? 0;
    let frameId = 0;

    const paint = (elapsed: number): boolean => {
      const frame = routeFrame(legs, elapsed);
      if (trail) {
        trail.style.strokeDashoffset = String(1 - frame.line);
        const tip = trail.getPointAtLength(frame.line * trailLength);
        headRef.current?.setAttribute("cx", String(tip.x));
        headRef.current?.setAttribute("cy", String(tip.y));
      }
      if (clockRef.current) clockRef.current.textContent = formatMs(frame.clock);
      PHASE_KEYS.forEach((_, index) => {
        const grown = index < frame.phase ? 1 : index === frame.phase ? frame.progress : 0;
        barsRef.current[index]?.style.setProperty("transform", `scaleX(${grown})`);
      });
      const next = frame.done ? PHASE_KEYS.length : frame.phase;
      setProgress((current) =>
        current?.sample === sample && current.phase === next ? current : { sample, phase: next },
      );
      return frame.done;
    };

    if (!motionOkNow()) {
      frameId = requestAnimationFrame(() => paint(Number.POSITIVE_INFINITY));
      return () => cancelAnimationFrame(frameId);
    }
    const play = () => {
      let began = 0;
      const step = (now: number) => {
        began ||= now;
        if (!paint(now - began)) frameId = requestAnimationFrame(step);
      };
      frameId = requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === "undefined") {
      play();
      return () => cancelAnimationFrame(frameId);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        play();
      },
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(stage);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [sample]);

  return { stageRef, trailRef, headRef, clockRef, barsRef, phase };
}
