import type { ExperienceEntry } from "@/app/types/content";

const location = { pt: "Luanda, Angola", en: "Luanda, Angola" } as const;

export const experience: readonly ExperienceEntry[] = [
  {
    id: "bulir",
    company: "Bulir Technology",
    role: { pt: "Backend Developer", en: "Backend Developer" },
    period: {
      pt: "Janeiro 2026 – actual",
      en: "January 2026 – present",
    },
    location,
    current: true,
    summary: {
      pt: "APIs NestJS com DDD, SOLID e Clean Architecture. PostgreSQL e MongoDB. Redis sob concorrência. k6 antes do deploy. OWASP para injecção de SQL e XSS, em ambiente regulado. AWS (EC2, S3, Lambda, API Gateway) com New Relic.",
      en: "NestJS APIs with DDD, SOLID and Clean Architecture. PostgreSQL and MongoDB. Redis under concurrency. k6 before deploy. OWASP for SQL injection and XSS, in a regulated environment. AWS (EC2, S3, Lambda, API Gateway) with New Relic.",
    },
    bullets: {
      pt: [
        "Desenvolvimento de APIs escaláveis em NestJS, com DDD, princípios SOLID e Clean Architecture, para manutenção a longo prazo.",
        "Testes de carga com k6 (stress, spike, soak e smoke), para identificar gargalos de desempenho antes do deploy em produção, com TDD e BDD.",
        "Cache com Redis, reduzindo latência e carga na base de dados em cenários de alta concorrência.",
        "Protecção contra injecção de SQL e XSS, alinhada ao OWASP Top 10, em ambientes operacionais regulados.",
        "Deploy e gestão de infraestrutura AWS (EC2, S3, Lambda, API Gateway), com monitorização contínua via New Relic APM.",
        "Gestão de bases de dados relacionais (PostgreSQL) e não relacionais (MongoDB), com modelação orientada ao desempenho e à consistência dos dados.",
      ],
      en: [
        "Development of scalable APIs in NestJS, with DDD, SOLID principles and Clean Architecture, for long-term maintenance.",
        "Load tests with k6 (stress, spike, soak and smoke), to find performance bottlenecks before production deploy, with TDD and BDD.",
        "Caching with Redis, cutting latency and database load under high concurrency.",
        "Protection against SQL injection and XSS, aligned with the OWASP Top 10, in regulated operational environments.",
        "Deploy and management of AWS infrastructure (EC2, S3, Lambda, API Gateway), with continuous monitoring via New Relic APM.",
        "Management of relational (PostgreSQL) and non-relational (MongoDB) databases, with modelling oriented to performance and data consistency.",
      ],
    },
  },
  {
    id: "42luanda",
    company: "42 Luanda",
    role: { pt: "Software Engineer", en: "Software Engineer" },
    period: {
      pt: "Janeiro 2024 – Maio 2026",
      en: "January 2024 – May 2026",
    },
    location,
    current: false,
    summary: {
      pt: "Aprendizagem por projectos, nível 9. Infraestrutura Docker (Inception), servidor HTTP/1.1 em C++98 (WebServ), hardening Debian (Born2beRoot), redes TCP/IP (NetPractice) e três hackathons: rede RCS, Smart BI RCS, Mapazzz.",
      en: "Project-based learning, level 9. Docker infrastructure (Inception), an HTTP/1.1 server in C++98 (WebServ), Debian hardening (Born2beRoot), TCP/IP networking (NetPractice) and three hackathons: RCS network, RCS Smart BI, Mapazzz.",
    },
    bullets: {
      pt: [
        "Aprendizagem por projectos, nível 9, de Janeiro de 2024 a Maio de 2026. Sem aulas.",
        "Inception: infraestrutura com Docker Compose, NGINX com TLS, MariaDB, WordPress, Redis, FTP e Portainer.",
        "WebServ: servidor HTTP/1.1 em C++98, I/O não bloqueante, sockets, GET, POST, DELETE, virtual hosting, upload, download e CGI.",
        "Born2beRoot: hardening de um Debian em máquina virtual — política de palavras-passe, auditoria, UFW, SSH e LVM.",
        "NetPractice: TCP/IP, sub-redes, encaminhamento, máscaras e falhas de conectividade.",
        "Três hackathons, como participação: monitorização de rede com a RCS (SNMP e ICMP); motor de análise com a RCS; Mapazzz, saúde pública e malária.",
      ],
      en: [
        "Project-based learning, level 9, from January 2024 to May 2026. No lectures.",
        "Inception: infrastructure with Docker Compose, NGINX with TLS, MariaDB, WordPress, Redis, FTP and Portainer.",
        "WebServ: an HTTP/1.1 server in C++98, non-blocking I/O, sockets, GET, POST, DELETE, virtual hosting, upload, download and CGI.",
        "Born2beRoot: hardening a Debian virtual machine — password policy, auditing, UFW, SSH and LVM.",
        "NetPractice: TCP/IP, subnets, routing, masks and connectivity failures.",
        "Three hackathons, as participation: network monitoring with RCS (SNMP and ICMP); a business-intelligence engine with RCS; Mapazzz, public health and malaria.",
      ],
    },
  },
  {
    id: "himersus",
    company: "Himersus",
    role: { pt: "Full Stack Developer", en: "Full Stack Developer" },
    period: {
      pt: "Janeiro 2023 – Janeiro 2026",
      en: "January 2023 – January 2026",
    },
    location,
    current: false,
    summary: {
      pt: "APIs REST em NestJS e Fastify. Validação com casos de borda e regressão. GitLab CI com testes e contentor Docker como portão de deploy. Bugs escritos de forma reproduzível: o ciclo de correcção ficou cerca de 30% mais curto.",
      en: "REST APIs in NestJS and Fastify. Validation with edge cases and regressions. GitLab CI with tests and a Docker image as a deploy gate. Bugs written so they could be reproduced: about 30% shorter fix cycle.",
    },
    bullets: {
      pt: [
        "Validação manual e automática de APIs REST em TypeScript e NestJS, com casos de borda e de regressão.",
        "Pipelines de GitLab com testes de regressão e contentor Docker válido antes de cada deploy.",
        "Documentação de bugs com evidência reproduzível, a encurtar o ciclo de correcção em cerca de 30% e a tirar retrabalho entre QA e desenvolvimento.",
        "APIs REST em Fastify onde o throughput pesava.",
      ],
      en: [
        "Manual and automated validation of REST APIs in TypeScript and NestJS, with edge and regression cases.",
        "GitLab pipelines with regression tests and a valid Docker image before every deploy.",
        "Bug reports with reproducible evidence, shortening the fix cycle by about 30% and removing rework between QA and development.",
        "REST APIs in Fastify where throughput mattered.",
      ],
    },
  },
];
