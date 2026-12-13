import type { Locale } from "@/app/types/locale";

export type ProjectTag =
  | "api"
  | "infrastructure"
  | "hackathon"
  | "mobile"
  | "curriculum";

/** `featured` entra no destaque. Todos os projectos entram no índice. */
export type Visibility = "featured" | "published";

export interface RepoLink {
  url: string;
  name: string;
}

export interface DiagramBar {
  tone: 0 | 1 | 2 | 3;
  label: Record<Locale, string>;
  /** Itens do diagrama por idioma. */
  items: Record<Locale, readonly string[]>;
}

export interface DiagramSpec {
  bars: readonly DiagramBar[];
  alt: Record<Locale, string>;
}

/** Every id has its own drawing in `lib/sona/shapes.ts`. */
export type StudyId =
  | "inception"
  | "mapazzz"
  | "rcs-bi"
  | "webserv"
  | "rcs-network-monitor"
  | "born2beroot"
  | "netpractice"
  | "42route"
  | "kenda-app";

export interface CaseStudy {
  id: StudyId;
  visibility: Visibility;
  tags: readonly ProjectTag[];
  title: Record<Locale, string>;
  caseTitle: Record<Locale, string>;
  card: Record<Locale, string>;
  metaDescription: Record<Locale, string>;
  kindLabel: Record<Locale, string>;
  period: Record<Locale, string> | null;
  context: Record<Locale, string>;
  problem: Record<Locale, string>;
  built: Record<Locale, string>;
  constraints: Record<Locale, readonly string[]>;
  stack: readonly string[];
  stackLegend: Record<Locale, readonly string[]>;
  result: Record<Locale, string>;
  repos: readonly RepoLink[];
  repoNote: Record<Locale, string> | null;
  /**
   * Homepage pública, quando a fonte a publica.
   * Fora de `repos`, para não ir parar à API do GitHub.
   */
  liveUrl: string | null;
  diagram: DiagramSpec | null;
}

export interface ExperienceEntry {
  id: "bulir" | "42luanda" | "himersus";
  company: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  location: Record<Locale, string>;
  current: boolean;
  summary: Record<Locale, string>;
  bullets: Record<Locale, readonly string[]>;
}

export interface SkillGroupData {
  id: "work" | "curriculum" | "declared" | "site";
  skills: readonly string[];
}

export interface RepoStats {
  stars: number;
  language: string | null;
  updatedAt: string;
  name: string;
}
