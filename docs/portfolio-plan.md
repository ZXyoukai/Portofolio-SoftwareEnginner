# Portfolio Plan — Domingos Germano Franco

> Documento de referência para o desenvolvimento do portfólio.
> Toda decisão de estrutura, componentes e UX deve respeitar este plano.
> Actualizar sempre que aprovado pelo proprietário do projecto.

---

## Stack Confirmada

| Camada         | Tecnologia                        | Versão   |
|----------------|-----------------------------------|----------|
| Framework      | Next.js (App Router)              | 16.x     |
| UI             | React                             | 19.x     |
| Linguagem      | TypeScript (strict)               | ^5       |
| Styling        | Tailwind CSS v4                   | ^4       |
| Linting        | ESLint v9 (flat config)           | ^9       |
| Fontes         | Geist Sans / Geist Mono           | next/font |
| Componentes UI | uiverse.io · reactbits            | —        |
| Ícones         | lucide-react                      | latest   |
| Animações      | framer-motion (lazy load)         | latest   |
| i18n           | React Context (sem lib pesada)    | —        |
| GitHub Data    | GitHub REST API (fetch, no auth)  | v3/v4    |
| Utilitários    | clsx · tailwind-merge             | latest   |

---

## Estrutura de Ficheiros

```
app/
  layout.tsx                    # Root layout (fontes, tema, lang provider)
  page.tsx                      # Página principal (single-page portfolio)
  globals.css                   # Tailwind v4 + design tokens (@theme)

  components/
    ui/                         # Primitivos reutilizáveis
      Button.tsx
      Badge.tsx
      Card.tsx
      Tooltip.tsx
      Divider.tsx
    layout/
      Navbar.tsx                # Nav com language toggle + theme toggle
      Footer.tsx
      ThemeToggle.tsx
      LanguageToggle.tsx
    sections/                   # Uma pasta por secção do portfólio
      Hero/
        index.tsx
        HeroBackground.tsx      # Efeito visual de fundo (uiverse/reactbits)
      About/
        index.tsx
      Skills/
        index.tsx
        SkillCategory.tsx
        SkillBadge.tsx
      Experience/
        index.tsx
        TimelineItem.tsx
      Projects/
        index.tsx
        ProjectCard.tsx
        ProjectArchDiagram.tsx  # Representação visual de arquitectura backend
        GitHubBadge.tsx
      Architecture/
        index.tsx               # Secção de showcase de padrões de arquitectura
        DiagramCard.tsx
      Education/
        index.tsx
      Contact/
        index.tsx
        ContactForm.tsx

  lib/
    utils.ts                    # cn(), formatDate(), etc.
    constants.ts                # URLs, limites, configs globais
    github.ts                   # Fetch GitHub repos e dados públicos
    animations.ts               # Variantes Framer Motion reutilizáveis

  content/
    en.ts                       # Todo o copy em inglês
    pt.ts                       # Todo o copy em português
    projects.ts                 # Dados dos projectos (metadados + links)
    skills.ts                   # Skills organizadas por categoria

  types/
    index.ts                    # Tipos globais (Project, Skill, Experience, etc.)

  hooks/
    useTheme.ts
    useLanguage.ts
    useGitHub.ts                # Hook para fetch de dados GitHub

docs/
  profile.md                    # Dados pessoais organizados (este ficheiro)
  portfolio-plan.md             # Este documento
```

---

## Secções do Portfólio

### 1. Navbar
**Componente:** `components/layout/Navbar.tsx`

- Logo / iniciais ("DGF") à esquerda
- Links de navegação âncora: About · Skills · Experience · Projects · Contact
- `ThemeToggle` (dark/light) — ícone sol/lua
- `LanguageToggle` (EN/PT) — flag ou label de texto
- Mobile: hamburger menu com drawer
- Comportamento: sticky, blur backdrop, `border-b` subtil ao scroll

---

### 2. Hero
**Componente:** `components/sections/Hero/`

**Conteúdo:**
- Nome completo: **Domingos Germano Franco**
- Título animado (typewriter/reactbits): "Software Engineer · Backend Developer"
- Tagline curta (1 linha): copy de `docs/profile.md` → Notas para Copy
- CTAs:
  - **Download CV** (link para PDF — a inserir)
  - **GitHub** (link externo)
  - **Contact** (âncora para secção Contact)
