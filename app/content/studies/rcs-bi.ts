import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "Perguntas em linguagem natural sobre várias bases de dados. O backend gera SQL, guarda a confiança da resposta e tem fallback quando a IA falha.",
  en: "Natural-language questions over more than one database. The backend generates SQL, stores how confident the answer was, and falls back when the model fails.",
} as const;

export const rcsBi: CaseStudy = defineStudy({
  id: "rcs-bi",
  visibility: "featured",
  tags: ["api", "hackathon"],
  title: { pt: "RCS Smart BI", en: "RCS Smart BI" },
  caseTitle: {
    pt: "RCS Smart BI — perguntar aos dados sem escrever SQL",
    en: "RCS Smart BI — ask the data without writing SQL",
  },
  card,
  kindLabel: {
    pt: "Hackathon 42 Luanda × RCS",
    en: "42 Luanda × RCS hackathon",
  },
  context: {
    pt: "Hackathon 42 Luanda × RCS. O assistente permite fazer perguntas sobre várias bases de dados. Um segundo serviço analisa os dados e gera relatórios.",
    en: "42 Luanda × RCS hackathon. The assistant lets people ask questions across multiple databases. A second service analyses the data and generates reports.",
  },
  problem: {
    pt: "Quem opera o negócio não devia ter de conhecer o schema para perceber o que a base tem. Ao mesmo tempo, uma resposta de IA sem rasto — sem SQL, sem confiança, sem plano B — não serve a um sistema que vai ser defendido num hackathon nem a um CTO.",
    en: "The person running the business should not need the schema to see what the database holds. An AI answer with no trace — no SQL, no confidence, no plan B — fails both a hackathon defence and a CTO.",
  },
  built: {
    pt: "O serviço Node (Express 5, Prisma, PostgreSQL) organiza-se à volta de uma pergunta. Há sessões de conversa e interacções cujo tipo, no schema, inclui nl2sql, sql2nl, insight e conversa. Cada interacção pode guardar a query tratada, a configuração de gráfico, o estado de execução, o tempo em milissegundos, um confidence_score e se foi usado fallback. Os fallbacks têm padrão de activação, tipo (no_understanding, low_confidence, error, timeout) e nível de escalada. As respostas repetidas vão a uma tabela de cache com hash da entrada e data de expiração. As bases associadas têm nome, tipo, schema e URL opcional. Os serviços no código cobrem ligação a bases, NL2SQL, bases externas, insights, gráficos (Chart.js), diagramas Mermaid, ficheiros, conversa e utilizadores. Há rotas de autenticação, activação de conta, exportação, queries, resultados, sugestões e histórico. Helmet e Joi estão nas dependências. Drivers: pg obrigatório; MySQL, MariaDB e SQLite opcionais. O segundo serviço é FastAPI. O módulo descreve análise com Google Gemini a partir de bases ou de CSV, com conector de bases, processador de dados e PDFs servidos em /reports. As dependências incluem Pandas, SQLAlchemy, drivers PostgreSQL e MySQL, e ReportLab. Existem ainda ml_pipeline.py e modeling.py.",
    en: "The Node service (Express 5, Prisma, PostgreSQL) is organised around a question. Chat sessions and interactions are stored; the schema's interaction types include nl2sql, sql2nl, insight and conversation. Each interaction can store the processed query, the chart config, execution status, time in milliseconds, a confidence_score, and whether a fallback was used. Fallbacks have a trigger pattern, a type (no_understanding, low_confidence, error, timeout) and an escalation level. Repeated answers go to a cache table keyed by an input hash, with an expiry. Associated databases have a name, a type, a schema and an optional URL. Services in the tree cover database connections, NL2SQL, external databases, insights, Chart.js charts, Mermaid diagrams, files, conversation and users. Routes cover auth, account activation, export, queries, results, suggestions and history. Helmet and Joi are dependencies. Drivers: pg required; MySQL, MariaDB and SQLite optional. The second service is FastAPI. Its module describes Google Gemini analysis from databases or CSV, with a database connector, a data processor and PDFs served under /reports. Dependencies include Pandas, SQLAlchemy, PostgreSQL and MySQL drivers, and ReportLab. ml_pipeline.py and modeling.py are in the tree.",
  },
  constraints: {
    pt: [
      "Cada resposta pode guardar a query, o confidence_score e o uso de fallback.",
      "O serviço que gera os PDF usa FastAPI e corre separado do assistente em Express.",
    ],
    en: [
      "Each answer can store the query, the confidence_score and whether a fallback was used.",
      "The FastAPI service that generates PDFs runs separately from the Express assistant.",
    ],
  },
  stack: [
    "Express",
    "Prisma",
    "PostgreSQL",
    "Google Gemini",
    "JWT",
    "FastAPI",
    "Pandas",
    "SQLAlchemy",
    "ReportLab",
    "Python",
  ],
  result: {
    pt: "A aprendizagem que o código sustenta: uma resposta de modelo fica utilizável quando se guarda a query, a confiança e o fallback, e quando a base externa é um registo — não uma string escondida no prompt.",
    en: "The lesson the code supports: a model answer becomes usable when the query, the confidence and the fallback are stored, and when the external database is a record — not a string hidden in the prompt.",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama do Smart BI: pergunta do utilizador, serviço de NL2SQL, bases associadas, cache e fallback, e um serviço Python que exporta PDF.",
      en: "Smart BI diagram: user question, NL2SQL service, associated databases, cache and fallback, and a Python service that exports PDF.",
    },
    [
      diagramBar(0, { pt: "Pergunta", en: "Question" }, {
        pt: ["pergunta"],
        en: ["question"],
      }),
      diagramBar(1, { pt: "Aplicação", en: "Application" }, {
        pt: ["Express", "NL2SQL"],
        en: ["Express", "NL2SQL"],
      }),
      diagramBar(2, { pt: "Dados", en: "Data" }, {
        pt: ["PostgreSQL", "cache"],
        en: ["PostgreSQL", "cache"],
      }),
      diagramBar(3, { pt: "Saída", en: "Output" }, {
        pt: ["fallback", "FastAPI", "PDF"],
        en: ["fallback", "FastAPI", "PDF"],
      }),
    ],
  ),
});
