"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { SectionId } from "@/app/lib/i18n/locales";

/** Band just under the 4.75rem bar. The last section crossing it wins.
 *  Bottom inset stays large enough that the band cannot collapse on a short viewport. */
// IntersectionObserver only accepts px or % (rem throws a SyntaxError)
const ROOT_MARGIN = "-76px 0px -78% 0px";

interface ActiveSnapshot {
  pathname: string;
  active: SectionId | null;
}

let activeSnapshot: ActiveSnapshot = { pathname: "", active: null };

function sectionIn(value: string, ids: readonly SectionId[]): SectionId | null {
  for (const id of ids) {
    if (id === value) return id;
  }
  return null;
}

function serverActive(): null {
  return null;
}

/**
 * Intersection observer, not a scroll listener. The navbar lives in the layout,
 * so the snapshot is keyed by pathname and drops when the route changes.
 */
export function useActiveSection(ids: readonly SectionId[], pathname: string): SectionId | null {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const elements = ids.flatMap((id) => {
        const element = document.getElementById(id);
        return element ? [element] : [];
      });
      if (elements.length === 0) return () => undefined;

      const visible = new Set<SectionId>();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = sectionIn(entry.target.id, ids);
            if (!id) continue;
            if (entry.isIntersecting) visible.add(id);
            else visible.delete(id);
          }
          const next = ids.reduce<SectionId | null>((current, id) => {
            return visible.has(id) ? id : current;
          }, null);
          const fallback = activeSnapshot.pathname === pathname ? activeSnapshot.active : null;
          const active = next ?? fallback;
          if (activeSnapshot.pathname === pathname && activeSnapshot.active === active) return;
          activeSnapshot = { pathname, active };
          onChange();
        },
        { rootMargin: ROOT_MARGIN, threshold: 0 },
      );

      for (const element of elements) observer.observe(element);
      return () => observer.disconnect();
    },
    [ids, pathname],
  );

  const getSnapshot = useCallback((): SectionId | null => {
    return activeSnapshot.pathname === pathname ? activeSnapshot.active : null;
  }, [pathname]);

  return useSyncExternalStore(subscribe, getSnapshot, serverActive);
}
