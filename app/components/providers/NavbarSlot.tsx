"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/app/components/layout/Navbar";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/lib/i18n/locales";

interface NavbarSlotProps {
  lang: Locale;
  t: Dictionary;
  showCv: boolean;
  logo: ReactNode;
}

function isHomePath(pathname: string, lang: Locale): boolean {
  return pathname === `/${lang}` || pathname === `/${lang}/`;
}

/**
 * The root layout does not receive the child path. Reading headers() would
 * opt every route out of static rendering, so the home flag is derived here.
 */
export default function NavbarSlot({ lang, t, showCv, logo }: Readonly<NavbarSlotProps>) {
  const pathname = usePathname();
  return (
    <Navbar lang={lang} t={t} showCv={showCv} onHome={isHomePath(pathname, lang)} logo={logo} />
  );
}
