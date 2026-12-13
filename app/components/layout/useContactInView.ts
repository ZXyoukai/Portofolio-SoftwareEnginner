"use client";

import { useCallback, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

interface ContactSnapshot {
  pathname: string;
  visible: boolean;
}

let contactSnapshot: ContactSnapshot = { pathname: "", visible: false };

function serverHidden(): boolean {
  return false;
}

/**
 * True while `#contact` intersects the viewport. Keyed by pathname because
 * the bar lives in the layout and the node is replaced on navigation.
 */
export function useContactInView(): boolean {
  const pathname = usePathname();

  const subscribe = useCallback(
    (onChange: () => void) => {
      const target = document.getElementById("contact");
      if (!target) return () => undefined;

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? false;
          if (contactSnapshot.pathname === pathname && contactSnapshot.visible === visible) return;
          contactSnapshot = { pathname, visible };
          onChange();
        },
        { threshold: 0 },
      );
      observer.observe(target);
      return () => observer.disconnect();
    },
    [pathname],
  );

  const getSnapshot = useCallback((): boolean => {
    return contactSnapshot.pathname === pathname ? contactSnapshot.visible : false;
  }, [pathname]);

  return useSyncExternalStore(subscribe, getSnapshot, serverHidden);
}
