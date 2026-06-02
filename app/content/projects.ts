import type {
  Project,
  ExperienceItem,
  EducationItem,
  Certification,
  ArchDiagram,
} from "@/app/types";

// ─── Projects ─────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "webserv",
    title: "WebServ — HTTP/1.1 Server",
    description: {
      pt: "Servidor HTTP/1.1 implementado do zero em C++98 com I/O não-bloqueante via sockets, suporte a GET/POST/DELETE, virtual hosting, file upload e CGI. Fundamentos aplicáveis em API gateways de alta performance.",
      en: "HTTP/1.1 server built from scratch in C++98 with non-blocking I/O via sockets, GET/POST/DELETE support, virtual hosting, file upload and CGI. Foundations applicable to high-performance API gateways.",
    },
    stack: ["C++98", "Sockets", "HTTP/1.1", "CGI"],
    type: "backend",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Client", color: "bg-slate-500/15 border-slate-500/30 text-slate-400", items: ["HTTP Request", "TCP Connection"] },
      { label: "HTTP Parser", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["Method", "Headers", "Body"] },
      { label: "Router", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["Virtual Hosts", "GET / POST / DELETE"] },
      { label: "Handler", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["Static Files", "CGI Scripts"] },
    ],
    imageUrl: null,
    featured: true,
  },
  {
    id: "inception",
    title: "Inception — Docker Infrastructure",
    description: {
      pt: "Orquestração completa de infraestrutura com Docker-Compose: NGINX como reverse proxy com TLS, MariaDB, WordPress, Redis Cache, servidor FTP e Portainer para gestão visual de contentores.",
      en: "Full infrastructure orchestration with Docker-Compose: NGINX as a TLS reverse proxy, MariaDB, WordPress, Redis Cache, FTP server, and Portainer for visual container management.",
    },
    stack: ["Docker", "Docker-Compose", "NGINX", "MariaDB", "Redis", "WordPress"],
    type: "infrastructure",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Edge", color: "bg-orange-500/15 border-orange-500/30 text-orange-400", items: ["NGINX (TLS)", "Rate Limiting"] },
      { label: "Application", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["WordPress", "FTP Server"] },
      { label: "Cache", color: "bg-yellow-500/15 border-yellow-500/30 text-yellow-400", items: ["Redis"] },
      { label: "Data", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["MariaDB", "Persistent Volumes"] },
    ],
    imageUrl: null,
    featured: true,
  },
  {
    id: "rcs-network-monitor",
    title: "RCS — Network Monitoring",
    description: {
      pt: "Plataforma backend em Go para monitoramento de dispositivos de rede via SNMP e ICMP Ping, com visibilidade em tempo real de toda a infraestrutura. Desenvolvido no Hackathon 42 Luanda × RCS.",
      en: "Go backend platform for network device monitoring via SNMP and ICMP Ping, providing real-time visibility across the entire infrastructure. Built at the 42 Luanda × RCS Hackathon.",
    },
    stack: ["Go", "SNMP", "ICMP", "REST API", "PostgreSQL"],
    type: "hackathon",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Collector", color: "bg-cyan-500/15 border-cyan-500/30 text-cyan-400", items: ["SNMP Polling", "ICMP Ping"] },
      { label: "API Layer", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["Go REST API", "WebSocket Feed"] },
      { label: "Processing", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["Alert Engine", "Aggregation"] },
      { label: "Storage", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["PostgreSQL", "Time-Series"] },
    ],
    imageUrl: null,
    featured: true,
  },
  {
    id: "rcs-bi",
    title: "RCS — Smart Business Intelligence",
    description: {
      pt: "Motor de análise com IA capaz de ler múltiplas bases de dados automaticamente e sugerir insights de optimização. Inclui notificações automáticas e integração com sistemas legados. Hackathon 42 Luanda × RCS.",
      en: "AI-powered analysis engine that automatically reads multiple databases and suggests optimisation insights. Includes automated notifications and legacy system integration. 42 Luanda × RCS Hackathon.",
    },
    stack: ["Go", "Python", "AI/ML", "PostgreSQL", "MongoDB", "REST API"],
    type: "hackathon",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Data Sources", color: "bg-slate-500/15 border-slate-500/30 text-slate-400", items: ["PostgreSQL", "MongoDB", "Legacy APIs"] },
      { label: "AI Engine", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["Analysis Models", "Insight Generator"] },
      { label: "API / Events", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["REST API", "Notifications"] },
      { label: "Delivery", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["Dashboard", "Reports"] },
    ],
    imageUrl: null,
    featured: true,
  },
  {
    id: "mapazzz",
    title: "Mapazzz — Anti-Malária Platform",
    description: {
      pt: "Sistema de saúde pública com arquitectura por camadas em NestJS/TypeScript, integração USSD para acesso sem internet, análise de zonas de risco com IA, processamento de imagens para diagnóstico e exportação analítica em PDF/CSV.",
      en: "Public health system with a layered NestJS/TypeScript architecture, USSD integration for internet-free access, AI-powered risk zone analysis, diagnostic image processing, and analytical PDF/CSV exports.",
    },
    stack: ["NestJS", "TypeScript", "USSD", "PostgreSQL", "AI", "PDF/CSV"],
    type: "hackathon",
    githubUrl: null,
    hasArchDiagram: false,
    imageUrl: null,
    featured: true,
  },
  {
    id: "born2beroot",
    title: "Born2beRoot — System Administration",
    description: {
      pt: "Hardening completo de servidor Debian em máquina virtual: política de senhas forte, auditoria do sistema, firewall UFW, SSH seguro com par de chaves e gestão de volumes com LVM.",
      en: "Full Debian server hardening in a virtual machine: strong password policies, system auditing, UFW firewall, key-based SSH and volume management with LVM.",
    },
    stack: ["Debian", "LVM", "UFW", "SSH", "Shell Scripting"],
    type: "infrastructure",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Network", color: "bg-orange-500/15 border-orange-500/30 text-orange-400", items: ["UFW Firewall", "SSH (key-based)"] },
      { label: "OS Hardening", color: "bg-red-500/15 border-red-500/30 text-red-400", items: ["Password Policy", "Sudo Rules", "AppArmor"] },
      { label: "Storage", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["LVM Partitions", "Encrypted Volumes"] },
      { label: "Monitoring", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["Cron Audit", "System Logs"] },
    ],
    imageUrl: null,
    featured: false,
  },
  {
    id: "42hub",
    title: "42Hub — Events & Hackathons Platform",
    description: {
      pt: "Plataforma de gestão de eventos e hackathons desenvolvida no âmbito do projecto Transcender da 42 Luanda. Centraliza inscrições, equipas, desafios e resultados com painel de administração em tempo real.",
      en: "Event and hackathon management platform built as part of 42 Luanda's Transcender project. Centralises registrations, teams, challenges and results with a real-time admin dashboard.",
    },
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Next.js", "REST API", "Docker"],
    type: "fullstack",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Frontend", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["Next.js", "Admin Dashboard"] },
      { label: "API", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["NestJS REST API", "Auth / JWT"] },
      { label: "Domain", color: "bg-amber-500/15 border-amber-500/30 text-amber-400", items: ["Events", "Teams", "Hackathons"] },
      { label: "Storage", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["PostgreSQL", "File Storage"] },
    ],
    imageUrl: null,
    featured: true,
  },
  {
    id: "42route",
    title: "42Route — Transport & Route Management",
    description: {
      pt: "Aplicação de gestão de rotas e controlo de transportes desenvolvida para a 42 Luanda. Permite planeamento de rotas, acompanhamento de frotas em tempo real e geração de relatórios de desempenho operacional.",
      en: "Route management and transport control application developed for 42 Luanda. Enables route planning, real-time fleet tracking and operational performance report generation.",
    },
    stack: ["NestJS", "TypeScript", "PostgreSQL", "React", "Maps API", "WebSocket"],
    type: "fullstack",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Client", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["React Web App", "Live Map View"] },
      { label: "API", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["NestJS REST API", "WebSocket Feed"] },
      { label: "Engine", color: "bg-orange-500/15 border-orange-500/30 text-orange-400", items: ["Route Planner", "Fleet Tracker"] },
      { label: "Storage", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["PostgreSQL", "Maps API"] },
    ],
    imageUrl: null,
    featured: true,
  },
  {
    id: "kenda-app",
    title: "Kenda App — Cargo Mobility",
    description: {
      pt: "Aplicativo de mobilidade e transportação de cargas focado no transporte com motorizadas de 3 rodas (Kendas), muito frequentes em Angola. Liga clientes a condutores próximos com rastreio em tempo real e gestão de entregas.",
      en: "Cargo mobility application focused on 3-wheel motorcycle (Kenda) transport, widely used in Angola. Connects customers to nearby drivers with real-time tracking and delivery management.",
    },
    stack: ["React Native", "TypeScript", "NestJS", "PostgreSQL", "Maps API", "WebSocket"],
    type: "fullstack",
    githubUrl: null,
    hasArchDiagram: true,
    archLayers: [
      { label: "Mobile", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["React Native", "Customer & Driver App"] },
      { label: "API", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["NestJS REST API", "WebSocket Feed"] },
      { label: "Services", color: "bg-amber-500/15 border-amber-500/30 text-amber-400", items: ["Matching Engine", "Live Tracking"] },
      { label: "Storage", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["PostgreSQL", "Maps / Geolocation"] },
    ],
    imageUrl: null,
    featured: true,
  },
];

