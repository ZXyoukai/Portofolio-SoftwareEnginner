"use client";

import { Moon, Sun } from "lucide-react";
import { useRef } from "react";
import { toggleThemeWithTransition } from "@/app/components/layout/themeTransition";
import { useTheme } from "@/app/components/providers/ThemeProvider";
import { useLanguage } from "@/app/lib/i18n/LanguageProvider";

export default function ThemeToggle() {
  const { t } = useLanguage();
  const { applyTheme } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const onClick = () => {
    const origin = buttonRef.current?.getBoundingClientRect() ?? null;
    toggleThemeWithTransition(applyTheme, origin);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={t.themeToggle.label}
      onClick={onClick}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-fg-muted transition-colors duration-color ease-standard hover:bg-bg-press hover:text-fg-base active:text-signal"
    >
      <Sun className="hidden size-[18px] dark:inline" aria-hidden="true" />
      <Moon className="inline size-[18px] dark:hidden" aria-hidden="true" />
    </button>
  );
}
