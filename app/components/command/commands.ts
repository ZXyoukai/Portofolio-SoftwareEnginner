import { localePath, projectPath, sectionHref } from "@/app/lib/i18n/hrefs";
import type { SectionId } from "@/app/lib/i18n/locales";
import {
  CV_PATH,
  EMAIL,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  LINKEDIN_URL,
} from "@/app/lib/constants";
import type { CaseStudy } from "@/app/types/content";
import type { Dictionary } from "@/app/types/dictionary";
import type { Locale } from "@/app/types/locale";

const DIACRITICS = /[\u0300-\u036f]/g;
const SUDO_QUERY = "sudo";

export const COMMAND_LIST_ID = "command-palette-list";
export const COMMAND_TITLE_ID = "command-palette-title";
export const COMMAND_STATUS_ID = "command-palette-status";

export type CommandGroupId = "go" | "projects" | "actions" | "outside";
export type PaletteMode = "results" | "empty" | "sudo";

export type PaletteAction =
  | { readonly kind: "navigate"; readonly href: string }
  | { readonly kind: "external"; readonly href: string }
  | { readonly kind: "download"; readonly href: string }
  | { readonly kind: "theme" }
  | { readonly kind: "locale"; readonly locale: Locale }
  | { readonly kind: "copy-email" }
  | { readonly kind: "note" };

export interface PaletteCommand {
  readonly id: string;
  readonly group: CommandGroupId;
  readonly label: string;
  readonly detail: string;
  readonly keywords: string;
  readonly featured: boolean;
  readonly action: PaletteAction;
}

export interface CommandSection {
  readonly id: CommandGroupId;
  readonly items: readonly PaletteCommand[];
}

export interface PaletteView {
  readonly mode: PaletteMode;
  readonly items: readonly PaletteCommand[];
}

export interface KeyPlan {
  readonly kind: "move" | "run" | "close" | "contact" | "ignore";
  readonly index?: number;
}

interface GoTarget {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly href: string;
}

interface BuildCommandsInput {
  readonly lang: Locale;
  readonly t: Dictionary;
  readonly studies: readonly CaseStudy[];
  readonly showCv: boolean;
  readonly onHome: boolean;
}

const GROUP_ORDER: readonly CommandGroupId[] = ["go", "projects", "actions", "outside"];

export function optionDomId(id: string): string {
  return `command-option-${id}`;
}

export function normalizeQuery(value: string): string {
  return value.normalize("NFD").replace(DIACRITICS, "").toLowerCase().trim();
}

function keys(...parts: readonly string[]): string {
  return normalizeQuery(parts.filter((part) => part.length > 0).join(" "));
}

function goTargets(lang: Locale, t: Dictionary, onHome: boolean): readonly GoTarget[] {
  const section = (id: Exclude<SectionId, "hero">): GoTarget => ({
    id,
    label: t.nav[id],
    detail: `#${id}`,
    href: sectionHref(lang, id, onHome),
  });
  return [
    section("work"),
    section("experience"),
    {
      id: "projects",
      label: t.projects.archiveTitle,
      detail: "/projects",
      href: localePath(lang, "/projects"),
    },
    section("skills"),
    section("path"),
    section("contact"),
  ];
}

