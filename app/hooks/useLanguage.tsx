"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { Lang, PortfolioContent } from "@/app/types";
import { pt } from "@/app/content/pt";
import { en } from "@/app/content/en";

const CONTENT_MAP: Record<Lang, PortfolioContent> = { pt, en };

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: PortfolioContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "pt";
  const stored = localStorage.getItem("lang") as Lang | null;
  if (stored === "pt" || stored === "en") return stored;
  return "pt";
}

export function LanguageProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("lang", l);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: CONTENT_MAP[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
