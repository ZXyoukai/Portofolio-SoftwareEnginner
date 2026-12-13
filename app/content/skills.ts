import type { SkillGroupData } from "@/app/types/content";

export const skillGroups: readonly SkillGroupData[] = [
  {
    id: "work",
    skills: [
      "NestJS",
      "TypeScript",
      "DDD",
      "SOLID",
      "Clean Architecture",
      "k6",
      "TDD",
      "BDD",
      "Redis",
      "OWASP Top 10",
      "AWS EC2",
      "AWS S3",
      "AWS Lambda",
      "AWS API Gateway",
      "New Relic",
      "PostgreSQL",
      "MongoDB",
      "GitLab CI/CD",
      "Docker",
      "Fastify",
    ],
  },
  {
    id: "curriculum",
    skills: [
      "C",
      "C++98",
      "sockets",
      "HTTP/1.1",
      "CGI",
      "Docker Compose",
      "NGINX",
      "MariaDB",
      "WordPress",
      "FTP",
      "Portainer",
      "Debian",
      "LVM",
      "UFW",
      "SSH",
      "TCP/IP",
      "Go",
      "SNMP",
      "ICMP",
      "Python",
      "USSD",
      "PDF/CSV",
      "Express",
      "JavaScript",
      "React",
      "React Native",
      "Swagger/OpenAPI",
      "FastAPI",
      "Makefile",
    ],
  },
  {
    id: "declared",
    skills: [
      "Java",
      "Spring Boot",
      "Fiber",
      "Kubernetes",
      "BullMQ",
      "RabbitMQ",
      "Figma",
      "Photoshop",
      "shell",
      "Postman",
      "Insomnia",
      "Jest",
      "Supertest",
    ],
  },
  {
    id: "site",
    skills: ["Next.js"],
  },
];

/** Unique names, case-insensitive, so a repeated skill does not inflate the metric. */
export function countTechnologies(groups: readonly SkillGroupData[] = skillGroups): number {
  const seen = new Set<string>();
  for (const group of groups) {
    for (const skill of group.skills) {
      const key = skill.trim().toLowerCase();
      if (key.length > 0) seen.add(key);
    }
  }
  return seen.size;
}
