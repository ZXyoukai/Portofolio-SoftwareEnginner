"use client";

import { useState } from "react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { projects } from "@/app/content/projects";
import SectionHeader from "@/app/components/ui/SectionHeader";
import ProjectCard from "@/app/components/sections/Projects/ProjectCard";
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
        <SectionHeader
          title={t.projects.sectionTitle}
          subtitle={t.projects.subtitle}
        />

        {/* ── Filter tabs ──────────────────────────────────────── */}
        <div
          role="tablist"
          aria-label="Filter projects by type"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {filters.map(({ key, label }) => (
            <button
              key={key}
              role="tab"
              aria-selected={active === key}
              onClick={() => setActive(key)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150",
                active === key
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--bg-card)] text-[var(--fg-muted)] hover:text-[var(--fg-base)] border border-[var(--border)]"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ── Project grid ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              githubRepo={null}
              viewOnGithub={t.projects.viewOnGithub}
              githubComingSoon={t.projects.githubComingSoon}
              architectureDiagram={t.projects.architectureDiagram}
              imageComingSoon={t.projects.imageComingSoon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
