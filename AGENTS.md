<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Project Obligations — Portfolio Domingos Germano Franco

> Estas obrigações são **não-negociáveis** e aplicam-se a toda e qualquer contribuição de código.
> Novos padrões só podem ser adicionados com aprovação explícita do proprietário do projecto.

---

## Documentação de Referência

Antes de iniciar qualquer tarefa, ler:

- `docs/profile.md` — dados pessoais e copy aprovado
- `docs/portfolio-plan.md` — estrutura, secções e roadmap

---

## 1. Requisitos Funcionais Obrigatórios

| Requisito              | Detalhe                                                                 |
|------------------------|-------------------------------------------------------------------------|
| Responsividade         | Mobile-first. Funcional em 320px, 768px, 1280px e 1920px               |
| Dark / Light mode      | Toggle manual pelo utilizador. Persistência em `localStorage`           |
| Idiomas                | PT e EN completos. Nenhum texto hardcoded nos componentes               |
| GitHub integration     | Projectos linkados ao GitHub real via API REST                          |
| Backend projects       | Representação visual com diagrama de arquitectura (SVG/Tailwind puro)   |
| Performance            | LCP < 2.5s · CLS < 0.1 · Lighthouse > 90 em todas as categorias        |
| Acessibilidade         | WCAG 2.1 AA — HTML semântico, contraste 4.5:1, navegação por teclado   |

---

## 2. Padrões de Código

### TypeScript
- `strict: true` sempre activo — zero `any` sem justificação documentada
- Props de componentes tipadas com `interface` (não `type` para props)
- Sem type assertions (`as X`) salvo quando inevitável e comentado
- Usar `satisfies` operator para validar objectos de conteúdo

### Componentes
- Um componente por ficheiro — default export — nome PascalCase
- Ficheiros de página/layout: `page.tsx`, `layout.tsx` (convenção App Router)
- Props sempre com `Readonly<>` ou `interface` explícita
- Sem lógica de negócio em componentes de UI — extrair para `lib/` ou hooks

### Styling
- Tailwind v4 exclusivamente — sem CSS modules, sem styled-components
- Ordem de classes: layout → spacing → visual → estado (`hover:`, `dark:`)
- Variantes de componente via `clsx` + `tailwind-merge` (instalar como dep)
- Design tokens definidos em `@theme` no `globals.css` — nunca hardcode de cor/spacing
- Responsividade mobile-first: base → `sm:` → `md:` → `lg:`

### Conteúdo / Copy
- **Zero texto hardcoded** em componentes — todo copy vem de `content/pt.ts` ou `content/en.ts`
- Fontes de verdade: `docs/profile.md` (dados pessoais), `content/projects.ts` (projectos), `content/skills.ts` (skills)

### Internacionalização
- Hook `useLanguage()` para aceder ao copy — nunca aceder directamente ao objecto de conteúdo nos componentes
- Chaves de tradução: `secção.subsecção.chave` — ex: `hero.title`, `about.summary`

---

## 3. Performance

- `next/image` obrigatório para **todas** as imagens — sem `<img>` nativo
- `priority` obrigatório na imagem do hero (above the fold)
- Componentes com animações pesadas: `dynamic(() => import(...), { ssr: false })`
- Framer Motion: importar apenas o necessário (`motion/react` não `framer-motion` completo)
- Sem bibliotecas de diagramas em runtime (D3, Mermaid, etc.) — usar SVG estático ou Tailwind puro
- `export const metadata` obrigatório em cada page segment

---

## 4. Acessibilidade

- Estrutura semântica obrigatória: `<main>`, `<section>`, `<article>`, `<nav>`, `<header>`, `<footer>`
- Cada `<section>` com `aria-label` ou `<h2>` associado
- `focus-visible` estilizado — nunca `outline: none` sem alternativa
- `aria-label` em todos os ícones sem texto visível
- Contraste mínimo: 4.5:1 texto normal, 3:1 texto grande (WCAG AA)

---

## 5. Componentes UI Externos

- Fontes aprovadas: **uiverse.io** e **reactbits**
- Antes de usar qualquer componente externo: verificar licença, performance e acessibilidade
- Adaptar sempre ao design system (tokens de cor e fonte do projecto)
- Animações de uiverse/reactbits: validar que não bloqueiam a thread principal

---

## 6. Git & Commits

Formato **Conventional Commits** obrigatório:

| Prefixo    | Quando usar                                   |
|------------|-----------------------------------------------|
| `feat:`    | nova secção ou funcionalidade                 |
| `fix:`     | correcção de bug visual ou funcional          |
| `style:`   | ajustes de CSS/Tailwind sem lógica            |
| `refactor:`| reorganização sem mudança de comportamento    |
| `chore:`   | deps, config, build, docs                     |
| `content:` | actualização de texto, imagens ou dados       |

- Sem `console.log` em commits para `main`
- `npm run lint` limpo antes de cada commit
- Sem ficheiros `.env` commitados

---

## 7. Estrutura de Ficheiros

Seguir exactamente a estrutura definida em `docs/portfolio-plan.md`.
Criar directórios novos apenas se aprovados. Nomear ficheiros:

- Componentes: `PascalCase.tsx`
- Utilitários/hooks: `camelCase.ts`
- Conteúdo: `camelCase.ts`
- Tipos: `index.ts` em `types/`

---

## 8. O que Nunca Fazer

- Nunca usar `<img>` nativo — usar sempre `next/image`
- Nunca hardcode texto de UI — todo copy via sistema de i18n
- Nunca hardcode cores ou spacing — usar tokens de `@theme`
- Nunca adicionar padrões não aprovados pelo proprietário do projecto
- Nunca usar `any` em TypeScript sem comentário justificativo
- Nunca criar componentes com mais de 150 linhas sem dividir em sub-componentes
- Nunca usar bibliotecas de diagramas em runtime no client (D3, Mermaid, etc.)
- Nunca commitar sem `npm run lint` passar sem erros