export function buildCommands(input: BuildCommandsInput): readonly PaletteCommand[] {
  const { lang, t, studies, showCv, onHome } = input;
  const goLabel = t.command.groups.go;
  const projectLabel = t.command.groups.projects;
  const actionLabel = t.command.groups.actions;
  const outsideLabel = t.command.groups.outside;
  const commands: PaletteCommand[] = [];

  for (const target of goTargets(lang, t, onHome)) {
    commands.push({
      id: `go-${target.id}`,
      group: "go",
      label: target.label,
      detail: target.detail,
      keywords: keys(target.label, target.id, goLabel),
      featured: false,
      action: { kind: "navigate", href: target.href },
    });
  }

  for (const study of studies) {
    const title = study.title[lang];
    const kind = study.kindLabel[lang];
    commands.push({
      id: `project-${study.id}`,
      group: "projects",
      label: title,
      detail: kind,
      keywords: keys(
        title,
        study.caseTitle[lang],
        kind,
        study.id,
        study.stack.join(" "),
        projectLabel,
      ),
      featured: study.visibility === "featured",
      action: { kind: "navigate", href: projectPath(lang, study.id) },
    });
  }

  commands.push({
    id: "action-theme",
    group: "actions",
    label: t.command.actions.theme,
    detail: "",
    keywords: keys(t.command.actions.theme, t.themeToggle.label, actionLabel),
    featured: false,
    action: { kind: "theme" },
  });
  commands.push({
    id: "action-lang-pt",
    group: "actions",
    label: t.command.actions.langPt,
    detail: t.languageToggle.options.pt.short,
    keywords: keys(t.command.actions.langPt, t.languageToggle.options.pt.name, actionLabel),
    featured: false,
    action: { kind: "locale", locale: "pt" },
  });
  commands.push({
    id: "action-lang-en",
    group: "actions",
    label: t.command.actions.langEn,
    detail: t.languageToggle.options.en.short,
    keywords: keys(t.command.actions.langEn, t.languageToggle.options.en.name, actionLabel),
    featured: false,
    action: { kind: "locale", locale: "en" },
  });
  commands.push({
    id: "action-email",
    group: "actions",
    label: t.command.actions.copyEmail,
    detail: EMAIL,
    keywords: keys(t.command.actions.copyEmail, t.contact.emailLabel, EMAIL, actionLabel),
    featured: false,
    action: { kind: "copy-email" },
  });

  if (showCv) {
    commands.push({
      id: "action-cv",
      group: "actions",
      label: t.command.actions.downloadCv,
      detail: "",
      keywords: keys(t.command.actions.downloadCv, t.hero.cta.downloadCv, actionLabel),
      featured: false,
      action: { kind: "download", href: CV_PATH },
    });
  }

  commands.push({
    id: "outside-github",
    group: "outside",
    label: t.hero.cta.github,
    detail: GITHUB_USERNAME,
    keywords: keys(t.hero.cta.github, GITHUB_USERNAME, outsideLabel),
    featured: false,
    action: { kind: "external", href: GITHUB_PROFILE_URL },
  });
  commands.push({
    id: "outside-linkedin",
    group: "outside",
    label: t.path.linkedin,
    detail: "",
    keywords: keys(t.path.linkedin, outsideLabel),
    featured: false,
    action: { kind: "external", href: LINKEDIN_URL },
  });

  return commands;
}

function sudoCommand(label: string): PaletteCommand {
  return {
    id: "sudo",
    group: "actions",
    label,
    detail: "",
    keywords: SUDO_QUERY,
    featured: false,
    action: { kind: "note" },
  };
}

/** Every token must hit a word. Short tokens match the start, so "in" does not hit "engineering". */
function matchesQuery(keywords: string, query: string): boolean {
  const tokens = query.split(/\s+/).filter((token) => token.length > 0);
  const words = keywords.split(/\s+/).filter((word) => word.length > 0);
  return tokens.every((token) =>
    words.some((word) => word.startsWith(token) || (token.length >= 3 && word.includes(token))),
  );
}

export function paletteView(
  commands: readonly PaletteCommand[],
  rawQuery: string,
  sudoLabel: string,
): PaletteView {
  const query = normalizeQuery(rawQuery);
  if (query === SUDO_QUERY) return { mode: "sudo", items: [sudoCommand(sudoLabel)] };
  const items =
    query.length === 0
      ? commands.filter((command) => command.group === "go" || command.featured)
      : commands.filter((command) => matchesQuery(command.keywords, query));
  if (items.length === 0) return { mode: "empty", items };
  return { mode: "results", items };
}

export function groupCommands(items: readonly PaletteCommand[]): readonly CommandSection[] {
  const sections: CommandSection[] = [];
  for (const id of GROUP_ORDER) {
    const grouped = items.filter((item) => item.group === id);
    if (grouped.length > 0) sections.push({ id, items: grouped });
  }
  return sections;
}

export function commandHref(command: PaletteCommand): string | null {
  const action = command.action;
  if (action.kind === "navigate" || action.kind === "external" || action.kind === "download") {
    return action.href;
  }
  return null;
}

export function planKey(key: string, index: number, count: number, mode: PaletteMode): KeyPlan {
  if (key === "Escape") return { kind: "close" };
  if (key === "ArrowDown" && count > 0) return { kind: "move", index: (index + 1) % count };
  if (key === "ArrowUp" && count > 0) return { kind: "move", index: (index - 1 + count) % count };
  if (key === "Home" && count > 0) return { kind: "move", index: 0 };
  if (key === "End" && count > 0) return { kind: "move", index: count - 1 };
  if (key === "Enter" && mode === "empty") return { kind: "contact" };
  if (key === "Enter" && count > 0) return { kind: "run" };
  return { kind: "ignore" };
}
