import type { CaseStudy, DiagramBar, DiagramSpec } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

export function diagramBar(
  tone: DiagramBar["tone"],
  label: Record<Locale, string>,
  items: Record<Locale, readonly string[]>,
): DiagramBar {
  return { tone, label, items };
}

export function diagram(
  alt: Record<Locale, string>,
  bars: readonly DiagramBar[],
): DiagramSpec {
  return { bars, alt };
}

type StudyDraft = Omit<
  CaseStudy,
  "stackLegend" | "repoNote" | "period" | "liveUrl" | "metaDescription"
> & {
  stackLegend?: CaseStudy["stackLegend"];
  repoNote?: CaseStudy["repoNote"];
  period?: CaseStudy["period"];
  liveUrl?: CaseStudy["liveUrl"];
};

function clip(value: string): string {
  if (value.length <= 160) return value;
  const slice = value.slice(0, 160);
  const space = slice.lastIndexOf(" ");
  return space > 80 ? slice.slice(0, space) : slice;
}

export function defineStudy(draft: StudyDraft): CaseStudy {
  return {
    ...draft,
    metaDescription: { pt: clip(draft.card.pt), en: clip(draft.card.en) },
    stackLegend: draft.stackLegend ?? { pt: [], en: [] },
    repoNote: draft.repoNote ?? null,
    period: draft.period ?? null,
    liveUrl: draft.liveUrl ?? null,
  };
}
