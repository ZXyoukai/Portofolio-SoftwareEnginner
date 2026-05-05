/**
 * Maps each skill name to its icon component.
 * Sources: react-icons/si (Simple Icons, CC0) + lucide-react fallbacks.
 * Justified React.ComponentType<any>: bridges react-icons (IconType) and
 * lucide-react (LucideIcon) which share identical runtime APIs but differ
 * in TypeScript signatures.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiGo,
  SiCplusplus,
  SiNestjs,
  SiExpress,
  SiFastapi,
  SiSpringboot,
  SiFastify,
  SiReact,
  SiNextdotjs,
  SiDocker,
  SiKubernetes,
  SiNginx,
  SiRedis,
  SiRabbitmq,
  SiPostgresql,
  SiMongodb,
  SiMariadb,
  SiGitlab,
  SiGnubash,
  SiLinux,
  SiJest,
  SiSwagger,
  SiPostman,
  SiOpenjdk,
  SiNewrelic,
  SiOwasp,
  SiK6,
} from "react-icons/si";

import {
  Cloud,
  Layers,
  Boxes,
  GitBranch,
  Zap,
  Globe,
  Network,
  LayoutTemplate,
  Terminal,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";

export type SkillIconComponent = React.ComponentType<any>;

export const SKILL_ICON_MAP: Readonly<Record<string, SkillIconComponent>> = {
  // ── Languages ────────────────────────────────────────────────────────────
  TypeScript:   SiTypescript,
  JavaScript:   SiJavascript,
  Python:       SiPython,
  Go:           SiGo,
  Java:         SiOpenjdk,
  "C / C++":    SiCplusplus,

  // ── Backend ──────────────────────────────────────────────────────────────
  NestJS:       SiNestjs,
  Fastify:      SiFastify,
  "Express.js": SiExpress,
  FastAPI:      SiFastapi,
  "Fiber (Go)": SiGo,
  SpringBoot:   SiSpringboot,

  // ── Frontend ─────────────────────────────────────────────────────────────
  React:          SiReact,
  "React Native": SiReact,
  "Next.js":      SiNextdotjs,

  // ── Infrastructure ────────────────────────────────────────────────────────
  "AWS EC2":         Cloud,
  "AWS S3":          Cloud,
  "AWS Lambda":      Zap,
  "AWS API Gateway": Globe,
  Docker:            SiDocker,
  "Docker-Compose":  SiDocker,
  Kubernetes:        SiKubernetes,
  NGINX:             SiNginx,
  Redis:             SiRedis,
  BullMQ:            Zap,
  RabbitMQ:          SiRabbitmq,

  // ── Databases ────────────────────────────────────────────────────────────
  PostgreSQL: SiPostgresql,
  MongoDB:    SiMongodb,
  MariaDB:    SiMariadb,

  // ── DevOps ───────────────────────────────────────────────────────────────
  "GitLab CI/CD":  SiGitlab,
  "Shell Scripting": SiGnubash,
  Makefile:        Terminal,
  Linux:           SiLinux,

  // ── Testing ───────────────────────────────────────────────────────────────
  k6:               SiK6,
  Jest:             SiJest,
  Supertest:        FlaskConical,
  "Swagger / OpenAPI": SiSwagger,
  "New Relic APM":  SiNewrelic,
  "OWASP Top 10":   SiOwasp,
  Postman:          SiPostman,

  // ── Architecture & Design ─────────────────────────────────────────────────
  SOLID:                ShieldCheck,
  "Clean Architecture": Layers,
  DDD:                  Boxes,
  TDD:                  FlaskConical,
  BDD:                  GitBranch,
  "Event-Driven":       Zap,
  "RESTful API Design": Globe,
  "System Design":      Network,
  "Layered Architecture": LayoutTemplate,
} satisfies Record<string, SkillIconComponent>;
