"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import DesktopNav from "@/app/components/layout/DesktopNav";
import LanguageToggle from "@/app/components/layout/LanguageToggle";
import MobileMenu from "@/app/components/layout/MobileMenu";
import PaletteButton from "@/app/components/layout/PaletteButton";
import ThemeToggle from "@/app/components/layout/ThemeToggle";
import {
  MOBILE_MENU_ID,
  NAV_IDS,
  OBSERVED_SECTIONS,
  navIsCurrent,
} from "@/app/components/layout/navItems";
import { useActiveSection } from "@/app/components/layout/useActiveSection";
import { useMobileMenu } from "@/app/components/layout/useMobileMenu";
import { buttonClasses } from "@/app/components/ui/Button";
import { CV_PATH, SHORT_NAME } from "@/app/lib/constants";
import { sectionHref } from "@/app/lib/i18n/hrefs";
import type { NavbarProps } from "@/app/types/sections";

export default function Navbar({ lang, t, showCv, onHome, logo }: Readonly<NavbarProps>) {
  const pathname = usePathname();
  const onProjects = pathname.includes("/projects");
  const active = useActiveSection(OBSERVED_SECTIONS, pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menu = useMobileMenu(toggleRef, panelRef);
  const items = NAV_IDS.map((id) => ({
    id,
    label: t.nav[id],
    href: sectionHref(lang, id, onHome),
    current: navIsCurrent(id, active, onProjects),
  }));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] border-b border-border bg-bg-base">
        <nav
          aria-label={t.navbar.ariaLabel}
          className="mx-auto flex h-bar min-w-0 max-w-page items-center gap-3 px-5 lg:gap-8 lg:px-8"
        >
          <a
            href={sectionHref(lang, "hero", onHome)}
            aria-label={t.navbar.logoAriaLabel}
            className="inline-flex min-h-11 shrink-0 items-center gap-[11px] font-display text-[1.25rem] font-medium tracking-[-0.015em] text-fg-base"
          >
            {logo}
            <span className="hidden min-[30rem]:inline">{SHORT_NAME}</span>
          </a>
          <DesktopNav items={items} />
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <PaletteButton label={t.navbar.search} />
            <LanguageToggle />
            <ThemeToggle />
            {showCv ? (
              <a
                href={CV_PATH}
                download="cv.pdf"
                className={buttonClasses("ghost", "md", "hidden px-3 xl:inline-flex")}
              >
                {t.hero.cta.downloadCv}
              </a>
            ) : null}
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-fg-muted transition-colors duration-color ease-standard hover:bg-bg-press hover:text-fg-base md:hidden"
              aria-label={menu.open ? t.navbar.closeMenu : t.navbar.openMenu}
              aria-expanded={menu.open}
              aria-controls={MOBILE_MENU_ID}
              onClick={menu.toggle}
            >
              {menu.open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
        {menu.open ? (
          <MobileMenu
            id={MOBILE_MENU_ID}
            label={t.navbar.ariaLabel}
            items={items}
            panelRef={panelRef}
            location={t.contact.location}
            cv={showCv ? { href: CV_PATH, label: t.hero.cta.downloadCv } : null}
            onNavigate={() => menu.close(false)}
          />
        ) : null}
      </header>
      {menu.open ? (
        <button
          type="button"
          tabIndex={-1}
          aria-label={t.navbar.closeMenu}
          className="fixed inset-x-0 bottom-0 top-bar z-[55] bg-bg-base/80 md:hidden"
          onClick={() => menu.close(true)}
        />
      ) : null}
    </>
  );
}
