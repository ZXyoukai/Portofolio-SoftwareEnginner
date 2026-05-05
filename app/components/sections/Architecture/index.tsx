"use client";

import { useState } from "react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { archDiagrams } from "@/app/content/projects";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { cn } from "@/app/lib/utils";
import type { ArchDiagram, Lang } from "@/app/types";

/** Horizontal pipeline — each layer is a column */
function PipelineDiagram({
  diagram,
  lang,
}: Readonly<{ diagram: ArchDiagram; lang: Lang }>) {
  return (
    <div
      role="img"
      aria-label={`${diagram.title[lang]} architecture diagram`}
      className="w-full overflow-x-auto pb-2"
    >
      <div className="flex items-stretch gap-0 min-w-max mx-auto w-full justify-center">
        {diagram.layers.map((layer, idx) => (
          <div key={layer.label} className="flex items-center gap-0">
            {/* Layer column */}
            <div
              className={cn(
                "flex flex-col rounded-2xl border px-5 py-4 min-w-[148px]",
                "transition-transform duration-200 hover:-translate-y-1",
                layer.color
              )}
            >
              {/* Layer name */}
              <span className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-3 whitespace-nowrap">
                {layer.label}
              </span>

              {/* Layer items */}
              <div className="flex flex-col gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono font-medium whitespace-nowrap bg-black/10 dark:bg-white/10 rounded-lg px-2.5 py-1.5 text-center"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Arrow connector */}
            {idx < diagram.layers.length - 1 && (
              <div aria-hidden="true" className="flex items-center px-1.5 shrink-0">
                <svg width="28" height="16" viewBox="0 0 28 16" fill="none" aria-hidden="true">
                  <path
                    d="M0 8H22M22 8L16 2M22 8L16 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[var(--fg-subtle)]"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Architecture() {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState(archDiagrams[0].id);

  const active = archDiagrams.find((d) => d.id === activeId) ?? archDiagrams[0];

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

        {/* ── Tab row ──────────────────────────────────────────────── */}
        <div
          role="tablist"
          aria-label="Select architecture pattern"
          className="flex flex-wrap gap-2 mb-8"
        >
          {archDiagrams.map((diagram) => (
            <button
              key={diagram.id}
              role="tab"
              aria-selected={activeId === diagram.id}
              aria-controls={`arch-panel-${diagram.id}`}
              id={`arch-tab-${diagram.id}`}
              onClick={() => setActiveId(diagram.id)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                activeId === diagram.id
                  ? "bg-[var(--accent)] text-white shadow-sm shadow-[var(--accent)]/30"
                  : "bg-[var(--bg-card)] text-[var(--fg-muted)] border border-[var(--border)] hover:border-[var(--accent)]/40 hover:text-[var(--fg-base)]"
              )}
            >
              {diagram.title[lang]}
            </button>
          ))}
        </div>

        {/* ── Active diagram panel ─────────────────────────────────── */}
        <div
          id={`arch-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`arch-tab-${active.id}`}
          className={cn(
            "rounded-2xl border border-[var(--border)]",
            "bg-[var(--bg-subtle)] p-6 sm:p-8"
          )}
        >
          {/* Panel header */}
          <div className="mb-7">
            <h3 className="text-lg font-bold text-[var(--fg-base)] mb-1">
              {active.title[lang]}
            </h3>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed max-w-2xl">
              {active.description[lang]}
            </p>
          </div>

          {/* Pipeline */}
          <PipelineDiagram diagram={active} lang={lang} />

          {/* Layer legend */}
          <div className="mt-7 pt-6 border-t border-[var(--border)] flex flex-wrap gap-3">
            {active.layers.map((layer) => (
              <div key={layer.label} className="flex items-center gap-2">
                <span className={cn("w-2.5 h-2.5 rounded-full border", layer.color)} />
                <span className="text-xs text-[var(--fg-muted)]">{layer.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
