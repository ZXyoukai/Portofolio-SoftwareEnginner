import { switchLocalePath } from "@/app/lib/i18n/hrefs";
import { EMAIL } from "@/app/lib/constants";
import type { Theme } from "@/app/components/providers/ThemeProvider";
import type { Locale } from "@/app/types/locale";
import type { PaletteCommand } from "./commands";

export interface CommandRuntime {
  readonly lang: Locale;
  readonly applyTheme: (theme: Theme) => void;
  readonly onCopy: (ok: boolean) => void;
}

export type CommandEffect =
  | { readonly type: "close" }
  | { readonly type: "stay" }
  | { readonly type: "goto"; readonly href: string };

function revealSection(id: string): void {
  const node = document.getElementById(id);
  if (!node) {
    window.location.hash = id;
    return;
  }
  if (node.tabIndex < 0) node.tabIndex = -1;
  node.scrollIntoView({ block: "start", behavior: "auto" });
  node.focus({ preventScroll: true });
  const next = `${window.location.pathname}${window.location.search}#${id}`;
  window.history.pushState(null, "", next);
}

export function followHref(href: string, push: (href: string) => void): void {
  if (href.startsWith("#")) {
    revealSection(href.slice(1));
    return;
  }
  push(href);
}

async function copyEmail(onCopy: (ok: boolean) => void): Promise<void> {
  const clipboard = navigator.clipboard;
  if (!clipboard) {
    onCopy(false);
    return;
  }
  try {
    await clipboard.writeText(EMAIL);
    onCopy(true);
  } catch {
    onCopy(false);
  }
}

function downloadHref(href: string): void {
  const link = document.createElement("a");
  link.href = href;
  link.download = "";
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();
}

function openExternal(href: string): void {
  const opened = window.open(href, "_blank", "noopener,noreferrer");
  if (opened) opened.opener = null;
}

/**
 * `note` (the sudo line) changes nothing: no theme, no password, no storage.
 * Navigation is returned to the caller so focus can move to the destination
 * instead of jumping back to the button that opened the palette.
 */
export function runPaletteCommand(command: PaletteCommand, runtime: CommandRuntime): CommandEffect {
  const action = command.action;
  switch (action.kind) {
    case "navigate":
      return { type: "goto", href: action.href };
    case "external":
      openExternal(action.href);
      return { type: "close" };
    case "download":
      downloadHref(action.href);
      return { type: "close" };
    case "theme": {
      const next: Theme = document.documentElement.classList.contains("dark") ? "light" : "dark";
      runtime.applyTheme(next);
      return { type: "close" };
    }
    case "locale": {
      if (action.locale === runtime.lang) return { type: "close" };
      document.cookie = `NEXT_LOCALE=${action.locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
      const { pathname, search, hash } = window.location;
      return { type: "goto", href: switchLocalePath(pathname, search, hash, action.locale) };
    }
    case "copy-email":
      void copyEmail(runtime.onCopy);
      return { type: "stay" };
    case "note":
      return { type: "stay" };
    default: {
      const unreachable: never = action;
      void unreachable;
      return { type: "stay" };
    }
  }
}