- Background: efeito visual subtil (grid de pontos, gradiente animado ou partículas leves — sem impacto de performance)

**Restrições:**
- LCP < 2.5s — sem assets pesados no hero
- Fonte: Geist Sans via CSS variable `--font-geist-sans`
- Imagem/avatar: placeholder com `next/image` + `priority` flag

---

### 3. About
**Componente:** `components/sections/About/`

**Conteúdo:**
- Foto profissional (placeholder; utilizador insere imagem depois)
- Resumo profissional (PT/EN) de `docs/profile.md`
- Métricas destaque em cards:
  - `5+` Anos de experiência
  - `3` Empresas
  - `3` Hackathons vencidos/participados
  - `10+` Tecnologias de produção
- Soft skills com ícones (lucide-react)
- Localização: Luanda, Angola

---

### 4. Skills
**Componente:** `components/sections/Skills/`

**Estrutura por categoria:**

| Categoria                   | Items                                                                 |
|-----------------------------|-----------------------------------------------------------------------|
| Languages                   | TypeScript, Python, Go, Java, C/C++                                   |
| Backend Frameworks          | NestJS, Fastify, FastAPI, Fiber, SpringBoot, Express.js               |
| Frontend / Mobile           | React, React Native                                                    |
| Infrastructure & Cloud      | AWS, Docker, Kubernetes, NGINX, Redis, BullMQ, RabbitMQ               |
| Databases                   | PostgreSQL, MongoDB, MariaDB, Redis                                    |
| DevOps & CI/CD              | GitLab CI, Shell Scripting, Makefile                                   |
| Testing & QA                | k6, Jest/Supertest, Swagger/OpenAPI, New Relic APM, OWASP             |
| Architecture                | SOLID, Clean Architecture, DDD, TDD, BDD, Event-Driven, RESTful       |

**Visual:** Badges/pills por categoria com tabs ou accordion.
Sem progress bars de percentagem (antipadrão em portfólios de engenharia).

---

### 5. Experience
**Componente:** `components/sections/Experience/`

**Timeline vertical** (mobile: compacta; desktop: alternada):

```
2026 – Atual   Bulir Technology          Backend Developer
2024 – 2026    42 Luanda (PBL)           Software Engineer
2023 – 2026    Himersus (Startup)        Full Stack Developer
```

Cada item: empresa · cargo · período · localização · bullet points (expansível no mobile).

---

### 6. Projects
**Componente:** `components/sections/Projects/`

**Origem dos dados:** `content/projects.ts` + GitHub REST API (repo info, stars, last commit).

**Layout:** Grid de cards (2 cols desktop, 1 col mobile).

**Filtros:** All · Backend · Infrastructure · Hackathon

**ProjectCard contém:**
- Título do projecto
- Descrição curta (1-2 linhas)
- Tech stack badges
- GitHub link com estrelas + linguagem
- Para projectos **backend-only**: `ProjectArchDiagram` — diagrama SVG/componente simples mostrando camadas (ex: API → Service → Repository → DB), sem libs gráficas externas

**Projectos:**

| Projecto                    | Tipo         | GitHub | Imagem       |
|-----------------------------|--------------|--------|--------------|
| WebServ (HTTP C++)          | Backend      | link   | Diagrama     |
| Inception (Docker infra)    | Infrastructure | link | Diagrama     |
| RCS Network Monitor (Go)    | Backend      | link   | Diagrama     |
| RCS Business Intelligence   | Backend      | link   | Diagrama     |
| Mapazzz Anti-Malária        | Backend      | link   | A inserir    |
| Born2beRoot                 | Infrastructure | link | Diagrama     |

---

### 7. Architecture Showcase
**Componente:** `components/sections/Architecture/`

> Diferenciador do portfólio — demonstra conhecimento de padrões de arquitectura.

**Cards de arquitectura (SVG estático ou Tailwind puro):**

| Diagrama                        | Conteúdo                                                  |
|---------------------------------|-----------------------------------------------------------|
| Clean Architecture              | Camadas: Entities → Use Cases → Interface → Infrastructure |
| Event-Driven Architecture       | Producer → Message Queue → Consumer → DB                  |
| Docker-Compose Stack            | NGINX → App → Redis → DB (Inception)                      |
| REST API Design (NestJS)        | Request → Controller → Service → Repository → DB          |

