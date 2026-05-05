"use client";

import { GraduationCap, MapPin, Shield, Globe } from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { education, certifications } from "@/app/content/projects";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { cn } from "@/app/lib/utils";

const LANGUAGES = [
  { name: "Português", level: { pt: "Nativo · Fluente", en: "Native · Fluent" }, width: "w-full" },
  { name: "English",   level: { pt: "B2 · Técnico",    en: "B2 · Technical" }, width: "w-4/5"  },
] as const;

export default function Education() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="education"
      aria-label={t.education.sectionTitle}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-subtle)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={t.education.sectionTitle} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Education cards ──────────────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {education.map((item) => (
              <article
                key={item.id}
                className={cn(
                  "flex gap-4 p-5 rounded-2xl",
                  "bg-[var(--bg-base)] border border-[var(--border)]",
                  "hover:border-[var(--accent)]/40 transition-colors duration-200"
                )}
              >
                {/* Icon */}
                <div
                  aria-hidden="true"
                  className="shrink-0 w-10 h-10 rounded-xl bg-[var(--accent-subtle)] border border-[var(--accent)]/20 flex items-center justify-center mt-0.5"
                >
                  <GraduationCap size={18} className="text-[var(--accent)]" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--fg-base)]">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent)] mt-0.5">
                        {item.institution}
                      </p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                      <span
                        className={cn(
                          "text-xs font-medium px-2.5 py-0.5 rounded-full",
                          item.current
                            ? "bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30"
                            : "bg-[var(--bg-card)] text-[var(--fg-muted)] border border-[var(--border)]"
                        )}
                      >
                        {item.current
                          ? item.period.replace("Present", t.education.current)
                          : item.period}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[var(--fg-subtle)]">
                        <MapPin size={11} aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* ── Right column: Certifications + Languages ─────────── */}
          <div className="flex flex-col gap-6">

            {/* Certifications */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-3">
                {t.education.certifications}
              </h3>
              <div className="flex flex-col gap-3">
                {certifications.map((cert) => (
                  <article
                    key={cert.id}
                    className={cn(
                      "flex gap-3 p-4 rounded-xl",
                      "bg-[var(--bg-base)] border border-[var(--border)]",
                      "hover:border-[var(--accent)]/40 transition-colors duration-200"
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className="shrink-0 w-9 h-9 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent)]/20 flex items-center justify-center"
                    >
                      <Shield size={16} className="text-[var(--accent)]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--fg-base)]">
                        {cert.name}
                      </p>
                      <p className="text-xs text-[var(--fg-muted)] mt-0.5">
                        {cert.issuer}
                      </p>
                      <p className="text-xs text-[var(--fg-subtle)] mt-1 leading-relaxed">
                        {t.education.certDescriptions[cert.descriptionKey]}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-3">
                <Globe size={12} className="inline mr-1.5" aria-hidden="true" />
                {t.education.languages}
              </h3>
              <div className="flex flex-col gap-3">
                {LANGUAGES.map((l) => (
                  <div
                    key={l.name}
                    className={cn(
                      "p-4 rounded-xl",
                      "bg-[var(--bg-base)] border border-[var(--border)]"
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-[var(--fg-base)]">
                        {l.name}
                      </span>
                      <span className="text-xs text-[var(--fg-muted)]">
                        {l.level[lang]}
                      </span>
                    </div>
                    {/* Proficiency bar */}
                    <div
                      className="h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden"
                      role="progressbar"
                      aria-label={`${l.name} proficiency`}
                      aria-valuenow={l.width === "w-full" ? 100 : 80}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className={cn(
                          "h-full rounded-full bg-[var(--accent)]",
                          l.width
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
