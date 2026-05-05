"use client";

import { MapPin, Shield, Globe } from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { education, certifications } from "@/app/content/projects";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { cn } from "@/app/lib/utils";

const LANGUAGE_BARS = [
  { name: "Português", level: { pt: "Nativo · Fluente", en: "Native · Fluent" }, pct: 100 },
  { name: "English",   level: { pt: "B2 · Técnico",    en: "B2 · Technical"  }, pct: 80  },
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">

          {/* ── Left: vertical timeline ──────────────────────────────────── */}
          <div className="lg:col-span-2">
            <div className="relative flex flex-col gap-0">

              {/* Timeline vertical line */}
              <div
                aria-hidden="true"
                className="absolute left-4 top-4 bottom-4 w-px bg-[var(--border)]"
              />

              {education.map((item) => (
                <div key={item.id} className="relative flex gap-6 pb-10 last:pb-0">

                  {/* Timeline dot */}
                  <div className="relative z-10 shrink-0">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "w-8 h-8 rounded-full border-2 flex items-center justify-center",
                        item.current
                          ? "bg-[var(--accent)] border-[var(--accent)] shadow-lg shadow-[var(--accent)]/30"
                          : "bg-[var(--bg-card)] border-[var(--border)]"
                      )}
                    >
                      {/* Institution abbreviation */}
                      <span className={cn(
                        "text-[8px] font-black",
                        item.current ? "text-white" : "text-[var(--fg-subtle)]"
                      )}>
                        {item.institution.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Content card */}
                  <article
                    className={cn(
                      "flex-1 rounded-2xl p-5 border transition-all duration-200",
                      item.current
                        ? "bg-[var(--bg-base)] border-[var(--accent)]/30 shadow-md shadow-[var(--accent)]/5"
                        : "bg-[var(--bg-base)] border-[var(--border)] hover:border-[var(--accent)]/20"
                    )}
                  >
                    {/* Institution name — large visual anchor */}
                    <p className={cn(
                      "text-2xl font-black leading-none mb-2 tracking-tight",
                      item.current ? "text-[var(--accent)]" : "text-[var(--fg-subtle)]"
                    )}>
                      {item.institution}
                    </p>

                    <h3 className="text-sm font-semibold text-[var(--fg-base)] leading-snug">
                      {item.degree}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <span className={cn(
                        "text-xs font-medium px-2.5 py-0.5 rounded-full border",
                        item.current
                          ? "bg-[var(--accent-subtle)] text-[var(--accent)] border-[var(--accent)]/30"
                          : "bg-[var(--bg-card)] text-[var(--fg-muted)] border-[var(--border)]"
                      )}>
                        {item.current
                          ? item.period.replace("Present", t.education.current)
                          : item.period}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-[var(--fg-subtle)]">
                        <MapPin size={11} aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: certifications + languages ───────────────────────── */}
          <div className="flex flex-col gap-6">

            {/* ── Certifications ── */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--fg-subtle)] mb-4">
                {t.education.certifications}
              </h3>

              {certifications.map((cert) => (
                <article
                  key={cert.id}
                  className={cn(
                    "relative overflow-hidden rounded-2xl p-5",
                    "bg-[var(--bg-base)] border border-[var(--accent)]/20",
                    "shadow-lg shadow-[var(--accent)]/5"
                  )}
                >
                  {/* Glow accent corner */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[var(--accent)]/10 blur-xl"
                  />

                  <div className="flex items-start gap-3 relative">
                    {/* Badge icon */}
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 rounded-xl bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center shrink-0"
                    >
                      <Shield size={18} className="text-[var(--accent)]" />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[var(--fg-base)]">{cert.name}</p>
                      <p className="text-xs text-[var(--accent)] font-medium mt-0.5">{cert.issuer}</p>
                      <p className="text-xs text-[var(--fg-muted)] mt-2 leading-relaxed">
                        {t.education.certDescriptions[cert.descriptionKey]}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* ── Languages ── */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--fg-subtle)] mb-4 flex items-center gap-1.5">
                <Globe size={12} aria-hidden="true" />
                {t.education.languages}
              </h3>

              <div className="flex flex-col gap-3">
                {LANGUAGE_BARS.map((l) => (
                  <div
                    key={l.name}
                    className="p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border)]"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-sm font-semibold text-[var(--fg-base)]">
                        {l.name}
                      </span>
                      <span className="text-xs text-[var(--fg-muted)]">
                        {l.level[lang]}
                      </span>
                    </div>

                    <div
                      className="h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden"
                      role="progressbar"
                      aria-label={`${l.name} proficiency`}
                      aria-valuenow={l.pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${l.pct}%` }}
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
