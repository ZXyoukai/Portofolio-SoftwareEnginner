"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, Send, CheckCircle, MapPin } from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import SectionHeader from "@/app/components/ui/SectionHeader";
import ScrollReveal from "@/app/components/ui/ScrollReveal";
import { cn } from "@/app/lib/utils";
import { EMAIL, LINKEDIN_URL } from "@/app/lib/constants";

/** LinkedIn SVG mark — lucide-react removed trademark icons */
function LinkedinMark({ size = 14 }: Readonly<{ size?: number }>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

const inputCls = cn(
  "w-full px-0 py-2.5 text-sm",
  "bg-transparent rounded-none border-b-2 border-[var(--border)]",
  "text-[var(--fg-base)] placeholder:text-[var(--fg-subtle)]",
  "focus:outline-none focus:border-b-0 focus:border-[var(--accent)]",
  "transition-colors duration-200"
);

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact — ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <section
      id="contact"
      aria-label={t.contact.sectionTitle}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">

        {/* ── Section header slides up ───────────────────────── */}
        <ScrollReveal>
          <SectionHeader title={t.contact.sectionTitle} subtitle={t.contact.subtitle} />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10">

          {/* ── Left info panel — slides in from the left ─────── */}
          <ScrollReveal direction="left" delay={80} className="lg:col-span-2">
            <div
              className={cn(
                "p-6",
                "bg-[var(--bg-subtle)] border-l-4 border-[var(--accent)]/50",
                "flex flex-col gap-5"
              )}
            >
              {/* Availability dot + title */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
                  <span className="text-xs font-semibold text-[var(--success)]">Available</span>
                </div>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                  {t.contact.subtitle}
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-[var(--border)]" />

              {/* Contact rows */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-sm text-[var(--fg-muted)]">
                  <MapPin size={14} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <span>{t.contact.location}</span>
                </div>

                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 text-sm text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors group"
                  aria-label={`Email: ${EMAIL}`}
                >
                  <Mail size={14} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <span className="truncate">{EMAIL}</span>
                </a>

                <a
                  href="tel:+244957070303"
                  className="flex items-center gap-3 text-sm text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
                  aria-label="Phone: +244 957 070 303"
                >
                  <Phone size={14} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <span>+244 957 070 303</span>
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
                  aria-label="LinkedIn (opens in new tab)"
                >
                  <LinkedinMark size={14} />
                  <span className="truncate">linkedin.com/in/domingos-germano-franco</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* ── Right form — slides in from the right ─────────── */}
          <ScrollReveal direction="right" delay={160} className="lg:col-span-3">
            {sent ? (
              <div
                role="status"
                aria-live="polite"
                className={cn(
                  "h-full min-h-[260px] flex flex-col items-center justify-center gap-3",
                  "bg-[var(--bg-subtle)] border-l-4 border-[var(--success)] p-8 text-center"
                )}
              >
                <CheckCircle size={44} className="text-[var(--success)]" aria-hidden="true" />
                <p className="text-base font-semibold text-[var(--fg-base)]">
                  {t.contact.form.success}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="c-name" className="block text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-2">
                      {t.contact.form.name}
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Domingos Franco"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-2">
                      {t.contact.form.email}
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="hello@example.com"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-2">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="..."
                    className={cn(inputCls, "resize-none")}
                  />
                </div>

                <button
                  type="submit"
                  className={cn(
                    "self-start inline-flex items-center gap-2",
                    "px-6 py-2.5 font-medium text-sm",
                    "bg-[var(--accent)] text-white",
                    "hover:bg-[var(--accent-hover)]",
                    "transition-colors duration-200",
                    "focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                  )}
                >
                  <Send size={14} aria-hidden="true" />
                  {t.contact.form.submit}
                </button>
              </form>
            )}
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
