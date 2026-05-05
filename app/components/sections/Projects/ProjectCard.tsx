import { ExternalLink, Star, Server, Container, Trophy, Layers } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { Project, Lang, GitHubRepo } from "@/app/types";

interface ProjectCardProps {
  project: Project;
  lang: Lang;
  githubRepo: GitHubRepo | null;
  viewOnGithub: string;
  githubComingSoon: string;
}

const TYPE_META: Record<
  string,
  { label: string; icon: React.ElementType; accent: string; bg: string }
> = {
  backend:        { label: "Backend",        icon: Server,    accent: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  infrastructure: { label: "Infrastructure", icon: Container, accent: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
  hackathon:      { label: "Hackathon",      icon: Trophy,    accent: "text-amber-400",  bg: "bg-amber-500/10 border-amber-500/20"  },
  fullstack:      { label: "Full Stack",     icon: Layers,    accent: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-500/20"    },
} as const;

const STACK_COLORS: Record<string, string> = {
  "Go":          "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "NestJS":      "bg-red-500/10 text-red-400 border-red-500/20",
  "TypeScript":  "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "C++98":       "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "Docker":      "bg-sky-500/10 text-sky-400 border-sky-500/20",
  "Docker-Compose": "bg-sky-500/10 text-sky-400 border-sky-500/20",
  "PostgreSQL":  "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  "Redis":       "bg-rose-500/10 text-rose-400 border-rose-500/20",
  "Python":      "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Debian":      "bg-red-500/10 text-red-400 border-red-500/20",
  "NGINX":       "bg-green-500/10 text-green-400 border-green-500/20",
  "AWS":         "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

const DEFAULT_STACK_COLOR = "bg-[var(--bg-card)] text-[var(--fg-muted)] border-[var(--border)]";

export default function ProjectCard({
  project,
  lang,
  githubRepo,
  viewOnGithub,
  githubComingSoon,
}: Readonly<ProjectCardProps>) {
  const meta = TYPE_META[project.type] ?? TYPE_META.fullstack;
  const Icon = meta.icon;

  return (
    <article
      className={cn(
        "group flex flex-col rounded-2xl p-5",
        "bg-[var(--bg-base)] border border-[var(--border)]",
        "hover:border-[var(--accent)]/40 hover:shadow-xl hover:shadow-[var(--accent)]/5",
        "transition-all duration-300"
      )}
    >
      {/* ── Header: icon + type badge ─────────────────────────────── */}
      <div className="flex items-start justify-between gap-3 mb-4">
        {/* Type icon */}
        <div
          aria-hidden="true"
          className={cn(
            "w-11 h-11 rounded-xl border flex items-center justify-center shrink-0",
            meta.bg
          )}
        >
          <Icon size={20} className={meta.accent} />
        </div>

        {/* Type badge */}
        <span
          className={cn(
            "text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border",
            meta.bg,
            meta.accent
          )}
        >
          {meta.label}
        </span>
      </div>

      {/* ── Title ─────────────────────────────────────────────────── */}
      <h3 className="text-base font-bold text-[var(--fg-base)] leading-snug mb-2 group-hover:text-[var(--accent)] transition-colors">
        {project.title}
      </h3>

      {/* ── Description ───────────────────────────────────────────── */}
      <p className="text-sm text-[var(--fg-muted)] leading-relaxed flex-1 mb-4">
        {project.description[lang]}
      </p>

      {/* ── Stack pills ───────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className={cn(
              "text-[11px] font-mono font-medium px-2 py-0.5 rounded-md border",
              STACK_COLORS[tech] ?? DEFAULT_STACK_COLOR
            )}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* ── Footer: GitHub ────────────────────────────────────────── */}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${viewOnGithub} — ${project.title} (opens in new tab)`}
            className={cn(
              "inline-flex items-center gap-1.5 text-xs font-medium",
              "text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
            )}
          >
            <ExternalLink size={12} aria-hidden="true" />
            {viewOnGithub}
          </a>
        ) : (
          <span className="text-xs text-[var(--fg-subtle)] italic">
            {githubComingSoon}
          </span>
        )}

        {githubRepo && (
          <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-subtle)]">
            <Star size={11} aria-hidden="true" />
            {githubRepo.stargazers_count}
          </span>
        )}
      </div>
    </article>
  );
}
