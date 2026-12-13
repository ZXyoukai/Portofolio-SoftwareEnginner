import type { Locale } from "@/app/types/locale";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  common: { opensInNewTab: string };
  navbar: {
    ariaLabel: string;
    skipToContent: string;
    logoAriaLabel: string;
    openMenu: string;
    closeMenu: string;
    search: string;
  };
  themeToggle: { label: string };
  languageToggle: {
    groupLabel: string;
    options: Record<Locale, { short: string; name: string }>;
  };
  nav: {
    work: string;
    experience: string;
    skills: string;
    path: string;
    contact: string;
  };
  hero: {
    name: string;
    title: string;
    byline: string;
    tagline: string;
    availabilityStatus: string;
    cta: { projects: string; contact: string; github: string; downloadCv: string };
  };
  /** Faixa factual. Os contadores de projectos e de tecnologias vêm dos dados. EMENDAS L5. */
  metrics: {
    ariaLabel: string;
    yearsValue: string;
    yearsLabel: string;
    projectsLabel: string;
    technologiesLabel: string;
    fixCycleValue: string;
    fixCycleLabel: string;
  };
  work: {
    title: string;
    lede: string;
    /** Accessible name of the project index. */
    listLabel: string;
  };
  /** The page load, measured in the visitor's browser. */
  request: {
    title: string;
    caption: string;
    total: string;
    again: string;
    sending: string;
    failed: string;
    unavailable: string;
    unmeasured: string;
    /** Shown only when scripts are off. */
    noScript: string;
    measured: string;
    reused: string;
    stations: Record<"browser" | "dns" | "connection" | "server", string>;
    phases: Record<
      "dns" | "connection" | "server" | "download" | "page",
      { name: string; note: string }
    >;
  };
  experience: {
    title: string;
    subtitle: string;
    /** Opens the bullets of one job. */
    details: string;
  };
  projects: {
    archiveTitle: string;
    indexTitle: string;
    indexLede: string;
    filters: {
      all: string;
      api: string;
      infrastructure: string;
      hackathon: string;
      mobile: string;
      curriculum: string;
    };
    filterLabel: string;
    emptyFilter: string;
    ctaCase: string;
    ctaCode: string;
    /** Só o homepage público do RCS Smart BI. */
    ctaLive: string;
    stars: string;
    updated: string;
    language: string;
  };
  skills: {
    title: string;
    subtitle: string;
    groups: { work: string; curriculum: string; declared: string; site: string };
    groupNotes: { work: string; curriculum: string; declared: string; site: string };
  };
  path: {
    title: string;
    paragraphs: readonly [string, string, string];
    photoAlt: string;
    photoCaption: string;
    curriculumTitle: string;
    school42: string;
    oscarRibas: string;
    isc2Title: string;
    isc2: string;
    languagesLabel: string;
    languages: string;
    linux: string;
    softSkillsTitle: string;
    softSkills: readonly string[];
    linkedin: string;
  };
  contact: {
    title: string;
    /** The question that opens the section. `title` names it in the menu. */
    headline: string;
    subtitle: string;
    direct: string;
    phoneLabel: string;
    emailLabel: string;
    location: string;
    form: {
      ariaLabel: string;
      name: string;
      email: string;
      message: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      submit: string;
      mailSubject: string;
      success: string;
      successHint: string;
      summary: string;
      mailtoFailed: string;
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        messageRequired: string;
      };
    };
  };
  footer: {
    ariaLabel: string;
    workTitle: string;
    connect: string;
    madeWith: string;
    /** Credit for the one-line drawings. */
    drawings: string;
    rights: string;
  };
  caseStudy: {
    context: string;
    problem: string;
    built: string;
    constraints: string;
    diagram: string;
    stack: string;
    result: string;
    code: string;
    next: string;
    contactAbout: string;
  };
  notFound: {
    codeLabel: string;
    title: string;
    body: string;
    ctaHome: string;
    ctaWork: string;
    ctaContact: string;
    metaTitle: string;
    metaDescription: string;
  };
  error: { title: string; body: string; retry: string };
  command: {
    label: string;
    placeholder: string;
    empty: string;
    groups: { go: string; projects: string; actions: string; outside: string };
    actions: {
      theme: string;
      langPt: string;
      langEn: string;
      copyEmail: string;
      copied: string;
      copyFailed: string;
      downloadCv: string;
    };
  };
  easterEgg: { sudo: string };
  uses: { title: string; lede: string; linux: string; ctaContact: string };
  mobileBar: { contact: string };
}
