"use client";

import { useLanguage } from "@/app/hooks/useLanguage";
import { experiences } from "@/app/content/projects";
import SectionHeader from "@/app/components/ui/SectionHeader";
import ScrollReveal from "@/app/components/ui/ScrollReveal";
import TimelineItem from "@/app/components/sections/Experience/TimelineItem";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      aria-label={t.experience.sectionTitle}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-subtle)]"
    >
      <div className="max-w-3xl mx-auto">

        {/* ── Section header slides up ───────────────────────── */}
        <ScrollReveal>
          <SectionHeader title={t.experience.sectionTitle} align="left" />
        </ScrollReveal>

        {/* ── Timeline items slide in from left, staggered ───── */}
        <div role="list" aria-label="Work experience timeline">
          {experiences.map((item, idx) => (
            <div key={item.id} role="listitem">
              <ScrollReveal direction="left" delay={idx * 120}>
                <TimelineItem
                  item={item}
                  present={t.experience.present}
                  isLast={idx === experiences.length - 1}
                />
              </ScrollReveal>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
