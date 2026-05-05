// ─── Language ─────────────────────────────────────────────────────────────

export type Lang = "pt" | "en";

// ─── Theme ────────────────────────────────────────────────────────────────

export type Theme = "light" | "dark";

// ─── Navigation ───────────────────────────────────────────────────────────

export interface NavItem {
  key: string;
  href: string;
}

// ─── Skills ───────────────────────────────────────────────────────────────

export type SkillCategory =
  | "languages"
  | "backend"
  | "frontend"
  | "infrastructure"
  | "databases"
  | "devops"
  | "testing"
  | "architecture";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface SkillGroup {
  category: SkillCategory;
  /** i18n key for the category label — resolved via useLanguage */
  labelKey: string;
  skills: Skill[];
}

// ─── Experience ───────────────────────────────────────────────────────────

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  /** e.g. "Jan 2026 – Present" */
  period: string;
  location: string;
  bullets: string[];
  current: boolean;
}

// ─── Projects ─────────────────────────────────────────────────────────────

export type ProjectType = "backend" | "infrastructure" | "hackathon" | "fullstack";

/** A visual layer inside an architecture diagram */
export interface ArchLayer {
  label: string;
  /** Tailwind colour classes applied to the layer block */
  color: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  /** Bilingual description — access via project.description[lang] */
  description: Record<Lang, string>;
  stack: string[];
  type: ProjectType;
  githubUrl: string | null;
  /** When true, renders an ArchDiagram instead of an image */
  hasArchDiagram: boolean;
  /** Simplified arch layers shown inside the ProjectCard */
  archLayers?: ArchLayer[];
  /** Path to image — null until user provides one */
  imageUrl: string | null;
  featured: boolean;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  html_url: string;
  updated_at: string;
  topics: string[];
}

// ─── Architecture Diagrams ────────────────────────────────────────────────

export interface ArchDiagram {
  id: string;
  /** Bilingual title */
  title: Record<Lang, string>;
  /** Bilingual short description */
  description: Record<Lang, string>;
  layers: ArchLayer[];
}

// ─── Education ────────────────────────────────────────────────────────────

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  current: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  descriptionKey: string;
}

// ─── Contact ──────────────────────────────────────────────────────────────

export interface ContactLink {
  id: string;
  label: string;
  href: string;
  /** lucide-react icon name */
  icon: string;
}

// ─── Content / i18n ───────────────────────────────────────────────────────

export interface PortfolioContent {
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    architecture: string;
    education: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    tagline: string;
    cta: {
      downloadCv: string;
      github: string;
      contact: string;
    };
  };
  about: {
    sectionTitle: string;
    summary: string;
    metrics: {
      yearsExp: string;
      companies: string;
      hackathons: string;
      techs: string;
    };
    metricLabels: {
      yearsExp: string;
      companies: string;
      hackathons: string;
      techs: string;
    };
    softSkillsTitle: string;
    softSkills: string[];
  };
  skills: {
    sectionTitle: string;
    subtitle: string;
    categories: Record<SkillCategory, string>;
  };
  experience: {
    sectionTitle: string;
    present: string;
  };
  projects: {
    sectionTitle: string;
    subtitle: string;
    filters: {
      all: string;
      backend: string;
      infrastructure: string;
      hackathon: string;
      fullstack: string;
    };
    viewOnGithub: string;
    githubComingSoon: string;
    architectureDiagram: string;
    imageComingSoon: string;
  };
  architecture: {
    sectionTitle: string;
    subtitle: string;
  };
  education: {
    sectionTitle: string;
    current: string;
    certifications: string;
    languages: string;
    certDescriptions: Record<string, string>;
  };
  contact: {
    sectionTitle: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      success: string;
    };
    location: string;
  };
  footer: {
    madeWith: string;
    rights: string;
  };
}
