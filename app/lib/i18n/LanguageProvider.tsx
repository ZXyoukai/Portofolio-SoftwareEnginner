"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "@/app/lib/i18n/locales";
import type { Dictionary } from "@/app/types/dictionary";

export interface LanguageContextValue {
  lang: Locale;
  t: Dictionary;
}

interface LanguageProviderProps {
  lang: Locale;
  t: Dictionary;
  children: ReactNode;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  lang,
  t,
  children,
}: Readonly<LanguageProviderProps>) {
  const value = useMemo<LanguageContextValue>(() => ({ lang, t }), [lang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return value;
}
