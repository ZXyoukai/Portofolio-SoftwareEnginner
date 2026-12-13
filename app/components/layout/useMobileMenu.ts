"use client";

import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { cssDuration, cssVar } from "@/app/components/layout/cssVars";
import { motionOkNow } from "@/app/lib/motionPrefs";

const DESKTOP_QUERY = "(min-width: 768px)";

export interface MobileMenuController {
  open: boolean;
  toggle: () => void;
  close: (restoreFocus?: boolean) => void;
}

function focusables(panel: HTMLElement, toggle: HTMLElement | null): HTMLElement[] {
  const links = [...panel.querySelectorAll<HTMLElement>("a[href]")];
  return toggle ? [toggle, ...links] : links;
}

function trapTab(event: KeyboardEvent, panel: HTMLElement, toggle: HTMLElement | null): void {
  if (event.key !== "Tab") return;
  const items = focusables(panel, toggle);
  const first = items[0];
  if (!first) return;
  const index = items.findIndex((item) => item === document.activeElement);
  event.preventDefault();
  if (index < 0) {
    first.focus({ preventScroll: true });
    return;
  }
  const delta = event.shiftKey ? -1 : 1;
  const next = items[(index + delta + items.length) % items.length];
  next?.focus({ preventScroll: true });
}

function isInside(target: EventTarget | null, panel: HTMLElement): boolean {
  return target instanceof Node && panel.contains(target);
}

/** Keep the page still without touching `body.style.overflow` (the palette owns that). */
function holdBackgroundScroll(panel: HTMLElement): () => void {
  const block = (event: Event) => {
    if (isInside(event.target, panel)) return;
    event.preventDefault();
  };
  document.addEventListener("wheel", block, { passive: false });
  document.addEventListener("touchmove", block, { passive: false });
  return () => {
    document.removeEventListener("wheel", block);
    document.removeEventListener("touchmove", block);
  };
}

function playEntrance(panel: HTMLElement): void {
  if (!motionOkNow()) return;
  const pop = cssVar("--motion-pop", "8px");
  panel.animate(
    [
      { opacity: 0, transform: `translateY(${pop})` },
      { opacity: 1, transform: "translateY(0)" },
    ],
    {
      duration: cssDuration("--duration-fast", 180),
      easing: cssVar("--ease-emphasized", "cubic-bezier(0.22, 1, 0.36, 1)"),
      fill: "backwards",
    },
  );
}

/** Open while the path that opened the menu is still current. */
export function useMobileMenu(
  toggleRef: RefObject<HTMLButtonElement | null>,
  panelRef: RefObject<HTMLDivElement | null>,
): MobileMenuController {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const openRef = useRef(open);

  useLayoutEffect(() => {
    openRef.current = open;
  }, [open]);

  const close = useCallback(
    (restoreFocus = false) => {
      setOpenPath(null);
      if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
    },
    [toggleRef],
  );

  const toggle = useCallback(() => {
    setOpenPath((current) => (current === pathname ? null : pathname));
  }, [pathname]);

  useLayoutEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (!media.matches || !openRef.current) return;
      setOpenPath(null);
      toggleRef.current?.focus({ preventScroll: true });
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [toggleRef]);

  useLayoutEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggleButton = toggleRef.current;
    if (!panel) return;

    const releaseScroll = holdBackgroundScroll(panel);
    playEntrance(panel);
    panel.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setOpenPath(null);
        toggleButton?.focus({ preventScroll: true });
        return;
      }
      trapTab(event, panel, toggleButton);
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      releaseScroll();
    };
  }, [open, panelRef, toggleRef]);

  return { open, toggle, close };
}
