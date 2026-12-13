"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motionOkNow } from "@/app/lib/motionPrefs";

const EXIT_FALLBACK_MS = 120;
const TABBABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function readUserAgentPlatform(): string | null {
  if (typeof navigator === "undefined" || !("userAgentData" in navigator)) return null;
  const data: unknown = Reflect.get(navigator, "userAgentData");
  if (typeof data !== "object" || data === null || !("platform" in data)) return null;
  const platform: unknown = Reflect.get(data, "platform");
  return typeof platform === "string" && platform.length > 0 ? platform : null;
}

/** macOS and iOS use Meta. Every other platform uses Ctrl. */
export function isMacPlatform(): boolean {
  if (typeof navigator === "undefined") return false;
  const reported = readUserAgentPlatform() ?? navigator.platform;
  return /mac|iphone|ipad|ipod/i.test(reported);
}

export function isCommandChord(event: KeyboardEvent): boolean {
  if (event.repeat || event.altKey || event.shiftKey) return false;
  if (event.key !== "k" && event.key !== "K") return false;
  if (isMacPlatform()) return event.metaKey && !event.ctrlKey;
  return event.ctrlKey && !event.metaKey;
}

function macSnapshot(): boolean {
  return isMacPlatform();
}

function macServerSnapshot(): boolean {
  return false;
}

function subscribeMac(): () => void {
  return () => undefined;
}

/** False during SSR. Client-only dialogs read the platform after mount. */
export function useMacShortcut(): boolean {
  return useSyncExternalStore(subscribeMac, macSnapshot, macServerSnapshot);
}

export function exitDurationMs(): number {
  if (!motionOkNow()) return 0;
  const raw = window.getComputedStyle(document.documentElement).getPropertyValue("--duration-micro");
  const value = Number.parseFloat(raw);
  return Number.isFinite(value) ? value : EXIT_FALLBACK_MS;
}

export function restoreFocus(node: HTMLElement | null): void {
  if (!node || !document.contains(node)) return;
  node.focus();
}

export function captureInvoker(): HTMLElement | null {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) return null;
  if (active.closest("[data-command-root]")) return null;
  return active;
}

export function unlockPageScroll(): void {
  document.body.style.overflow = "";
}

/** Loads the dialog chunk after `load`, on idle, without rendering it first. */
export function useIdleMount(arm: () => void): void {
  useEffect(() => {
    let idleId = 0;
    let timeoutId = 0;
    let cancelled = false;
    const run = () => {
      if (!cancelled) arm();
    };
    const schedule = () => {
      const request: unknown = Reflect.get(window, "requestIdleCallback");
      if (typeof request === "function") {
        const id: unknown = Reflect.apply(request, window, [run, { timeout: 1500 }]);
        if (typeof id === "number") idleId = id;
        return;
      }
      timeoutId = window.setTimeout(run, 200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== 0) {
        const cancel: unknown = Reflect.get(window, "cancelIdleCallback");
        if (typeof cancel === "function") Reflect.apply(cancel, window, [idleId]);
      }
      if (timeoutId !== 0) window.clearTimeout(timeoutId);
    };
  }, [arm]);
}

export function trapTab(event: { key: string; shiftKey: boolean; preventDefault: () => void }, root: HTMLElement): void {
  if (event.key !== "Tab") return;
  const nodes = Array.from(root.querySelectorAll<HTMLElement>(TABBABLE)).filter(
    (node) => node.tabIndex >= 0,
  );
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (!first || !last) {
    event.preventDefault();
    return;
  }
  const current = document.activeElement;
  if (!(current instanceof Node) || !root.contains(current)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
    return;
  }
  if (event.shiftKey && current === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && current === last) {
    event.preventDefault();
    first.focus();
  }
}

export function scrollWithin(node: HTMLElement, scroller: HTMLElement): void {
  const nodeRect = node.getBoundingClientRect();
  const frame = scroller.getBoundingClientRect();
  if (nodeRect.top < frame.top) scroller.scrollTop -= frame.top - nodeRect.top;
  else if (nodeRect.bottom > frame.bottom) scroller.scrollTop += nodeRect.bottom - frame.bottom;
}
