"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { useLanguage } from "@/app/hooks/useLanguage";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { cn } from "@/app/lib/utils";
import { EMAIL, LINKEDIN_URL } from "@/app/lib/constants";

/** LinkedIn SVG mark — lucide-react removed trademark icons */
function LinkedinMark({ size = 16 }: Readonly<{ size?: number }>) {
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

const linkBase = cn(
  "flex items-center gap-3 p-4 rounded-xl",
  "bg-[var(--bg-subtle)] border border-[var(--border)]",
  "hover:border-[var(--accent)]/50 hover:text-[var(--accent)]",
  "transition-all duration-200 group"
);

const iconWrap = cn(
  "w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border)]",
  "flex items-center justify-center shrink-0",
  "group-hover:bg-[var(--accent-subtle)] group-hover:border-[var(--accent)]/30 transition-colors"
);

function ContactLinkLabel({
  label,
  display,
}: Readonly<{ label: string; display: string }>) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-widest text-[var(--fg-subtle)] font-semibold">
        {label}
      </p>
      <p className="text-sm text-[var(--fg-muted)] group-hover:text-[var(--accent)] truncate transition-colors">
        {display}
      </p>
    </div>
  );
}

const inputBase = cn(
  "w-full rounded-xl px-4 py-3 text-sm",
  "bg-[var(--bg-base)] border border-[var(--border)]",
  "text-[var(--fg-base)] placeholder:text-[var(--fg-subtle)]",
  "focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30",
  "transition-colors duration-200"
);

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  }

  return (
    <section
      id="contact"
      aria-label={t.contact.sectionTitle}
      className="py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title={t.contact.sectionTitle}
          subtitle={t.contact.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

          {/* ── Left: contact info ───────────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Location */}
            <div className="flex items-center gap-3 text-sm text-[var(--fg-muted)]">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center shrink-0"
              >
                <MapPin size={16} className="text-[var(--accent)]" />
              </div>
              <span>{t.contact.location}</span>
            </div>

            {/* Contact links */}
            <div className="flex flex-col gap-3">

              {/* Email */}
              <a href={`mailto:${EMAIL}`} aria-label={`Email: ${EMAIL}`} className={linkBase}>
                <div aria-hidden="true" className={iconWrap}>
                  <Mail size={16} className="text-[var(--accent)]" />
                </div>
                <ContactLinkLabel label="Email" display={EMAIL} />
              </a>

              {/* Phone */}
              <a href="tel:+244957070303" aria-label="Phone: +244 957 070 303" className={linkBase}>
                <div aria-hidden="true" className={iconWrap}>
                  <Phone size={16} className="text-[var(--accent)]" />
                </div>
                <ContactLinkLabel label="Phone" display="+244 957 070 303" />
              </a>

              {/* LinkedIn */}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in new tab)"
                className={linkBase}
              >
                <div aria-hidden="true" className={iconWrap}>
                  <LinkedinMark size={16} />
                </div>
                <ContactLinkLabel
                  label="LinkedIn"
                  display="linkedin.com/in/domingos-germano-franco"
                />
              </a>
            </div>

            {/* Availability indicator */}
            <div
              className={cn(
                "flex items-center gap-2.5 p-4 rounded-xl",
                "bg-[var(--bg-subtle)] border border-[var(--border)]"
              )}
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[var(--success)] animate-pulse shrink-0"
              />
              <p className="text-sm text-[var(--fg-muted)]">
                {t.contact.subtitle}
              </p>
            </div>
          </div>

          {/* ── Right: form ──────────────────────────────────────── */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className={cn(
                  "flex flex-col items-center justify-center gap-4 h-full min-h-64",
                  "rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] p-8 text-center"
                )}
              >
                <CheckCircle
                  size={48}
                  className="text-[var(--success)]"
                  aria-hidden="true"
                />
                <p className="text-lg font-semibold text-[var(--fg-base)]">
                  {t.contact.form.success}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                className="flex flex-col gap-4"
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-1.5"
                  >
                    {t.contact.form.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Domingos Franco"
                    className={inputBase}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-1.5"
                  >
                    {t.contact.form.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="hello@example.com"
                    className={inputBase}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-widest text-[var(--fg-subtle)] mb-1.5"
                  >
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="..."
                    className={cn(inputBase, "resize-none")}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className={cn(
                    "inline-flex items-center justify-center gap-2",
                    "px-6 py-3 rounded-xl font-medium text-sm",
                    "bg-[var(--accent)] text-white",
                    "hover:bg-[var(--accent-hover)] shadow-sm hover:shadow-lg hover:shadow-[var(--accent)]/20",
                    "transition-all duration-200",
                    "focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                  )}
                >
                  <Send size={15} aria-hidden="true" />
                  {t.contact.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
