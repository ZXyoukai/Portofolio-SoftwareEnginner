import { ExternalLink, Star } from "lucide-react";
import Badge from "@/app/components/ui/Badge";
import ProjectArchDiagram from "@/app/components/sections/Projects/ProjectArchDiagram";
import { cn } from "@/app/lib/utils";
import type { Project, Lang, GitHubRepo } from "@/app/types";

interface ProjectCardProps {
  project: Project;
  lang: Lang;
  githubRepo: GitHubRepo | null;
  viewOnGithub: string;
  githubComingSoon: string;
  architectureDiagram: string;
  imageComingSoon: string;
}

export default function ProjectCard({
  project,
  lang,
  githubRepo,
  viewOnGithub,
  githubComingSoon,
  architectureDiagram,
  imageComingSoon,
}: Readonly<ProjectCardProps>) {
  const TYPE_COLORS: Record<string, string> = {
    backend:        "accent",
    infrastructure: "default",
    hackathon:      "accent",
    fullstack:      "default",
  } as const;

  return (
    <article
      className={cn(
        "flex flex-col rounded-2xl overflow-hidden",
        "bg-[var(--bg-subtle)] border border-[var(--border)]",
        "hover:border-[var(--accent)]/40 hover:shadow-lg hover:shadow-[var(--accent)]/5",
        "transition-all duration-300"
      )}
    >
      {/* ── Visual area: diagram or image placeholder ──────────── */}
      <div
        className={cn(
          "relative h-52 bg-[var(--bg-card)] border-b border-[var(--border)]",
          "flex items-center justify-center overflow-hidden"
        )}
      >
        {project.hasArchDiagram && project.archLayers ? (
          <ProjectArchDiagram
            layers={project.archLayers}
            label={architectureDiagram}
          />
        ) : project.imageUrl ? (
          // Placeholder: will be replaced with next/image once user provides real URLs
          <div className="w-full h-full bg-[var(--bg-card)] flex items-center justify-center">
            <span className="text-xs text-[var(--fg-subtle)] font-mono">
              {imageComingSoon}
            </span>
          </div>
        ) : (
          <span className="text-xs text-[var(--fg-subtle)] font-mono">
            {imageComingSoon}
          </span>
        )}

        {/* Type badge */}
        <div className="absolute top-3 right-3">
          <Badge variant={TYPE_COLORS[project.type] === "accent" ? "accent" : "default"}>
            {project.type}
          </Badge>
        </div>
      </div>

      {/* ── Content ────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Title */}
        <h3 className="text-base font-semibold text-[var(--fg-base)] leading-snug">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[var(--fg-muted)] leading-relaxed flex-1">
          {project.description[lang]}
        </p>

        {/* Stack badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Footer: GitHub link + stars */}
        <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] mt-auto">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${viewOnGithub} — ${project.title}`}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-medium",
                "text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
              )}
            >
              <ExternalLink size={12} aria-hidden="true" />
              {viewOnGithub}
            </a>
          ) : (
            <span className="text-xs text-[var(--fg-subtle)] font-mono">
              {githubComingSoon}
            </span>
          )}

          {/* Stars (shown when repo data available) */}
          {githubRepo && (
            <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-subtle)]">
              <Star size={12} aria-hidden="true" />
              {githubRepo.stargazers_count}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
