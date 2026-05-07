"use client";

import { useState } from "react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { projects } from "@/app/content/projects";
import SectionHeader from "@/app/components/ui/SectionHeader";
import ProjectCard from "@/app/components/sections/Projects/ProjectCard";
import ScrollReveal from "@/app/components/ui/ScrollReveal";
import { cn } from "@/app/lib/utils";
import type { ProjectType } from "@/app/types";

type Filter = "all" | ProjectType;

export default function Projects() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState<Filter>("all");

  const filters: Array<{ key: Filter; label: string }> = [
    { key: "all",            label: t.projects.filters.all },
    { key: "backend",        label: t.projects.filters.backend },
    { key: "infrastructure", label: t.projects.filters.infrastructure },
    { key: "hackathon",      label: t.projects.filters.hackathon },
  ];

  const visible =
    active === "all"
      ? projects
      : projects.filter((p) => p.type === active);

  return (
    <section
      id="projects"
      aria-label={t.projects.sectionTitle}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-subtle)]"
    >
      <div className="max-w-6xl mx-auto">

        {/* ── Section header slides up ───────────────────────── */}
        <ScrollReveal>
          <SectionHeader
            title={t.projects.sectionTitle}
            subtitle={t.projects.subtitle}
          />
        </ScrollReveal>

        {/* ── Filter tabs — editorial underline style ────────── */}
        <ScrollReveal delay={80}>
          <div
            role="tablist"
            aria-label="Filter projects by type"
            className="flex flex-wrap gap-x-6 gap-y-2 mb-10"
          >
            {filters.map(({ key, label }) => (
              <button
                key={key}
                role="tab"
                aria-selected={active === key}
                onClick={() => setActive(key)}
                className={cn(
                  "pb-2 text-sm font-medium border-b-2 transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2",
                  active === key
                    ? "text-[var(--fg-base)] border-[var(--accent)]"
                    : [
                        "text-[var(--fg-subtle)] border-transparent",
                        "hover:text-[var(--fg-muted)] hover:border-[var(--border-strong)]",
                      ]
                )}
              >
                {label}
              </button>
            ))}

            {/* Visible project count — understated context */}
            <span className="ml-auto self-center text-xs text-[var(--fg-subtle)] tabular-nums">
              {visible.length}
            </span>
          </div>
        </ScrollReveal>

        {/* ── Project grid — key remounts on filter → re-triggers reveal ─ */}
        <div
          key={active}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {visible.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 75}>
              <ProjectCard
                project={project}
                lang={lang}
                githubRepo={null}
                viewOnGithub={t.projects.viewOnGithub}
                githubComingSoon={t.projects.githubComingSoon}
              />
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
