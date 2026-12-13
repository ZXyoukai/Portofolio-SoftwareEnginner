import { en } from "@/app/content/en";
import { pt } from "@/app/content/pt";
import type { Locale } from "@/app/types/locale";

/**
 * Server-only. Reads labels that already live outside `contact`.
 * Client islands receive the resulting strings, not the dictionaries.
 */
export interface ContactLabels {
  availability: string;
  github: string;
  linkedin: string;
  copyEmail: string;
  copied: string;
}

export function contactLabels(lang: Locale): ContactLabels {
  const dict = lang === "en" ? en : pt;
  return {
    availability: dict.hero.availabilityStatus,
    github: dict.hero.cta.github,
    linkedin: dict.path.linkedin,
    copyEmail: dict.command.actions.copyEmail,
    copied: dict.command.actions.copied,
  };
}
