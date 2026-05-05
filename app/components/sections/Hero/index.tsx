"use client";

import dynamic from "next/dynamic";
import { Download, ExternalLink, ArrowDown, Terminal } from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import { cn } from "@/app/lib/utils";
import { GITHUB_PROFILE_URL } from "@/app/lib/constants";

/** Threads loads client-side only — WebGL not available on server */
const Threads = dynamic(() => import("@/app/components/ui/Threads"), {
  ssr: false,
});

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      aria-label="Hero — presentation"
      className={cn(
        "relative min-h-screen flex flex-col items-center justify-center",
        "px-4 sm:px-6 lg:px-8 pt-16 pb-8 overflow-hidden"
      )}
    >
      {/* ── Threads animated background ────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-20 dark:opacity-30"
      >
        <Threads
          color={[0.408, 0.627, 0.388]}
          amplitude={1.5}
          distance={0.3}
          enableMouseInteraction
        />
      </div>

      {/* Radial fade overlay — softens the edges of the threads */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_10%,var(--bg-base)_75%)]"
      />

      {/* ── Accent glow blob ───────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[600px] h-[400px] rounded-full opacity-8 blur-3xl"
        style={{ background: "var(--accent)" }}
      />

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center gap-6">

        {/* Terminal badge — no border, no rounding; mono bg chip */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--bg-card)]/80 backdrop-blur-sm text-[var(--fg-muted)] text-xs font-mono">
          <Terminal size={12} aria-hidden="true" className="text-[var(--accent)]" />
          <span>{t.hero.greeting}</span>
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[var(--fg-base)] leading-none">
          {t.hero.name}
        </h1>

        {/* Animated title */}
        <div className="flex items-center gap-2 text-xl sm:text-2xl md:text-3xl font-mono font-medium">
          <span className="text-[var(--accent)]">&gt;</span>
          <span className="text-[var(--fg-muted)]">{t.hero.title}</span>
          <span
            className="w-0.5 h-7 bg-[var(--accent)] animate-[blink_1s_step-end_infinite]"
            aria-hidden="true"
          />
        </div>

        {/* Tagline */}
        <p className="max-w-2xl text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed">
          {t.hero.tagline}
        </p>

        {/* CTA buttons — square corners throughout */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          {/* Primary: solid accent, no border */}
          <a
            href="/cv.pdf"
            download
            aria-label={t.hero.cta.downloadCv}
            className={cn(
              "inline-flex items-center gap-2 px-6 py-3 font-medium text-sm",
              "bg-[var(--accent)] text-white",
              "hover:bg-[var(--accent-hover)]",
              "transition-colors duration-200"
            )}
          >
            <Download size={16} aria-hidden="true" />
            {t.hero.cta.downloadCv}
          </a>

          {/* Secondary: underline-only, no box border */}
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in new tab)"
            className={cn(
              "inline-flex items-center gap-2 px-6 py-3 font-medium text-sm",
              "border-b-2 border-[var(--border-strong)] text-[var(--fg-base)] bg-[var(--bg-card)]/60 backdrop-blur-sm",
              "hover:border-[var(--accent)] hover:text-[var(--accent)]",
              "transition-colors duration-200"
            )}
          >
            <ExternalLink size={16} aria-hidden="true" />
            {t.hero.cta.github}
          </a>

          {/* Ghost: text only */}
          <a
            href="#contact"
            aria-label={t.hero.cta.contact}
            className={cn(
              "inline-flex items-center gap-2 px-6 py-3 font-medium text-sm",
              "text-[var(--fg-muted)] hover:text-[var(--fg-base)] hover:bg-[var(--bg-card)]/80",
              "transition-all duration-200"
            )}
          >
            {t.hero.cta.contact}
          </a>
        </div>

        {/* Location + availability pill */}
        <div className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)] mt-2">
          <span
            className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse"
            aria-hidden="true"
          />
          <span>Luanda, Angola · Available for opportunities</span>
        </div>
      </div>

      {/* ── Scroll cue ─────────────────────────────────────────────────── */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className={cn(
          "absolute bottom-8 left-1/2 -translate-x-1/2",
          "text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-colors",
          "animate-bounce"
        )}
      >
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
