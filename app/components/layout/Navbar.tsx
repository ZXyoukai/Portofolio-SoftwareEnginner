"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import ThemeToggle from "@/app/components/layout/ThemeToggle";
import LanguageToggle from "@/app/components/layout/LanguageToggle";
import { cn } from "@/app/lib/utils";

const NAV_KEYS = [
  "about",
  "skills",
  "experience",
  "projects",
  "architecture",
  "education",
  "contact",
] as const;

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navItems = NAV_KEYS.map((key) => ({
    key,
    label: t.nav[key],
    href: `#${key}`,
  }));

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[var(--bg-base)]/90 backdrop-blur-md border-b border-[var(--border)]"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        {/* Logo / initials */}
        <a
          href="#"
          aria-label="Back to top"
          className="font-mono font-bold text-lg text-[var(--accent)] hover:opacity-80 transition-opacity"
        >
          DGF<span className="text-[var(--fg-muted)]">.</span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-6" role="list">
          {navItems.map(({ key, label, href }) => (
            <li key={key}>
              <a
                href={href}
                className={cn(
                  "text-sm font-medium text-[var(--fg-muted)]",
                  "hover:text-[var(--fg-base)] transition-colors duration-200",
                  "focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-sm"
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            className={cn(
              "md:hidden flex items-center justify-center w-9 h-9 rounded-lg",
              "text-[var(--fg-muted)] hover:text-[var(--fg-base)] hover:bg-[var(--bg-card)]",
              "transition-colors duration-200"
            )}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className={cn(
            "md:hidden border-t border-[var(--border)]",
            "bg-[var(--bg-base)]/95 backdrop-blur-md"
          )}
        >
          <ul className="flex flex-col px-4 py-4 gap-1" role="list">
            {navItems.map(({ key, label, href }) => (
              <li key={key}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block py-2.5 px-3 rounded-lg text-sm font-medium",
                    "text-[var(--fg-muted)] hover:text-[var(--fg-base)] hover:bg-[var(--bg-card)]",
                    "transition-colors duration-200"
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
