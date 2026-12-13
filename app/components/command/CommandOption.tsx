"use client";

import type { MouseEvent } from "react";
import { cn } from "@/app/lib/utils";
import { commandHref, optionDomId, type PaletteCommand } from "./commands";

interface CommandOptionProps {
  command: PaletteCommand;
  label: string;
  selected: boolean;
  externalHint: string;
  solo?: boolean;
  onHover: () => void;
  onPick: (command: PaletteCommand, event: MouseEvent<HTMLElement>) => void;
}

const OPTION =
  "flex min-h-11 w-full flex-col items-start gap-0.5 rounded-md px-3 py-2 text-left text-sm text-fg-base outline-none hover:bg-bg-press sm:flex-row sm:items-baseline sm:justify-between sm:gap-4";

const SELECTED = "aria-selected:bg-bg-press";

export default function CommandOption({
  command,
  label,
  selected,
  externalHint,
  solo = false,
  onHover,
  onPick,
}: Readonly<CommandOptionProps>) {
  const href = commandHref(command);
  const className = cn(
    OPTION,
    solo
      ? "mt-2 cursor-default bg-bg-press leading-relaxed text-pretty hover:bg-bg-press sm:flex-col"
      : SELECTED,
  );

  const body = (
    <>
      <span className={cn("min-w-0", solo && "w-full")}>{label}</span>
      {command.detail ? (
        <span className="max-w-full shrink-0 text-sm text-fg-muted">{command.detail}</span>
      ) : null}
      {command.action.kind === "external" ? <span className="sr-only">{externalHint}</span> : null}
    </>
  );

  if (href) {
    return (
      <a
        id={optionDomId(command.id)}
        href={href}
        role="option"
        aria-selected={selected}
        tabIndex={-1}
        target={command.action.kind === "external" ? "_blank" : undefined}
        rel={command.action.kind === "external" ? "noopener noreferrer" : undefined}
        download={command.action.kind === "download" ? "" : undefined}
        className={className}
        onMouseDown={(event) => event.preventDefault()}
        onMouseEnter={onHover}
        onClick={(event) => onPick(command, event)}
      >
        {body}
      </a>
    );
  }

  return (
    <button
      id={optionDomId(command.id)}
      type="button"
      role="option"
      aria-selected={selected}
      tabIndex={-1}
      className={className}
      onMouseDown={(event) => event.preventDefault()}
      onMouseEnter={onHover}
      onClick={(event) => onPick(command, event)}
    >
      {body}
    </button>
  );
}
