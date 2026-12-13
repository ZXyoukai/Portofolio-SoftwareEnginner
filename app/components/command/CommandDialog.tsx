"use client";

import { useRef } from "react";
import { cn } from "@/app/lib/utils";
import type { CaseStudy } from "@/app/types/content";
import { COMMAND_DIALOG_ID } from "./context";
import CommandList from "./CommandList";
import { COMMAND_LIST_ID, COMMAND_STATUS_ID, COMMAND_TITLE_ID, optionDomId } from "./commands";
import { useCommandSession } from "./useCommandSession";

interface CommandDialogProps {
  phase: "open" | "closed";
  studies: readonly CaseStudy[];
  showCv: boolean;
  onClose: () => void;
  onHide: () => void;
}

const PANEL =
  "relative z-[1] mx-auto mt-[8dvh] flex max-h-[min(32rem,calc(100dvh-4rem))] w-[min(40rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-xl border border-border-strong bg-bg-card transition-[opacity,transform] motion-reduce:transition-none motion-reduce:data-[state=closed]:translate-y-0 motion-reduce:data-[state=closed]:opacity-100 motion-reduce:starting:translate-y-0 motion-reduce:starting:opacity-100 starting:translate-y-[var(--motion-pop)] starting:opacity-0 data-[state=open]:translate-y-0 data-[state=open]:opacity-100 data-[state=open]:duration-fast data-[state=open]:ease-emphasized data-[state=closed]:translate-y-[var(--motion-pop)] data-[state=closed]:opacity-0 data-[state=closed]:duration-micro data-[state=closed]:ease-exit";

export default function CommandDialog({
  phase,
  studies,
  showCv,
  onClose,
  onHide,
}: Readonly<CommandDialogProps>) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const session = useCommandSession({ phase, studies, showCv, onClose, onHide, dialogRef, inputRef });
  const { t, view, active } = session;
  const count = view.items.length;
  const state = session.shown ? "open" : "closed";

  return (
    <div data-command-root="" className="fixed inset-0 z-[80]">
      <div
        aria-hidden="true"
        data-state={state}
        className="absolute inset-0 bg-bg-base/80 transition-opacity starting:opacity-0 data-[state=open]:opacity-100 data-[state=open]:duration-fast data-[state=open]:ease-emphasized data-[state=closed]:opacity-0 data-[state=closed]:duration-micro data-[state=closed]:ease-exit motion-reduce:transition-none motion-reduce:starting:opacity-100 motion-reduce:data-[state=closed]:opacity-100"
        onMouseDown={(event) => {
          event.preventDefault();
          onClose();
        }}
      />
      <div
        ref={dialogRef}
        id={COMMAND_DIALOG_ID}
        role="dialog"
        aria-modal="true"
        aria-labelledby={COMMAND_TITLE_ID}
        data-state={state}
        onKeyDown={session.onDialogKeyDown}
        className={cn(PANEL)}
      >
        <p className="sr-only" role="status" aria-live="polite">
          {session.notice}
        </p>
        <div className="flex items-center justify-between gap-3 px-4 pt-4">
          <p id={COMMAND_TITLE_ID} className="min-w-0 text-kicker text-signal">
            {t.command.label}
          </p>
          <kbd aria-hidden="true" className="shrink-0 font-mono text-telemetry text-fg-muted">
            {session.mac ? "⌘K" : "Ctrl+K"}
          </kbd>
        </div>
        <div className="px-4 pt-3 pb-1">
          <input
            ref={inputRef}
            role="combobox"
            type="text"
            inputMode="search"
            value={session.query}
            placeholder={t.command.placeholder}
            aria-label={t.command.placeholder}
            aria-expanded={true}
            aria-controls={count > 0 ? COMMAND_LIST_ID : COMMAND_STATUS_ID}
            aria-activedescendant={active ? optionDomId(active.id) : undefined}
            aria-autocomplete="list"
            aria-haspopup="listbox"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="field-line text-base caret-signal"
            onChange={(event) => session.setQuery(event.target.value)}
            onKeyDown={session.onInputKeyDown}
          />
        </div>
        <CommandList
          mode={view.mode}
          items={view.items}
          activeId={active?.id ?? null}
          groups={t.command.groups}
          listLabel={t.command.label}
          empty={t.command.empty}
          contactHref={session.contactHref}
          contactLabel={t.nav.contact}
          externalHint={t.common.opensInNewTab}
          labelFor={session.labelFor}
          onHover={session.onHover}
          onPick={session.onPick}
          onContact={session.onContact}
          onDismiss={onClose}
        />
      </div>
    </div>
  );
}
