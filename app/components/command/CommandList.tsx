"use client";

import type { MouseEvent } from "react";
import type { Dictionary } from "@/app/types/dictionary";
import {
  COMMAND_LIST_ID,
  COMMAND_STATUS_ID,
  groupCommands,
  type PaletteCommand,
  type PaletteMode,
} from "./commands";
import CommandOption from "./CommandOption";

interface CommandListProps {
  mode: PaletteMode;
  items: readonly PaletteCommand[];
  activeId: string | null;
  groups: Dictionary["command"]["groups"];
  listLabel: string;
  empty: string;
  contactHref: string;
  contactLabel: string;
  externalHint: string;
  labelFor: (command: PaletteCommand) => string;
  onHover: (index: number) => void;
  onPick: (command: PaletteCommand, event: MouseEvent<HTMLElement>) => void;
  onContact: () => void;
  onDismiss: () => void;
}

export default function CommandList({
  mode,
  items,
  activeId,
  groups,
  listLabel,
  empty,
  contactHref,
  contactLabel,
  externalHint,
  labelFor,
  onHover,
  onPick,
  onContact,
  onDismiss,
}: Readonly<CommandListProps>) {
  if (mode === "empty") {
    return (
      <div className="px-4 py-8">
        <p id={COMMAND_STATUS_ID} role="status" className="max-w-[40ch] text-sm leading-relaxed text-fg-muted">
          {empty}
        </p>
        <a
          href={contactHref}
          className="trace-link mt-4 inline-flex min-h-11 items-center text-sm"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
              onDismiss();
              return;
            }
            event.preventDefault();
            onContact();
          }}
        >
          {contactLabel}
        </a>
      </div>
    );
  }

  const sections = mode === "results" ? groupCommands(items) : [];
  let cursor = 0;

  return (
    <div
      id={COMMAND_LIST_ID}
      role="listbox"
      aria-label={listLabel}
      data-command-scroll=""
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3"
    >
      {mode === "sudo"
        ? items.map((command) => (
            <CommandOption
              key={command.id}
              command={command}
              label={labelFor(command)}
              selected={command.id === activeId}
              externalHint={externalHint}
              solo
              onHover={() => onHover(0)}
              onPick={onPick}
            />
          ))
        : sections.map((section) => (
            <div key={section.id} role="presentation">
              <p
                id={`command-group-${section.id}`}
                className="px-3 pb-1 pt-4 text-sm font-medium text-signal"
              >
                {groups[section.id]}
              </p>
              <div role="group" aria-labelledby={`command-group-${section.id}`}>
                {section.items.map((command) => {
                  const index = cursor;
                  cursor += 1;
                  return (
                    <CommandOption
                      key={command.id}
                      command={command}
                      label={labelFor(command)}
                      selected={command.id === activeId}
                      externalHint={externalHint}
                      onHover={() => onHover(index)}
                      onPick={onPick}
                    />
                  );
                })}
              </div>
            </div>
          ))}
    </div>
  );
}