**Restrições:** Sem D3.js, sem Mermaid em runtime — usar SVG estático ou componentes Tailwind. Garantia de 100% estabilidade visual.

---

### 8. Education & Certifications
**Componente:** `components/sections/Education/`

- Cards por instituição com período
- Badge de certificação ISC2
- Idiomas: tags visuais PT (Nativo) · EN (B2)

---

### 9. Contact
**Componente:** `components/sections/Contact/`

- Formulário: Nome, Email, Mensagem + botão Submit
- Links sociais: LinkedIn · GitHub · Email · Telefone
- Localização: Luanda, Angola
- Nota: sem backend de email na v1 — usar `mailto:` ou integração simples (Formspree/Resend a decidir)

---

## Sistema de Temas

```css
/* globals.css — design tokens */
@theme {
  --color-bg:          var(--background);
  --color-fg:          var(--foreground);
  --color-accent:      /* a definir — ex: #3B82F6 azul ou verde */
  --color-muted:       /* texto secundário */
  --color-border:      /* bordas subtis */
  --font-sans:         var(--font-geist-sans);
  --font-mono:         var(--font-geist-mono);
}
```

- Tema guardado em `localStorage` via `useTheme` hook
- Classe `dark` aplicada no `<html>` (não media-query) para controlo manual
- Transição CSS suave: `transition-colors duration-200`

---

## Internacionalização (i18n)

- `LanguageContext` — React Context simples (PT/EN)
- Hook `useLanguage()` expõe `{ t, lang, setLang }`
- Ficheiros de conteúdo: `content/en.ts` e `content/pt.ts`
- Sem `next-intl` ou `i18next` na v1 — complexidade desnecessária para 2 línguas
- Persistência em `localStorage`

---

## Integração GitHub

```typescript
// lib/github.ts
export async function getRepo(owner: string, repo: string): Promise<GitHubRepo>
export async function getRepos(username: string): Promise<GitHubRepo[]>
```

- Fetch em `page.tsx` como Server Component (App Router) — sem loading states no cliente
- Dados: nome, descrição, stars, linguagem principal, última actualização, URL
- Username a inserir em `constants.ts`

---

## Performance & SEO

| Meta                    | Target                                   |
|-------------------------|------------------------------------------|
| LCP                     | < 2.5s                                   |
| CLS                     | < 0.1                                    |
| FID / INP               | < 200ms                                  |
| Lighthouse Score        | > 90 em todas as categorias              |
| Imagens                 | `next/image` obrigatório, `priority` no hero |
| Fontes                  | `next/font` (já configurado)             |
| Animações pesadas       | `dynamic(..., { ssr: false })`           |
| Metadata SEO            | `export const metadata` em cada segment |

---

## Roadmap de Desenvolvimento

### Fase 1 — Fundação (v0.1)
- [ ] Configurar design tokens em `globals.css`
- [ ] Instalar dependências: `clsx`, `tailwind-merge`, `lucide-react`, `framer-motion`
- [ ] Criar `types/index.ts` com tipos base
- [ ] Criar `content/pt.ts` e `content/en.ts` com copy inicial
- [ ] Criar `content/projects.ts` e `content/skills.ts`
- [ ] Implementar `ThemeToggle` + `useTheme`
- [ ] Implementar `LanguageToggle` + `useLanguage`
- [ ] Implementar `Navbar`

### Fase 2 — Secções Principais (v0.2)
- [ ] Hero section
- [ ] About section
- [ ] Skills section
- [ ] Experience section (timeline)

### Fase 3 — Projectos & Arquitectura (v0.3)
- [ ] `lib/github.ts`
- [ ] Projects section com cards e filtros
- [ ] `ProjectArchDiagram` para projectos backend
- [ ] Architecture Showcase section

### Fase 4 — Educação, Contacto & Polimento (v0.4)
- [ ] Education & Certifications section
- [ ] Contact section + formulário
- [ ] Footer
- [ ] SEO metadata completo
- [ ] Responsividade final e testes de acessibilidade
- [ ] Optimização Lighthouse

### Fase 5 — Deploy (v1.0)
- [ ] Inserir imagens reais (fornecidas pelo utilizador)
- [ ] Inserir links reais do GitHub
- [ ] Deploy Vercel + domínio customizado (opcional)
