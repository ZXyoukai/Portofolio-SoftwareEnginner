import type { KeyboardEvent, MouseEvent } from "react";
import { planKey, type PaletteCommand, type PaletteMode } from "./commands";
import { trapTab } from "./useCommandPalette";

interface InputKeyArgs {
  index: number;
  count: number;
  mode: PaletteMode;
  active: PaletteCommand | null;
  contactHref: string;
  onClose: () => void;
  onMove: (index: number) => void;
  onRun: (command: PaletteCommand) => void;
  onContact: () => void;
}

export function onPaletteInputKey(event: KeyboardEvent<HTMLInputElement>, args: InputKeyArgs): void {
  if (event.nativeEvent.isComposing) return;
  const decision = planKey(event.key, args.index, args.count, args.mode);
  if (decision.kind === "ignore") return;
  event.preventDefault();
  if (decision.kind === "move" && decision.index !== undefined) args.onMove(decision.index);
  else if (decision.kind === "close") args.onClose();
  else if (decision.kind === "contact") args.onContact();
  else if (decision.kind === "run" && args.active) args.onRun(args.active);
}

export function onPaletteDialogKey(
  event: KeyboardEvent<HTMLDivElement>,
  dialogRef: { current: HTMLElement | null },
  onClose: () => void,
): void {
  const dialog = dialogRef.current;
  if (event.key === "Tab" && dialog) trapTab(event, dialog);
  else if (event.key === "Escape") {
    event.preventDefault();
    onClose();
  }
}

export function onPalettePick(
  command: PaletteCommand,
  event: MouseEvent<HTMLElement>,
  onClose: () => void,
  onRun: (command: PaletteCommand) => void,
): void {
  const kind = command.action.kind;
  const hrefKind = kind === "navigate" || kind === "external" || kind === "download";
  const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
  if (modified && hrefKind) {
    onClose();
    return;
  }
  if (event.currentTarget instanceof HTMLAnchorElement && (kind === "external" || kind === "download")) {
    onClose();
    return;
  }
  if (event.currentTarget instanceof HTMLAnchorElement) event.preventDefault();
  onRun(command);
}
