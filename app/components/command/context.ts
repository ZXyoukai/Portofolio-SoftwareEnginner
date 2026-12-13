"use client";

import { createContext, useContext } from "react";

/** Dialog element id. The navbar may point `aria-controls` here. */
export const COMMAND_DIALOG_ID = "command-palette";

export type CommandPhase = "off" | "open" | "closed";

/**
 * Navbar contract:
 * `const { open, close, isOpen } = useCommandPalette()`.
 * `open()` shows the palette. `isOpen` is true while it is the active surface.
 */
export interface CommandPaletteApi {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteApi | null>(null);

export function useCommandPalette(): CommandPaletteApi {
  const value = useContext(CommandPaletteContext);
  if (!value) {
    throw new Error("useCommandPalette must be used within CommandProvider");
  }
  return value;
}

export { CommandPaletteContext };
