# Portfólio — Domingos Germano Franco

Portfólio pessoal de **Domingos Germano Franco**, Software Engineer · Backend Developer em Luanda, Angola.
Site bilingue (PT/EN) com tema claro e escuro, uma página por projecto, ligação ao perfil do GitHub e uma secção que mede um pedido real no browser de quem visita.

🔗 **Site:** [domgermano.dev](https://domgermano.dev)

## Stack

| Camada     | Tecnologia                                  |
|------------|---------------------------------------------|
| Framework  | Next.js 16 (App Router)                     |
| UI         | React 19 · TypeScript (strict)              |
| Estilos    | Tailwind CSS v4 (design tokens em `@theme`) |
| Ícones     | lucide-react                                |
| Desenhos   | SVG de uma só linha, gerado em `app/lib/sona` |
| Dados      | Ficheiros TypeScript em `app/content`       |
| Qualidade  | ESLint 9 (flat config)                      |

## Scripts

```bash
npm install       # instalar dependências
npm run dev       # servidor de desenvolvimento em http://localhost:3000
npm run build     # build de produção
npm run start     # servir o build de produção
npm run lint      # ESLint
npx tsc --noEmit  # verificação de tipos
```

## Estrutura

```
app/
  [lang]/               # /pt e /en: início, projects, projects/[slug], uses
  global-not-found.tsx  # 404
  sitemap.ts · robots.ts
  globals.css           # Tailwind v4 + design tokens
  components/
    layout/             # Navbar, Footer, toggles de tema e idioma
    sections/           # Hero, Work, Request, Experience, Skills, Path, Contact…
    command/            # paleta de comandos (⌘K)
    ui/                 # primitivos reutilizáveis (Button, Badge, PageHead, Sona…)
  content/              # copy PT/EN (pt.ts, en.ts), studies/ (projectos) e skills
  lib/                  # constantes, i18n, desenhos e cliente GitHub
  types/                # tipos partilhados
docs/
  profile.md            # dados pessoais, fonte de verdade
  portfolio-plan.md     # plano original
public/                 # imagens estáticas
```

Todo o texto da interface vive em `app/content/pt.ts` e `app/content/en.ts` e é lido pelo dicionário de `app/lib/i18n`. Regras de contribuição em [`AGENTS.md`](AGENTS.md).

## Cores

As cores dos temas claro e escuro estão definidas em `app/globals.css`.

## Currículo

O site só apresenta a opção de descarregar o CV se `public/cv.pdf` existir na altura da compilação.

## Deploy (Vercel)

1. Importar o repositório em [vercel.com/new](https://vercel.com/new) — o preset Next.js é detectado automaticamente.
2. Configurar o domínio `domgermano.dev` em *Settings → Domains*.
3. Se o domínio mudar, actualizar `SITE_URL` em `app/lib/constants.ts` (usado em metadados, sitemap, robots e JSON-LD).

## Licença

Código © Domingos Germano Franco. Os desenhos são inspirados nos sona do povo Cokwe.
