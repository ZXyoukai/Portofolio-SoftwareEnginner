"use client";

import { useLanguage } from "@/app/hooks/useLanguage";
import { skillGroups } from "@/app/content/skills";
import { SKILL_ICON_MAP } from "@/app/content/skillIcons";
import SectionHeader from "@/app/components/ui/SectionHeader";
import type { Skill } from "@/app/types";

// ── Row configuration ───────────────────────────────────────────────────────
// Three rows each combining related categories; alternating scroll direction
// gives visual depth without being overwhelming.
interface RowConfig {
  skills: Skill[];
  direction: "left" | "right";
  duration: number; // seconds
}

const ROW_CONFIGS: Readonly<RowConfig[]> = [
  {
    skills: [
      ...skillGroups[0].skills, // languages
      ...skillGroups[1].skills, // backend
    ],
    direction: "left",
    duration: 30,
  },
  {
    skills: [
      ...skillGroups[2].skills, // frontend
      ...skillGroups[3].skills, // infrastructure
      ...skillGroups[4].skills, // databases
    ],
    direction: "right",
    duration: 42,
  },
  {
    skills: [
      ...skillGroups[5].skills, // devops
      ...skillGroups[6].skills, // testing
      ...skillGroups[7].skills, // architecture
    ],
    direction: "left",
    duration: 36,
  },
];

// ── SkillPill ───────────────────────────────────────────────────────────────

function SkillPill({ skill }: Readonly<{ skill: Skill }>) {
  const Icon = SKILL_ICON_MAP[skill.name];

  return (
    <div
      className={[
        "inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl",
        "bg-[var(--bg-card)] border border-[var(--border)]",
        "hover:border-[var(--accent)]/50 hover:bg-[var(--bg-subtle)]",
        // transition-colors only — avoids compositor layer promotion from scale/shadow
        "transition-colors duration-200",
        "whitespace-nowrap select-none cursor-default",
      ].join(" ")}
    >
      {Icon && (
        <span aria-hidden="true" className="shrink-0 text-[var(--accent)] leading-none">
          <Icon size={16} />
        </span>
      )}
      <span className="text-sm font-medium text-[var(--fg-muted)]">{skill.name}</span>
    </div>
  );
}

// ── MarqueeRow ──────────────────────────────────────────────────────────────

interface MarqueeRowProps {
  skills: Skill[];
  direction: "left" | "right";
  duration: number;
}

function MarqueeRow({ skills, direction, duration }: Readonly<MarqueeRowProps>) {
  // Duplicate items so the second copy seamlessly follows the first
  const doubled = [...skills, ...skills];

  return (
    // aria-hidden: the marquee is purely decorative; skills are already
    // communicated via the section heading and visible text in each pill.
    <div className="relative overflow-hidden group py-1" aria-hidden="true">
      {/* Left fade mask */}
      <div
        className="absolute inset-y-0 left-0 w-16 sm:w-28 z-10 pointer-events-none
          bg-gradient-to-r from-[var(--bg-base)] to-transparent"
      />
      {/* Right fade mask */}
      <div
        className="absolute inset-y-0 right-0 w-16 sm:w-28 z-10 pointer-events-none
          bg-gradient-to-l from-[var(--bg-base)] to-transparent"
      />

      {/* Scrolling strip */}
      <div
        className="marquee-strip flex items-center gap-3 w-max
          group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee-${direction} ${duration}s linear infinite`,
        }}
      >
        {doubled.map((skill, i) => (
          // key: index-suffixed to prevent conflicts between the two copies
          <SkillPill key={`${skill.name}-${i}`} skill={skill} />
        ))}
      </div>
    </div>
  );
}

// ── Section ─────────────────────────────────────────────────────────────────

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      aria-label={t.skills.sectionTitle}
      className="py-24 overflow-hidden"
    >
      {/* Centred header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.skills.sectionTitle}
          subtitle={t.skills.subtitle}
        />
      </div>

      {/* Three full-bleed marquee strips */}
      <div className="flex flex-col gap-4">
        {ROW_CONFIGS.map((row, i) => (
          <MarqueeRow
            key={i}
            skills={row.skills}
            direction={row.direction}
            duration={row.duration}
          />
        ))}
      </div>
    </section>
  );
}
