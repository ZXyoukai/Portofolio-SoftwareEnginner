export interface CaseStudySectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function CaseStudySection({
  id,
  title,
  children,
}: Readonly<CaseStudySectionProps>) {
  const headingId = `case-${id}`;
  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-x-16 gap-y-4 border-t border-border py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-14"
    >
      <h2 id={headingId} className="font-display text-heading text-fg-base">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
