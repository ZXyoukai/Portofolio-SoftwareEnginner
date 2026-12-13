import { Star } from "lucide-react";
import type { ReactNode } from "react";

import { formatRepoDate, formatStarCount } from "@/app/lib/github/format";
import { cn } from "@/app/lib/utils";
import type { RepoStats } from "@/app/types/content";
import type { RepoMetaSlotProps } from "@/app/types/sections";

export interface RepoMetaProps {
  stats: RepoStats;
  lang: RepoMetaSlotProps["lang"];
  labels: RepoMetaSlotProps["labels"];
}

interface MetaFact {
  key: string;
  node: ReactNode;
}

function factsFor(
  stats: RepoStats,
  lang: RepoMetaProps["lang"],
  labels: RepoMetaProps["labels"],
): MetaFact[] {
  const facts: MetaFact[] = [];
  const name = stats.name.trim();

  if (name.length > 0) {
    facts.push({
      key: "name",
      node: (
        <span translate="no" className="min-w-0 break-words text-fg-base">
          {name}
        </span>
      ),
    });
  }

  if (stats.language) {
    facts.push({
      key: "language",
      node: (
        <span className="whitespace-nowrap">
          <span className="sr-only">{labels.language} </span>
          <span translate="no">{stats.language}</span>
        </span>
      ),
    });
  }

  const updated = formatRepoDate(stats.updatedAt, lang);
  if (updated.length > 0) {
    facts.push({
      key: "updated",
      node: (
        <span className="whitespace-nowrap">
          {labels.updated} <time dateTime={stats.updatedAt}>{updated}</time>
        </span>
      ),
    });
  }

  if (stats.stars > 0) {
    const count = formatStarCount(stats.stars, lang);
    if (count.length > 0) {
      facts.push({
        key: "stars",
        node: (
          <span className="inline-flex items-center gap-1 whitespace-nowrap text-fg-base">
            <Star aria-hidden="true" className="text-signal" size={12} strokeWidth={1.5} />
            {count}
            <span className="sr-only"> {labels.stars}</span>
          </span>
        ),
      });
    }
  }

  return facts;
}

/**
 * Layout, then spacing, then type, then hover and keyboard focus inside a parent `.group`.
 */
const ROW_CLASS = [
  "flex max-w-full list-none flex-wrap items-center",
  "m-0 gap-x-3 gap-y-2 p-0",
  "text-sm text-fg-muted tabular-nums",
  "transition-colors duration-color ease-standard motion-reduce:transition-none",
  "hover:text-fg-base group-hover:text-fg-base group-focus-within:text-fg-base",
].join(" ");

/** One line: repo name, language, UTC date, stars only when the API count is above zero. */
export default function RepoMeta({ stats, lang, labels }: Readonly<RepoMetaProps>) {
  const facts = factsFor(stats, lang, labels);
  if (facts.length === 0) return null;

  return (
    <ul className={ROW_CLASS}>
      {facts.map((fact, index) => (
        <li key={fact.key} className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "size-1 shrink-0 rounded-full bg-border-strong",
              index === 0 && "hidden",
            )}
          />
          {fact.node}
        </li>
      ))}
    </ul>
  );
}
