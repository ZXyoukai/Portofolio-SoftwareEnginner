import type { Dictionary } from "@/app/types/dictionary";

export const en = {
  meta: {
    title: "Domingos Germano Franco — Backend in Luanda",
    description:
      "Backend engineer in Luanda. NestJS APIs at Bulir, k6 load tests, AWS and New Relic. Software projects at 42 Luanda.",
    ogTitle: "Backend that gets measured before it ships.",
    ogDescription:
      "Domingos Germano Franco, backend in Luanda. NestJS, k6, AWS, New Relic. GitHub: ZXyoukai.",
  },
  common: { opensInNewTab: "opens in a new tab" },
  navbar: {
    ariaLabel: "Main navigation",
    skipToContent: "Skip to content",
    logoAriaLabel: "Domingos Franco, home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    search: "Search",
  },
  themeToggle: { label: "Toggle theme" },
  languageToggle: {
    groupLabel: "Choose language",
    options: {
      pt: { short: "PT", name: "Português" },
      en: { short: "EN", name: "English" },
    },
  },
  nav: {
    work: "Work",
    experience: "Experience",
    skills: "Skills",
    path: "Path",
    contact: "Contact",
  },
  hero: {
    name: "Domingos Germano Franco",
    title: "Software Engineer · Backend Developer",
    byline: "Software engineering · Luanda, Angola",
    tagline:
      "I work on backend systems at Bulir Technology. I build NestJS APIs and use k6 to see how they hold up under load.",
    availabilityStatus: "Available for remote and on-site opportunities",
    cta: {
      projects: "View projects",
      contact: "Contact",
      github: "GitHub",
      downloadCv: "Download CV",
    },
  },
  metrics: {
    ariaLabel: "Figures from the profile",
    yearsValue: "Almost 4",
    yearsLabel: "years",
    projectsLabel: "projects",
    technologiesLabel: "technologies",
    fixCycleValue: "~30%",
    fixCycleLabel: "shorter fix cycle at Himersus",
  },
  work: {
    title: "Work",
    lede: "APIs, infrastructure and 42 Luanda projects. Each case shows how the system was put together.",
    listLabel: "Project index",
  },
  request: {
    title: "This request",
    caption:
      "Follow the round trip from browser to server and back. Send another request to see how long it takes on your device.",
    total: "Total time",
    again: "Send another request",
    sending: "Sending…",
    failed: "The request did not finish. Check your connection and try again.",
    unavailable: "No measurement for this page yet. Send a request to see one.",
    unmeasured: "The server replied, but the browser did not share the timings.",
    noScript: "This animation and its numbers need JavaScript, which is turned off.",
    measured: "Timings come from the browser. The total includes any wait between steps.",
    reused:
      "The connection was already open, so this request did not spend time on it again.",
    stations: {
      browser: "Browser",
      dns: "DNS",
      connection: "Connection",
      server: "Server",
    },
    phases: {
      dns: { name: "DNS", note: "Find the address of the site" },
      connection: { name: "Connection", note: "Open the way to the server" },
      server: { name: "Server", note: "Take the request and answer it" },
      download: { name: "Download", note: "Bring the page back here" },
      page: { name: "Page", note: "Build the page in the browser" },
    },
  },
  experience: {
    title: "Where I've worked",
    subtitle: "Two employers in Luanda, with 42 in parallel.",
    details: "What I did there",
  },
  projects: {
    archiveTitle: "All projects",
    indexTitle: "Projects",
    indexLede:
      "Systems: infrastructure, APIs, hackathons and the 42 Luanda curriculum.",
    filters: {
      all: "All",
      api: "API",
      infrastructure: "Infrastructure",
      hackathon: "Hackathon",
      mobile: "Mobile",
      curriculum: "42 curriculum",
    },
    filterLabel: "Filter projects by type",
    emptyFilter:
      "Nothing in this filter. Clear it, or choose API, infrastructure, hackathon, mobile or curriculum.",
    ctaCase: "Open the case",
    ctaCode: "View code",
    ctaLive: "See it live",
    stars: "GitHub stars",
    updated: "Updated",
    language: "Language",
  },
  skills: {
    title: "Skills",
    subtitle:
      "What I use to design, test and operate. No percentage bars: it is either in a project, or it is declared as such.",
    groups: {
      work: "Work",
      curriculum: "Curriculum",
      declared: "Profile",
      site: "This site",
    },
    groupNotes: {
      work: "Named in the work at Bulir or at Himersus.",
      curriculum: "Used in projects at 42 Luanda, hackathons or personal projects.",
      declared: "Tools I know, with no public project attached.",
      site: "This site.",
    },
  },
  path: {
    title: "Path",
    paragraphs: [
      "Domingos Germano Franco works as a backend engineer in Luanda. Since January 2026 he has been a Backend Developer at Bulir Technology: NestJS APIs shaped with DDD, SOLID and Clean Architecture; PostgreSQL and MongoDB modelled for performance and consistency; Redis cache to cut latency and database load under concurrency; k6 load tests (stress, spike, soak, smoke) before deploy, with TDD and BDD; protection against SQL injection and XSS; AWS infrastructure (EC2, S3, Lambda, API Gateway) watched with New Relic.",
      "From January 2023 to January 2026 he was a Full Stack Developer at Himersus, a startup also in Luanda. He validated REST APIs in TypeScript and NestJS, by hand and in automation, including edge cases and regressions. GitLab pipelines required regression tests and a valid Docker image before every deploy. Bug reports with reproducible evidence cut the fix cycle by about 30% and removed rework between QA and development. Where throughput mattered, the APIs were Fastify.",
      "In parallel he did 42 Luanda, Software Engineering, level 9, from January 2024 to May 2026: project-based learning, no lectures. That is where Inception, WebServ, Born2beRoot, NetPractice and the hackathons with RCS (network monitoring; a business-intelligence engine) and Mapazzz (public health and malaria) come from. Since October 2025 he has been a student of Computer Engineering and Communications at Universidade Oscar Ribas.",
    ],
    photoAlt: "Portrait of Domingos Germano Franco",
    photoCaption: "Luanda",
    curriculumTitle: "42 curriculum",
    school42:
      "42 Luanda — Software Engineering, level 9. January 2024 — May 2026. Peer learning, project by project.",
    oscarRibas:
      "Universidade Oscar Ribas — Computer Engineering and Communications. October 2025 — present. Luanda.",
    isc2Title: "Training",
    isc2: "ISC2 Candidate. Stated focus: secure code and protection of critical infrastructure. Not a completed certification.",
    languagesLabel: "Languages",
    languages: "Portuguese, native. English, technical B2.",
    linux: "The environment he prefers is Linux.",
    softSkillsTitle: "How I work with people",
    softSkills: [
      "Problem solving under pressure",
      "Autonomous, fast learning",
      "Multidisciplinary collaboration",
      "Clear technical communication",
      "Attention to detail and rigour",
      "Delivering with a quality bar",
    ],
    linkedin: "LinkedIn",
  },
  contact: {
    title: "Contact",
    headline: "Do you have a system to design?",
    subtitle:
      "I'm at Bulir Technology, in Luanda. If you have a backend role, a system to design, or a question about a repository, write.",
    direct:
      "Email, phone, LinkedIn. The form opens your mail client with the message already filled in.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    location: "Luanda, Angola",
    form: {
      ariaLabel: "Contact form",
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@company.com",
      messagePlaceholder: "The role, the system, or the repository you want to talk about.",
      submit: "Send message",
      mailSubject: "Portfolio contact — {name}",
      success: "Your mail client opened with the message filled in.",
      successHint: "Review the text and press send. I only receive it after that.",
      summary: "Some fields need fixing.",
      mailtoFailed:
        "I couldn't open a mail client. Write directly to domingosfrancos@outlook.com.",
      errors: {
        nameRequired: "The name is missing. It is the first line I read.",
        emailRequired: "The email is missing. Without it I can't reply.",
        emailInvalid: "This email won't work. Use the form name@domain.com.",
        messageRequired:
          "The message is missing. One sentence is enough: a role, a project or a question.",
      },
    },
  },
  footer: {
    ariaLabel: "Footer",
    workTitle: "Work",
    connect: "Contact",
    madeWith: "Made in Luanda, with Next.js.",
    drawings:
      "The one-line drawings are inspired by sona, the sand drawings of the Chokwe people.",
    rights: "All rights reserved.",
  },
  caseStudy: {
    context: "Context",
    problem: "Problem",
    built: "What was built",
    constraints: "Constraints",
    diagram: "Diagram",
    stack: "Stack",
    result: "Result",
    code: "Code",
    next: "Next",
    contactAbout: "Contact about {title}",
  },
  notFound: {
    codeLabel: "Error 404",
    title: "This route does not exist.",
    body: "The address does not match a page. If you followed an old link, the map changed — the systems are still on the home page.",
    ctaHome: "Back home",
    ctaWork: "See the systems",
    ctaContact: "Write to me",
    metaTitle: "Page not found — Domingos Germano Franco",
    metaDescription:
      "This address does not exist on Domingos Germano Franco's portfolio. Go back to the start to see the systems.",
  },
  error: {
    title: "I couldn't show this page.",
    body: "Try again. If it keeps failing, use the contact email.",
    retry: "Try again",
  },
  command: {
    label: "Command palette",
    placeholder: "Go to a section, a project or an action",
    empty: "Nothing under that name. Contact is open.",
    groups: {
      go: "Go to",
      projects: "Projects",
      actions: "Actions",
      outside: "Off the site",
    },
    actions: {
      theme: "Toggle theme",
      langPt: "Português",
      langEn: "English",
      copyEmail: "Copy email",
      copied: "Email copied",
      copyFailed: "Could not copy the email.",
      downloadCv: "Download CV",
    },
  },
  easterEgg: {
    sudo: "This portfolio has no root. Access is the GitHub and the email.",
  },
  uses: {
    title: "Environment",
    lede: "Tools named in the work at Bulir and Himersus, and in the 42 curriculum.",
    linux: "The environment he prefers is Linux.",
    ctaContact: "Write to me",
  },
  mobileBar: { contact: "Contact" },
} satisfies Dictionary;