// ─── Experience ───────────────────────────────────────────────────────────

export const experiences: ExperienceItem[] = [
  {
    id: "bulir",
    company: "Bulir Technology",
    role: "Backend Developer",
    period: "Jan 2026 – Present",
    location: "Luanda, Angola",
    current: true,
    bullets: [
      "Developed scalable APIs with NestJS applying DDD, SOLID principles and Clean Architecture for long-term maintainability.",
      "Executed advanced load tests with k6 (stress, spike, soak and smoke), identifying performance bottlenecks before production deploy using TDD/BDD.",
      "Implemented Redis caching strategies reducing response latency and database load under high-concurrency scenarios.",
      "Enforced OWASP Top 10 security (SQL Injection, XSS prevention) in regulated operational environments.",
      "Deployed and managed AWS infrastructure (EC2, S3, Lambda, API Gateway) with continuous monitoring via New Relic APM.",
      "Modelled PostgreSQL and MongoDB schemas oriented to performance and data consistency.",
    ],
  },
  {
    id: "42luanda",
    company: "42 Luanda",
    role: "Software Engineer (Project-Based Learning)",
    period: "Jan 2024 – May 2026",
    location: "Luanda, Angola",
    current: false,
    bullets: [
      "Built complete Docker-Compose infrastructure (NGINX, Redis, MariaDB) and implemented an HTTP/1.1 server from scratch in C++ with non-blocking I/O, concurrent connections and CGI support.",
      "Participated in hackathons delivering real backend solutions: network monitoring platform via SNMP/ICMP in Go, Business Intelligence engine with AI for multi-database analysis, and a public health system in NestJS/TypeScript with USSD integration and analytical exports.",
      "Solved complex TCP/IP networking challenges covering subnetting, routing and connectivity troubleshooting.",
      "Hardened a Debian server with strong password policies, UFW firewall, secure SSH and LVM.",
    ],
  },
  {
    id: "himersus",
    company: "Himersus (Startup)",
    role: "Full Stack Developer",
    period: "Jan 2023 – Jan 2026",
    location: "Luanda, Angola",
    current: false,
    bullets: [
      "Validated RESTful APIs in TypeScript/NestJS with full edge-case and regression coverage, with structured bug documentation reducing fix cycles by ~30%.",
      "Implemented GitLab CI/CD pipelines with quality gates — regression tests and Docker containerisation validation before every production deploy.",
      "Developed RESTful APIs with Fastify.js optimising throughput and response latency in critical backend systems.",
    ],
  },
];

