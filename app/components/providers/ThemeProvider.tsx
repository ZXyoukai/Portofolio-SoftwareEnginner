"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const CHANGE_EVENT = "portfolio:themechange";
/** The user can override paper with the theme toggle. */
const DEFAULT_THEME: Theme = "light";
const ThemeReady = createContext(false);

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function paintTheme(theme: Theme): void {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function storedTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isTheme(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function notifyTheme(): void {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Synchronous: class, localStorage, then the event the provider listens to. */
export function applyTheme(theme: Theme): void {
  paintTheme(theme);
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode: the class still applies for this document.
  }
  notifyTheme();
}

function readDomTheme(): Theme | null {
  if (typeof document === "undefined") return null;
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme | null {
  return null;
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    paintTheme(isTheme(event.newValue) ? event.newValue : DEFAULT_THEME);
    onChange();
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function ThemeProvider({ children }: Readonly<{ children: ReactNode }>) {
  // Switching language mounts a new <html> with the default class, and the boot script
  // does not run again: the stored choice has to be painted here.
  useLayoutEffect(() => {
    paintTheme(storedTheme());
    notifyTheme();
  }, []);

  useSyncExternalStore(subscribe, readDomTheme, getServerSnapshot);
  return <ThemeReady.Provider value={true}>{children}</ThemeReady.Provider>;
}

export function useTheme(): {
  theme: Theme | null;
  applyTheme: (theme: Theme) => void;
} {
  const ready = useContext(ThemeReady);
  if (!ready) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  const theme = useSyncExternalStore(subscribe, readDomTheme, getServerSnapshot);
  return { theme, applyTheme };
}
