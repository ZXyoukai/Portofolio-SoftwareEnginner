"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CommandProviderProps } from "@/app/types/sections";
import { CommandPaletteContext, type CommandPaletteApi, type CommandPhase } from "./context";
import {
  captureInvoker,
  exitDurationMs,
  isCommandChord,
  restoreFocus,
  unlockPageScroll,
  useIdleMount,
} from "./useCommandPalette";

const CommandDialog = dynamic(() => import("./CommandDialog"), {
  ssr: false,
  loading: () => null,
});

export default function CommandProvider({
  studies,
  showCv,
  children,
}: Readonly<CommandProviderProps>) {
  const [phase, setPhase] = useState<CommandPhase>("off");
  const [generation, setGeneration] = useState(0);
  const phaseRef = useRef<CommandPhase>("off");
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closeTimer = useRef(0);

  const prefetch = useCallback(() => {
    void import("./CommandDialog");
  }, []);
  useIdleMount(prefetch);

  const finish = useCallback((restore: boolean) => {
    if (phaseRef.current !== "open") return;
    window.clearTimeout(closeTimer.current);
    if (!restore) unlockPageScroll();
    const delay = exitDurationMs();
    if (delay === 0) {
      if (restore) restoreFocus(returnFocusRef.current);
      phaseRef.current = "off";
      setPhase("off");
      return;
    }
    phaseRef.current = "closed";
    setPhase("closed");
    closeTimer.current = window.setTimeout(() => {
      if (restore) restoreFocus(returnFocusRef.current);
      phaseRef.current = "off";
      setPhase("off");
    }, delay);
  }, []);

  const close = useCallback(() => finish(true), [finish]);
  const hide = useCallback(() => finish(false), [finish]);

  const open = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    const invoker = captureInvoker();
    if (invoker) returnFocusRef.current = invoker;
    const reopen = phaseRef.current !== "open";
    phaseRef.current = "open";
    if (reopen) setGeneration((value) => value + 1);
    setPhase("open");
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isCommandChord(event)) return;
      event.preventDefault();
      if (phaseRef.current === "open") close();
      else open();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, close]);

  useEffect(() => {
    return () => window.clearTimeout(closeTimer.current);
  }, []);

  const isOpen = phase === "open";
  const api = useMemo<CommandPaletteApi>(() => ({ isOpen, open, close }), [isOpen, open, close]);
  const visible = phase !== "off";

  return (
    <CommandPaletteContext.Provider value={api}>
      {children}
      {visible ? (
        <CommandDialog
          key={generation}
          phase={phase === "closed" ? "closed" : "open"}
          studies={studies}
          showCv={showCv}
          onClose={close}
          onHide={hide}
        />
      ) : null}
    </CommandPaletteContext.Provider>
  );
}