// ─── Education ────────────────────────────────────────────────────────────

export const education: EducationItem[] = [
  {
    id: "42luanda",
    institution: "42 Luanda",
    degree: "Software Engineering (Level 9)",
    period: "Jan 2024 – May 2026",
    location: "Luanda, Angola",
    current: false,
  },
  {
    id: "uor",
    institution: "Universidade Oscar Ribas",
    degree: "Computer Engineering & Communications",
    period: "Oct 2025 – Present",
    location: "Luanda, Angola",
    current: true,
  },
];

export const certifications: Certification[] = [
  {
    id: "isc2",
    name: "ISC2 Candidate",
    issuer: "ISC2",
    descriptionKey: "isc2",
  },
];

// ─── Architecture Showcase Diagrams ──────────────────────────────────────

export const archDiagrams: ArchDiagram[] = [
  {
    id: "clean-arch",
    title: {
      pt: "Clean Architecture",
      en: "Clean Architecture",
    },
    description: {
      pt: "Separação por camadas de dependência onde as regras de negócio são completamente isoladas de detalhes de infraestrutura.",
      en: "Dependency layer separation where business rules are completely isolated from infrastructure details.",
    },
    layers: [
      { label: "Entities", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["Domain Models", "Business Rules"] },
      { label: "Use Cases", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["App Services", "Commands / Queries"] },
      { label: "Interface Adapters", color: "bg-cyan-500/15 border-cyan-500/30 text-cyan-400", items: ["Controllers", "Repositories", "Presenters"] },
      { label: "Infrastructure", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["DB", "HTTP", "Cache", "Queue"] },
    ],
  },
  {
    id: "event-driven",
    title: {
      pt: "Event-Driven Architecture",
      en: "Event-Driven Architecture",
    },
    description: {
      pt: "Comunicação assíncrona entre serviços via fila de mensagens — desacopla produtores de consumidores e aumenta a resiliência do sistema.",
      en: "Asynchronous inter-service communication via message queue — decouples producers from consumers and increases system resilience.",
    },
    layers: [
      { label: "Producer", color: "bg-orange-500/15 border-orange-500/30 text-orange-400", items: ["NestJS Service", "REST API"] },
      { label: "Message Queue", color: "bg-yellow-500/15 border-yellow-500/30 text-yellow-400", items: ["BullMQ / RabbitMQ", "Redis"] },
      { label: "Consumer", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["Worker Service", "Event Handlers"] },
      { label: "Persistence", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["PostgreSQL", "MongoDB"] },
    ],
  },
  {
    id: "nestjs-rest",
    title: {
      pt: "NestJS REST API",
      en: "NestJS REST API",
    },
    description: {
      pt: "Arquitectura em camadas de uma API NestJS production-ready: guards, DTOs, serviços, repositórios e cache com Redis.",
      en: "Layered architecture of a production-ready NestJS API: guards, DTOs, services, repositories and Redis caching.",
    },
    layers: [
      { label: "Request", color: "bg-slate-500/15 border-slate-500/30 text-slate-400", items: ["HTTP / REST", "Guards & Pipes"] },
      { label: "Controller", color: "bg-violet-500/15 border-violet-500/30 text-violet-400", items: ["Route Handlers", "DTOs / Validation"] },
      { label: "Service", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["Business Logic", "Domain Events"] },
      { label: "Repository", color: "bg-cyan-500/15 border-cyan-500/30 text-cyan-400", items: ["TypeORM / Prisma", "Cache (Redis)"] },
      { label: "Database", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["PostgreSQL", "MongoDB"] },
    ],
  },
  {
    id: "docker-stack",
    title: {
      pt: "Docker-Compose Stack",
      en: "Docker-Compose Stack",
    },
    description: {
      pt: "Infraestrutura containerizada de produção: NGINX como edge proxy com TLS, camada de aplicação, cache Redis e base de dados persistente.",
      en: "Containerised production infrastructure: NGINX as edge proxy with TLS, application layer, Redis cache and persistent database.",
    },
    layers: [
      { label: "Edge / Proxy", color: "bg-orange-500/15 border-orange-500/30 text-orange-400", items: ["NGINX (TLS)", "Rate Limiting"] },
      { label: "Application", color: "bg-blue-500/15 border-blue-500/30 text-blue-400", items: ["App Container", "Worker Container"] },
      { label: "Cache", color: "bg-yellow-500/15 border-yellow-500/30 text-yellow-400", items: ["Redis"] },
      { label: "Data", color: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", items: ["PostgreSQL / MariaDB", "Persistent Volumes"] },
    ],
  },
];
