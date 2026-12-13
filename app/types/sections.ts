import type { ReactNode } from "react";

import type {
  CaseStudy,
  ExperienceEntry,
  ProjectTag,
  SkillGroupData,
} from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

export interface HeroProps {
  lang: Locale;
  hero: Dictionary["hero"];
  common: Dictionary["common"];
  showCv: boolean;
}

export interface WorkProps {
  lang: Locale;
  work: Dictionary["work"];
  projects: Dictionary["projects"];
  studies: readonly CaseStudy[];
}

export interface RequestProps {
  request: Dictionary["request"];
}

export interface ProjectArchiveProps {
  lang: Locale;
  projects: Dictionary["projects"];
  common: Dictionary["common"];
  studies: readonly CaseStudy[];
  activeTag: ProjectTag | "all";
}

export interface ExperienceProps {
  lang: Locale;
  copy: Dictionary["experience"];
  jobs: readonly ExperienceEntry[];
  metrics: Dictionary["metrics"];
  /** `getArchiveStudies().length`. */
  projectCount: number;
  /** Sum of `skillGroups[].skills.length`. */
  technologyCount: number;
}

export interface SkillsProps {
  lang: Locale;
  copy: Dictionary["skills"];
  groups: readonly SkillGroupData[];
}

export interface PathProps {
  lang: Locale;
  path: Dictionary["path"];
  studies: readonly CaseStudy[];
}

export interface ContactProps {
  lang: Locale;
  contact: Dictionary["contact"];
  common: Dictionary["common"];
}

export interface CaseStudyViewProps {
  lang: Locale;
  chrome: Dictionary["caseStudy"];
  projects: Dictionary["projects"];
  contact: Dictionary["contact"];
  common: Dictionary["common"];
  study: CaseStudy;
  next: readonly CaseStudy[];
  showCv: boolean;
}

export interface RepoMetaSlotProps {
  githubUrl: string | null;
  lang: Locale;
  labels: Pick<Dictionary["projects"], "stars" | "updated" | "language">;
}

export interface NavbarProps {
  lang: Locale;
  t: Dictionary;
  showCv: boolean;
  onHome: boolean;
  /** Rendered on the server: the drawing code stays out of the browser bundle. */
  logo: ReactNode;
}

export interface FooterProps {
  lang: Locale;
  t: Dictionary;
  showCv: boolean;
  featured: readonly CaseStudy[];
  webserv: CaseStudy;
}

export interface CommandProviderProps {
  studies: readonly CaseStudy[];
  showCv: boolean;
  children: ReactNode;
}
