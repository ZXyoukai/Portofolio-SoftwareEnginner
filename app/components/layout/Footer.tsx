"use client";

import { Mail } from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { cn } from "@/app/lib/utils";
import { EMAIL, LINKEDIN_URL, GITHUB_PROFILE_URL } from "@/app/lib/constants";

/** GitHub SVG mark — lucide-react removed the trademark icon */
function GithubMark({ size = 15 }: Readonly<{ size?: number }>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.465-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .319.217.694.825.576C20.565 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

/** LinkedIn SVG mark — lucide-react removed trademark icons */
function LinkedinMark({ size = 15 }: Readonly<{ size?: number }>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

const NAV_KEYS = [
  "about",
  "skills",
  "experience",
  "projects",
  "architecture",
  "education",
  "contact",
] as const;

type NavKey = (typeof NAV_KEYS)[number];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer
      aria-label="Site footer"
      className={cn(
        "border-t border-[var(--border)]",
        "bg-[var(--bg-subtle)]",
        "py-12 px-4 sm:px-6 lg:px-8"
      )}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">

          {/* Brand */}
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-[var(--fg-base)]">
              Domingos Germano Franco
            </p>
            <p className="text-xs text-[var(--fg-subtle)]">
              Software Engineer · Backend Developer
            </p>
            <p className="text-xs text-[var(--fg-subtle)]">
              Luanda, Angola
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_KEYS.map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className={cn(
                      "text-xs text-[var(--fg-muted)]",
                      "hover:text-[var(--accent)] transition-colors duration-150",
                      "focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 rounded-sm"
                    )}
                  >
                    {t.nav[key as NavKey]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--fg-subtle)]">
              Connect
            </p>
            <div className="flex gap-3">
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center",
                  "bg-[var(--bg-base)] border border-[var(--border)]",
                  "hover:border-[var(--accent)]/50 hover:text-[var(--accent)]",
                  "text-[var(--fg-muted)] transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                )}
              >
                <Mail size={15} aria-hidden="true" />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in new tab)"
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center",
                  "bg-[var(--bg-base)] border border-[var(--border)]",
                  "hover:border-[var(--accent)]/50 hover:text-[var(--accent)]",
                  "text-[var(--fg-muted)] transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                )}
              >
                <LinkedinMark size={15} />
              </a>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in new tab)"
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center",
                  "bg-[var(--bg-base)] border border-[var(--border)]",
                  "hover:border-[var(--accent)]/50 hover:text-[var(--accent)]",
                  "text-[var(--fg-muted)] transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                )}
              >
                <GithubMark size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={cn(
          "pt-6 border-t border-[var(--border)]",
          "flex flex-col sm:flex-row items-center justify-between gap-2",
          "text-xs text-[var(--fg-subtle)]"
        )}>
          <p>© {year} Domingos Germano Franco. {t.footer.rights}.</p>
          <p>{t.footer.madeWith}.</p>
        </div>
      </div>
    </footer>
  );
}
