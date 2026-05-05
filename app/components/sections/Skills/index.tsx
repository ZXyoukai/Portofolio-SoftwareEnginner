"use client";

import { useState } from "react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { skillGroups } from "@/app/content/skills";
import SectionHeader from "@/app/components/ui/SectionHeader";
import SkillBadge from "@/app/components/sections/Skills/SkillBadge";
import { cn } from "@/app/lib/utils";
import type { SkillCategory } from "@/app/types";

export default function Skills() {
  const { t } = useLanguage();
  const [active, setActive] = useState<SkillCategory | "all">("all");

  const categories = skillGroups.map((g) => g.category);

  const visibleGroups =
    active === "all"
      ? skillGroups
      : skillGroups.filter((g) => g.category === active);

  return (
    <section
      id="skills"
      aria-label={t.skills.sectionTitle}
      className="py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={t.skills.sectionTitle} />

        {/* ── Category filter tabs ──────────────────────────────────── */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <button
            role="tab"
            aria-selected={active === "all"}
            onClick={() => setActive("all")}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150",
              active === "all"
                ? "bg-[var(--accent)] text-white"
                : "bg-[var(--bg-card)] text-[var(--fg-muted)] hover:text-[var(--fg-base)] border border-[var(--border)]"
            )}
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150",
                active === cat
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--bg-card)] text-[var(--fg-muted)] hover:text-[var(--fg-base)] border border-[var(--border)]"
              )}
            >
              {t.skills.categories[cat]}
            </button>
          ))}
        </div>

        {/* ── Skill groups ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleGroups.map((group) => (
            <article
              key={group.category}
              className={cn(
                "flex flex-col gap-3 p-5 rounded-xl",
                "bg-[var(--bg-subtle)] border border-[var(--border)]",
                "hover:border-[var(--accent)]/30 transition-colors duration-200"
              )}
            >
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t.skills.categories[group.category]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillBadge key={skill.name} name={skill.name} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
