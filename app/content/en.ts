import type { PortfolioContent } from "@/app/types";

export const en: PortfolioContent = {
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    architecture: "Architecture",
    education: "Education",
    contact: "Contact",
  },

  hero: {
    greeting: "ZXyoukai",
    name: "Domingos Germano Franco",
    title: "Software Engineer · Backend Developer",
    tagline:
      "I build solid, scalable backend systems — from high-performance APIs to cloud infrastructure, with a focus on quality, security, and real-world impact.",
    cta: {
      downloadCv: "Download CV",
      github: "GitHub",
      contact: "Get in Touch",
    },
  },

  about: {
    sectionTitle: "About Me",
    summary:
      "Software Engineer with 5+ years of experience building solid, high-performance applications across backend, cloud infrastructure, and quality assurance. Proficient in full-stack web and mobile architectures, applying System Design principles and Cyber Security best practices throughout the entire development lifecycle. Proven track record in load testing, unit testing, real-time monitoring (New Relic), CI/CD pipelines, and system integrations — preferably in Linux environments.",
    metrics: {
      yearsExp: "5+",
      companies: "3",
      hackathons: "3",
      techs: "10+",
    },
    metricLabels: {
      yearsExp: "Years of Experience",
      companies: "Companies",
      hackathons: "Hackathons",
      techs: "Technologies",
    },
    softSkillsTitle: "Soft Skills",
    softSkills: [
      "Problem solving under pressure",
      "Autonomous and fast learning",
      "Multidisciplinary collaboration",
      "Clear technical communication",
      "Attention to detail and rigour",
      "Quality delivery management",
    ],
  },

  skills: {
    sectionTitle: "Skills",
    subtitle: "Technologies and tools I use daily to build robust, production-ready systems.",
    categories: {
      languages: "Languages & Runtimes",
      backend: "Backend Frameworks",
      frontend: "Frontend & Mobile",
      infrastructure: "Infrastructure & Cloud",
      databases: "Databases",
      devops: "DevOps & CI/CD",
      testing: "Testing & QA",
      architecture: "Architecture & Design",
    },
  },

  experience: {
    sectionTitle: "Experience",
    present: "Present",
  },

  projects: {
    sectionTitle: "Projects",
    subtitle:
      "A selection of real-world projects — backend systems, infrastructure and hackathons with direct production impact.",
    filters: {
      all: "All",
      backend: "Backend",
      infrastructure: "Infrastructure",
      hackathon: "Hackathon",
      fullstack: "Full Stack",
    },
    viewOnGithub: "View on GitHub",
    githubComingSoon: "GitHub coming soon",
    architectureDiagram: "Architecture Diagram",
    imageComingSoon: "Image coming soon",
  },

  architecture: {
    sectionTitle: "Software Architecture",
    subtitle:
      "Patterns and principles I apply to build robust, testable, and long-lasting systems.",
  },

  education: {
    sectionTitle: "Education & Certifications",
    current: "Present",
    certifications: "Certifications",
    languages: "Languages",
    certDescriptions: {
      isc2: "Focused on secure code development and critical infrastructure protection against cyber threats.",
    },
  },

  contact: {
    sectionTitle: "Contact",
    subtitle:
      "Available for remote and on-site opportunities. Feel free to reach out.",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send Message",
      success: "Message sent successfully!",
    },
    location: "Luanda, Angola",
  },

  footer: {
    madeWith: "Built with Next.js and Tailwind CSS",
    rights: "All rights reserved",
  },
} satisfies PortfolioContent;
