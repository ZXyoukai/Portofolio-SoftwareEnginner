"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/app/lib/utils";

export type RevealDirection = "up" | "left" | "right" | "fade";

interface ScrollRevealProps {
  children: React.ReactNode;
  /** Stagger delay in milliseconds before the transition starts */
  delay?: number;
  /**
   * Direction the element travels as it enters the viewport.
   * "up"    → starts below, moves up (default)
   * "left"  → starts to the left, moves right
   * "right" → starts to the right, moves left
   * "fade"  → opacity only, no transform
   */
  direction?: RevealDirection;
  className?: string;
}

// Maps each direction to the initial CSS transform offset values.
// The element starts at (--reveal-x, --reveal-y) and transitions to (0, 0).
const DIRECTION_VARS: Record<RevealDirection, { x: string; y: string }> = {
  up:    { x: "0px",    y: "22px"  },
  left:  { x: "-28px",  y: "0px"   },
  right: { x: "28px",   y: "0px"   },
  fade:  { x: "0px",    y: "0px"   },
};

/**
 * Wraps children in a div that animates into view when the element enters
 * the viewport. Uses IntersectionObserver — triggers once per mount.
 *
 * Respects `prefers-reduced-motion` via CSS (see globals.css .scroll-reveal).
 */
export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: Readonly<ScrollRevealProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // fire once, then stop observing
        }
      },
      {
        threshold: 0.08,
        // Trigger slightly before the element hits the bottom edge
        rootMargin: "0px 0px -32px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { x, y } = DIRECTION_VARS[direction];

  return (
    <div
      ref={ref}
      className={cn("scroll-reveal", visible && "is-visible", className)}
      style={{
        "--reveal-x":     x,
        "--reveal-y":     y,
        "--reveal-delay": `${delay}ms`,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
