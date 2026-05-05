"use client";

import { useLanguage } from "@/app/hooks/useLanguage";
import { archDiagrams } from "@/app/content/projects";
import SectionHeader from "@/app/components/ui/SectionHeader";
import DiagramCard from "@/app/components/sections/Architecture/DiagramCard";

export default function Architecture() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="architecture"
      aria-label={t.architecture.sectionTitle}
      className="py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title={t.architecture.sectionTitle}
          subtitle={t.architecture.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {archDiagrams.map((diagram) => (
            <DiagramCard key={diagram.id} diagram={diagram} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
