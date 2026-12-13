"use client";

import { useEffect, useMemo, useState, type KeyboardEvent, type MouseEvent, type RefObject } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/app/components/providers/ThemeProvider";
import { sectionHref } from "@/app/lib/i18n/hrefs";
import { useLanguage } from "@/app/lib/i18n/LanguageProvider";
import type { CaseStudy } from "@/app/types/content";
import {
  buildCommands,
  optionDomId,
  paletteView,
  type PaletteCommand,
} from "./commands";
import { followHref, runPaletteCommand } from "./runCommand";
import { onPaletteDialogKey, onPaletteInputKey, onPalettePick } from "./sessionEvents";
import { scrollWithin, useMacShortcut } from "./useCommandPalette";

interface CommandSessionInput {
  phase: "open" | "closed";
  studies: readonly CaseStudy[];
  showCv: boolean;
  onClose: () => void;
  onHide: () => void;
  dialogRef: RefObject<HTMLDivElement | null>;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function useCommandSession({
  phase,
  studies,
  showCv,
  onClose,
  onHide,
  dialogRef,
  inputRef,
}: CommandSessionInput) {
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const { applyTheme } = useTheme();
  const mac = useMacShortcut();
  const [query, setQueryState] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [notice, setNotice] = useState("");
  const onHome = pathname === `/${lang}`;
  const shown = phase === "open";

  const commands = useMemo(
    () => buildCommands({ lang, t, studies, showCv, onHome }),
    [lang, t, studies, showCv, onHome],
  );
  const view = useMemo(
    () => paletteView(commands, query, t.easterEgg.sudo),
    [commands, query, t.easterEgg.sudo],
  );
  const count = view.items.length;
  const index = count === 0 ? 0 : Math.min(activeIndex, count - 1);
  const active = view.items[index] ?? null;
  const contactHref = sectionHref(lang, "contact", onHome);
  const activeId = active?.id ?? null;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (!shown) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [shown, inputRef]);

  useEffect(() => {
    if (!activeId) return;
    const node = document.getElementById(optionDomId(activeId));
    const scroller = dialogRef.current?.querySelector("[data-command-scroll]");
    if (node instanceof HTMLElement && scroller instanceof HTMLElement) scrollWithin(node, scroller);
  }, [activeId, dialogRef]);

  function setQuery(value: string): void {
    setQueryState(value);
    setActiveIndex(0);
    setNotice("");
  }

  function labelFor(command: PaletteCommand): string {
    if (notice === t.command.actions.copied && command.action.kind === "copy-email") {
      return t.command.actions.copied;
    }
    return command.label;
  }

  function go(href: string): void {
    onHide();
    followHref(href, (next) => router.push(next));
  }

  function run(command: PaletteCommand): void {
    const effect = runPaletteCommand(command, {
      lang,
      applyTheme,
      onCopy: (ok) => setNotice(ok ? t.command.actions.copied : t.command.actions.copyFailed),
    });
    if (effect.type === "goto") go(effect.href);
    else if (effect.type === "close") onClose();
  }

  function onContact(): void {
    go(contactHref);
  }

  return {
    t,
    mac,
    query,
    notice,
    shown,
    view,
    active,
    contactHref,
    setQuery,
    labelFor,
    onHover: setActiveIndex,
    onContact,
    onInputKeyDown: (event: KeyboardEvent<HTMLInputElement>) =>
      onPaletteInputKey(event, {
        index,
        count,
        mode: view.mode,
        active,
        contactHref,
        onClose,
        onMove: setActiveIndex,
        onRun: run,
        onContact,
      }),
    onDialogKeyDown: (event: KeyboardEvent<HTMLDivElement>) => onPaletteDialogKey(event, dialogRef, onClose),
    onPick: (command: PaletteCommand, event: MouseEvent<HTMLElement>) =>
      onPalettePick(command, event, onClose, run),
  };
}
