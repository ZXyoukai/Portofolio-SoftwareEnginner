"use client";

import { useSyncExternalStore } from "react";
import { Search } from "lucide-react";
import { useCommandPalette } from "@/app/components/command/context";

interface PaletteButtonProps {
  label: string;
}

function platformHint(): string {
  const hints: unknown = Reflect.get(navigator, "userAgentData");
  let platform = navigator.platform;
  if (typeof hints === "object" && hints !== null) {
    const value = Reflect.get(hints, "platform");
    if (typeof value === "string" && value.length > 0) platform = value;
  }
  return /mac|iphone|ipad|ipod/i.test(platform) ? "⌘K" : "Ctrl K";
}

function subscribeHint(): () => void {
  return () => undefined;
}

function hintOnServer(): string {
  return "⌘K";
}

export default function PaletteButton({ label }: Readonly<PaletteButtonProps>) {
  const { open } = useCommandPalette();
  const hint = useSyncExternalStore(subscribeHint, platformHint, hintOnServer);

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => open()}
      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-3 text-fg-muted transition-colors duration-color ease-standard hover:bg-bg-press hover:text-fg-base active:text-signal"
    >
      <Search className="size-4" aria-hidden="true" />
      <kbd
        aria-hidden="true"
        className="hidden rounded-xs border border-border px-1.5 py-0.5 font-mono text-telemetry leading-none text-fg-muted xl:inline"
      >
        {hint}
      </kbd>
    </button>
  );
}
