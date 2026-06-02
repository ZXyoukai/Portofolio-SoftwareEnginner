"use client";

import {
  Zap,
  Users,
  Trophy,
  Layers,
  Lightbulb,
  BookOpen,
  MessageSquare,
  Target,
  Star,
  Clock,
} from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import SectionHeader from "@/app/components/ui/SectionHeader";
import ScrollReveal from "@/app/components/ui/ScrollReveal";
import photo from "@/public/photos.png";
import { cn } from "@/app/lib/utils";
import Image from "next/image";

const SOFT_SKILL_ICONS = [Zap, BookOpen, Users, MessageSquare, Target, Clock];

const METRIC_ICONS = { yearsExp: Star, companies: Layers, hackathons: Trophy, techs: Lightbulb };

export default function About() {
  const { t } = useLanguage();
  const metrics = t.about.metrics;
  const metricLabels = t.about.metricLabels;

  const metricEntries: Array<{ key: keyof typeof metrics; icon: React.ElementType }> = [
    { key: "yearsExp",  icon: METRIC_ICONS.yearsExp },
    { key: "companies", icon: METRIC_ICONS.companies },
    { key: "hackathons",icon: METRIC_ICONS.hackathons },
    { key: "techs",     icon: METRIC_ICONS.techs },
  ];

  return (
    <section
      id="about"
      aria-label={t.about.sectionTitle}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-subtle)]"
    >
      <div className="max-w-6xl mx-auto">

        {/* ── Section header slides up ───────────────────────── */}
        <ScrollReveal>
          <SectionHeader title={t.about.sectionTitle} />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ── Left column slides in from the left ───────────── */}
          <ScrollReveal direction="left" delay={80}>
            <div className="flex flex-col gap-8">

              {/* Avatar */}
              <div className="flex justify-center lg:justify-start">
                <div
                  aria-label="Profile photo placeholder"
                  className={cn(
                    "relative w-64 h-64 sm:w-64 sm:h-64",
                    "bg-[var(--bg-card)]",
                    "flex items-center justify-center overflow-hidden"
                  )}
                >
                  <Image
                    src={photo}
                    alt="Profile photo"
                    className="w-full h-full object-cover rounded-md"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-28 h-28 bg-[var(--accent)] opacity-10"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 w-28 h-28 bg-[var(--accent)] opacity-10"
                  />
                </div>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-4">
                {metricEntries.map(({ key, icon: Icon }) => (
                  <article
                    key={key}
                    className={cn(
                      "flex flex-col gap-1 p-4",
                      "bg-[var(--bg-card)] border-l-2 border-[var(--accent)]/30",
                      "hover:border-[var(--accent)] transition-colors duration-200"
                    )}
                  >
                    <Icon size={18} className="text-[var(--accent)]" aria-hidden="true" />
                    <span className="text-2xl font-bold text-[var(--fg-base)]">
                      {metrics[key]}
                    </span>
                    <span className="text-xs text-[var(--fg-muted)]">
                      {metricLabels[key]}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* ── Right column slides in from the right ─────────── */}
          <ScrollReveal direction="right" delay={160}>
            <div className="flex flex-col gap-8">

              {/* Summary */}
              <div>
                <p className="text-[var(--fg-muted)] leading-relaxed text-base md:text-lg">
                  {t.about.summary}
                </p>
              </div>

              {/* Soft skills */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-4">
                  {t.about.softSkillsTitle}
                </h3>
                <ul className="flex flex-col gap-2" role="list">
                  {t.about.softSkills.map((skill, i) => {
                    const Icon = SOFT_SKILL_ICONS[i % SOFT_SKILL_ICONS.length];
                    return (
                      <li
                        key={skill}
                        className="flex items-center gap-3 text-sm text-[var(--fg-muted)]"
                      >
                        <Icon
                          size={15}
                          className="shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Contact quick links */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="mailto:domingosfrancos@outlook.com"
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium",
                    "border-b border-[var(--border)] text-[var(--fg-muted)]",
                    "hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  )}
                >
                  domingosfrancos@outlook.com
                </a>
                <a
                  href="https://linkedin.com/in/domingos-germano-franco-231550296"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in new tab)"
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium",
                    "border-b border-[var(--border)] text-[var(--fg-muted)]",
                    "hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  )}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
