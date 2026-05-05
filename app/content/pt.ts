import type { PortfolioContent } from "@/app/types";

export const pt: PortfolioContent = {
  nav: {
    about: "Sobre",
    skills: "Skills",
    experience: "Experiência",
    projects: "Projectos",
    architecture: "Arquitectura",
    education: "Educação",
    contact: "Contacto",
  },

  hero: {
    greeting: "ZXyoukai",
    name: "Domingos Germano Franco",
    title: "Software Engineer · Backend Developer",
    tagline:
      "Construo sistemas backend sólidos e escaláveis — de APIs de alta performance a infraestrutura cloud, com foco em qualidade, segurança e impacto real.",
    cta: {
      downloadCv: "Download CV",
      github: "GitHub",
      contact: "Contactar",
    },
  },

  about: {
    sectionTitle: "Sobre Mim",
    summary:
      "Software Engineer com +5 anos de experiência no desenvolvimento de aplicações sólidas e performáticas, cobrindo backend, infraestrutura cloud e garantia de qualidade. Experiente em arquitecturas full-stack web e mobile, aplicando princípios de System Design e boas práticas de Cyber Security ao longo de todo o ciclo de desenvolvimento. Comprovada capacidade na implementação de testes de carga e unitários, monitoramento em tempo real (New Relic), pipelines CI/CD e integração com diferentes sistemas — preferencialmente em ambientes Linux.",
    metrics: {
      yearsExp: "+5",
      companies: "3",
      hackathons: "3",
      techs: "+10",
    },
    metricLabels: {
      yearsExp: "Anos de Experiência",
      companies: "Empresas",
      hackathons: "Hackathons",
      techs: "Tecnologias",
    },
    softSkillsTitle: "Habilidades Interpessoais",
    softSkills: [
      "Resolução de problemas sob pressão",
      "Aprendizagem autónoma e rápida",
      "Colaboração multidisciplinar",
      "Comunicação técnica clara",
      "Atenção ao detalhe e rigor",
      "Gestão de entrega com qualidade",
    ],
  },

  skills: {
    sectionTitle: "Skills",
    subtitle: "Tecnologias e ferramentas que uso no dia-a-dia para construir sistemas robustos.",
    categories: {
      languages: "Languages & Runtimes",
      backend: "Backend Frameworks",
      frontend: "Frontend & Mobile",
      infrastructure: "Infrastructure & Cloud",
      databases: "Bases de Dados",
      devops: "DevOps & CI/CD",
      testing: "Testing & QA",
      architecture: "Arquitectura & Design",
    },
  },

  experience: {
    sectionTitle: "Experiência",
    present: "Atual",
  },

  projects: {
    sectionTitle: "Projectos",
    subtitle:
      "Selecção de projectos reais — sistemas backend, infraestrutura e hackathons com impacto directo em produção.",
    filters: {
      all: "Todos",
      backend: "Backend",
      infrastructure: "Infraestrutura",
      hackathon: "Hackathon",
      fullstack: "Full Stack",
    },
    viewOnGithub: "Ver no GitHub",
    githubComingSoon: "GitHub em breve",
    architectureDiagram: "Diagrama de Arquitectura",
    imageComingSoon: "Imagem a adicionar",
  },

  architecture: {
    sectionTitle: "Arquitectura de Software",
    subtitle:
      "Padrões e princípios que aplico para construir sistemas robustos, testáveis e de longo prazo.",
  },

  education: {
    sectionTitle: "Educação & Certificações",
    current: "Atual",
    certifications: "Certificações",
    languages: "Idiomas",
    certDescriptions: {
      isc2: "Focado no desenvolvimento de código seguro e protecção de infraestruturas críticas contra ameaças cibernéticas.",
    },
  },

  contact: {
    sectionTitle: "Contacto",
    subtitle:
      "Disponível para oportunidades remotas e presenciais. Não hesites em entrar em contacto.",
    form: {
      name: "Nome",
      email: "Email",
      message: "Mensagem",
      submit: "Enviar Mensagem",
      success: "Mensagem enviada com sucesso!",
    },
    location: "Luanda, Angola",
  },

  footer: {
    madeWith: "Desenvolvido com Next.js e Tailwind CSS",
    rights: "Todos os direitos reservados",
  },
} satisfies PortfolioContent;
