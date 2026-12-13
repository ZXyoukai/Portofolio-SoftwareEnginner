import type { Locale } from "@/app/lib/i18n/locales";
import type { Dictionary } from "@/app/types/dictionary";

const dictionaries = {
  pt: () => import("@/app/content/pt").then((module) => module.pt),
  en: () => import("@/app/content/en").then((module) => module.en),
} as const;

export async function getDictionary(lang: Locale): Promise<Dictionary> {
  return dictionaries[lang]();
}
