"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/app/hooks/useTheme";
import { cn } from "@/app/lib/utils";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "flex items-center justify-center w-9 h-9 rounded-lg",
        "text-[var(--fg-muted)] hover:text-[var(--fg-base)]",
        "hover:bg-[var(--bg-card)]",
        "transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      )}
    >
      {theme === "dark" ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  );
}
