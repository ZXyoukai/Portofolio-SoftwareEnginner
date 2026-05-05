import type { SkillGroup } from "@/app/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "languages",
    labelKey: "skills.categories.languages",
    skills: [
      { name: "TypeScript", category: "languages" },
      { name: "JavaScript", category: "languages" },
      { name: "Python", category: "languages" },
      { name: "Go", category: "languages" },
      { name: "Java", category: "languages" },
      { name: "C / C++", category: "languages" },
    ],
  },
  {
    category: "backend",
    labelKey: "skills.categories.backend",
    skills: [
      { name: "NestJS", category: "backend" },
      { name: "Fastify", category: "backend" },
      { name: "Express.js", category: "backend" },
      { name: "FastAPI", category: "backend" },
      { name: "Fiber (Go)", category: "backend" },
      { name: "SpringBoot", category: "backend" },
    ],
  },
  {
    category: "frontend",
    labelKey: "skills.categories.frontend",
    skills: [
      { name: "React", category: "frontend" },
      { name: "React Native", category: "frontend" },
      { name: "Next.js", category: "frontend" },
    ],
  },
  {
    category: "infrastructure",
    labelKey: "skills.categories.infrastructure",
    skills: [
      { name: "AWS EC2", category: "infrastructure" },
      { name: "AWS S3", category: "infrastructure" },
      { name: "AWS Lambda", category: "infrastructure" },
      { name: "AWS API Gateway", category: "infrastructure" },
      { name: "Docker", category: "infrastructure" },
      { name: "Docker-Compose", category: "infrastructure" },
      { name: "Kubernetes", category: "infrastructure" },
      { name: "NGINX", category: "infrastructure" },
      { name: "Redis", category: "infrastructure" },
      { name: "BullMQ", category: "infrastructure" },
      { name: "RabbitMQ", category: "infrastructure" },
    ],
  },
  {
    category: "databases",
    labelKey: "skills.categories.databases",
    skills: [
      { name: "PostgreSQL", category: "databases" },
      { name: "MongoDB", category: "databases" },
      { name: "MariaDB", category: "databases" },
      { name: "Redis", category: "databases" },
    ],
  },
  {
    category: "devops",
    labelKey: "skills.categories.devops",
    skills: [
      { name: "GitLab CI/CD", category: "devops" },
      { name: "Shell Scripting", category: "devops" },
      { name: "Makefile", category: "devops" },
      { name: "Linux", category: "devops" },
    ],
  },
  {
    category: "testing",
    labelKey: "skills.categories.testing",
    skills: [
      { name: "k6", category: "testing" },
      { name: "Jest", category: "testing" },
      { name: "Supertest", category: "testing" },
      { name: "Swagger / OpenAPI", category: "testing" },
      { name: "New Relic APM", category: "testing" },
      { name: "OWASP Top 10", category: "testing" },
      { name: "Postman", category: "testing" },
    ],
  },
  {
    category: "architecture",
    labelKey: "skills.categories.architecture",
    skills: [
      { name: "SOLID", category: "architecture" },
      { name: "Clean Architecture", category: "architecture" },
      { name: "DDD", category: "architecture" },
      { name: "TDD", category: "architecture" },
      { name: "BDD", category: "architecture" },
      { name: "Event-Driven", category: "architecture" },
      { name: "RESTful API Design", category: "architecture" },
      { name: "System Design", category: "architecture" },
      { name: "Layered Architecture", category: "architecture" },
    ],
  },
];
