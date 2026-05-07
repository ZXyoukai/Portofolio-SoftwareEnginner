import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { Project, Lang, GitHubRepo } from "@/app/types";

interface ProjectCardProps {
  project: Project;
  lang: Lang;
  githubRepo: GitHubRepo | null;
  viewOnGithub: string;
  githubComingSoon: string;
}

// Atmospheric multi-radial placeholder gradients — one per project type.
// Dark, cinematic, distinct. Works on both light and dark page backgrounds.
const PLACEHOLDER_BG: Record<string, string> = {
  backend: [
    "radial-gradient(ellipse at 12% 88%, oklch(0.30 0.14 285 / 0.85) 0%, transparent 52%)",
    "radial-gradient(ellipse at 88% 12%, oklch(0.20 0.10 265 / 0.70) 0%, transparent 52%)",
    "radial-gradient(ellipse at 50% 50%, oklch(0.16 0.06 275 / 0.50) 0%, transparent 70%)",
    "oklch(0.10 0.03 272)",
  ].join(", "),

  infrastructure: [
    "radial-gradient(ellipse at 88% 88%, oklch(0.33 0.13 52 / 0.85) 0%, transparent 55%)",
    "radial-gradient(ellipse at 12% 12%, oklch(0.22 0.08 38 / 0.70) 0%, transparent 55%)",
    "radial-gradient(ellipse at 50% 30%, oklch(0.18 0.06 45 / 0.40) 0%, transparent 60%)",
    "oklch(0.10 0.03 45)",
  ].join(", "),

  hackathon: [
    "radial-gradient(ellipse at 50% 5%, oklch(0.36 0.15 174 / 0.85) 0%, transparent 62%)",
    "radial-gradient(ellipse at 90% 90%, oklch(0.24 0.10 195 / 0.70) 0%, transparent 52%)",
    "radial-gradient(ellipse at 10% 80%, oklch(0.18 0.07 160 / 0.50) 0%, transparent 50%)",
    "oklch(0.10 0.04 180)",
  ].join(", "),

  fullstack: [
    "radial-gradient(ellipse at 18% 18%, oklch(0.30 0.12 148 / 0.80) 0%, transparent 52%)",
    "radial-gradient(ellipse at 82% 82%, oklch(0.24 0.10 220 / 0.70) 0%, transparent 52%)",
    "radial-gradient(ellipse at 65% 20%, oklch(0.18 0.06 168 / 0.45) 0%, transparent 55%)",
    "oklch(0.10 0.03 168)",
  ].join(", "),
};

const TYPE_LABELS: Record<string, string> = {
  backend: "Backend",
  infrastructure: "Infrastructure",
  hackathon: "Hackathon",
  fullstack: "Full Stack",
};

export default function ProjectCard({
  project,
  lang,
  githubRepo,
  viewOnGithub,
  githubComingSoon,
}: Readonly<ProjectCardProps>) {
  const bg = PLACEHOLDER_BG[project.type] ?? PLACEHOLDER_BG.fullstack;
  const typeLabel = TYPE_LABELS[project.type] ?? project.type;

  return (
    <article
      className="group relative overflow-hidden aspect-[4/3]"
      aria-label={project.title}
    >
      {/* ── Background: image or atmospheric placeholder ───────── */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
        )}
      >
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full" style={{ background: bg }} />
        )}
      </div>

      {/* ── Grid texture — reinforces technical/architectural feel ─ */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: [
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "28px 28px",
          opacity: 0.028,
        }}
      />

      {/* ── Permanent bottom gradient — title always readable ───── */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, oklch(0.07 0.02 272 / 0.97) 0%, oklch(0.07 0.02 272 / 0.6) 55%, transparent 100%)",
        }}
      />

      {/* ── Type label — top left, fades out on expand ────────────── */}
      <div
        className={cn(
          "absolute top-4 left-4 z-10 pointer-events-none",
          "transition-opacity duration-300",
          "group-hover:opacity-0 group-focus-within:opacity-0"
        )}
        aria-hidden="true"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/45">
          {typeLabel}
        </span>
      </div>

      {/* ── Bottom content panel ───────────────────────────────────── */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        {/* Extended dark overlay — fades in on hover for deeper coverage */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 -top-24 bottom-0 pointer-events-none",
            "transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
          )}
          style={{
            background:
              "linear-gradient(to top, oklch(0.06 0.02 272 / 0.98) 0%, oklch(0.06 0.02 272 / 0.85) 50%, transparent 100%)",
          }}
        />

        <div className="relative px-5 pb-5">
          {/* Collapsible content: description + link expand upward on hover */}
          <div
            className={cn(
              "grid grid-rows-[0fr]",
              "group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]",
              "transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            )}
          >
            <div className="overflow-hidden">
              {/* Description */}
              <p
                className={cn(
                  "text-sm leading-relaxed text-white/68 pt-1 pb-3",
                  "translate-y-1 opacity-0",
                  "group-hover:translate-y-0 group-hover:opacity-100",
                  "group-focus-within:translate-y-0 group-focus-within:opacity-100",
                  "transition-all duration-300 delay-150"
                )}
              >
                {project.description[lang]}
              </p>

              {/* Footer: GitHub link + star count */}
              <div
                className={cn(
                  "flex items-center justify-between pb-3",
                  "translate-y-1 opacity-0",
                  "group-hover:translate-y-0 group-hover:opacity-100",
                  "group-focus-within:translate-y-0 group-focus-within:opacity-100",
                  "transition-all duration-300 delay-200"
                )}
              >
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${viewOnGithub} — ${project.title} (opens in new tab)`}
                    className={cn(
                      "inline-flex items-center gap-1.5",
                      "text-xs font-semibold tracking-wide",
                      "text-[var(--accent)] hover:text-white",
                      "transition-colors duration-150"
                    )}
                  >
                    {viewOnGithub}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs italic text-white/35">
                    {githubComingSoon}
                  </span>
                )}

                {githubRepo && (
                  <span className="inline-flex items-center gap-1 text-xs text-white/35">
                    <Star size={11} aria-hidden="true" />
                    {githubRepo.stargazers_count}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Title — always visible at bottom of card */}
          <h3
            className={cn(
              "text-[15px] font-bold text-white leading-snug pt-1",
              "transition-colors duration-200"
            )}
          >
            {project.title}
          </h3>
        </div>
      </div>
    </article>
  );
}
