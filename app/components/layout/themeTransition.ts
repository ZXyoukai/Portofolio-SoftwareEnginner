"use client";

import type { Theme } from "@/app/components/providers/ThemeProvider";
import { cssDuration, cssVar } from "@/app/components/layout/cssVars";
import { motionOkNow, saveDataNow } from "@/app/lib/motionPrefs";
import { FINE_POINTER_QUERY } from "@/app/lib/utils";

let running: ViewTransition | null = null;
let generation = 0;

function skipRunning(): void {
  const current = running;
  running = null;
  if (!current) return;
  try {
    current.skipTransition();
  } catch {
    // The previous transition already settled.
  }
}

function revealAllowed(): boolean {
  if (!motionOkNow() || saveDataNow()) return false;
  if (window.innerWidth < 768) return false;
  if (!window.matchMedia(FINE_POINTER_QUERY).matches) return false;
  return typeof document.startViewTransition === "function";
}

function nextTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "light" : "dark";
}

function clearThemeFlag(ticket: number, transition: ViewTransition): void {
  if (ticket !== generation) return;
  document.documentElement.classList.remove("is-theme-changing");
  if (running === transition) running = null;
}

function revealFrom(origin: DOMRect): void {
  const x = origin.left + origin.width / 2;
  const y = origin.top + origin.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  document.documentElement.animate(
    {
      clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
    },
    {
      duration: cssDuration("--duration-theme", 480),
      easing: cssVar("--ease-standard", "cubic-bezier(0.2, 0, 0, 1)"),
      pseudoElement: "::view-transition-new(root)",
      fill: "both",
    },
  );
}

/** Circle reveal on a fine desktop pointer. Otherwise the class swaps immediately. */
export function toggleThemeWithTransition(apply: (theme: Theme) => void, origin: DOMRect | null): void {
  const ticket = ++generation;
  skipRunning();
  const next = nextTheme();

  if (!revealAllowed() || origin === null) {
    document.documentElement.classList.remove("is-theme-changing");
    apply(next);
    return;
  }

  document.documentElement.classList.add("is-theme-changing");
  const transition = document.startViewTransition(() => {
    apply(next);
  });
  running = transition;
  const clear = () => clearThemeFlag(ticket, transition);
  void transition.finished.then(clear, clear);
  void transition.ready.then(() => {
    if (ticket !== generation) return;
    revealFrom(origin);
  }, clear);
}
