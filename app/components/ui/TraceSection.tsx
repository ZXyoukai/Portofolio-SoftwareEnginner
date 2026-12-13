import SectionHeader from "@/app/components/ui/SectionHeader";
import { cn } from "@/app/lib/utils";

export interface TraceSectionProps {
  id: string;
  /** Accessible name. With `titled`, it is also the h2. */
  label: string;
  /** Renders `label` as the h2. Without it, `label` is only aria-label. */
  titled?: boolean;
  children: React.ReactNode;
  density?: "default" | "hero";
  className?: string;
}

export default function TraceSection({
  id,
  label,
  titled = false,
  children,
  density = "default",
  className,
}: Readonly<TraceSectionProps>) {
  const headingId = titled ? `${id}-title` : undefined;

  return (
    <section
      id={id}
      aria-label={titled ? undefined : label}
      aria-labelledby={headingId}
      className={cn(
        density === "hero"
          ? "pt-8 pb-14 lg:pt-[4.5rem] lg:pb-[5.25rem]"
          : "py-16 md:py-20 lg:py-[6.25rem]",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-page px-5 lg:px-8">
        {titled ? (
          <SectionHeader title={label} headingId={headingId} />
        ) : null}
        {children}
      </div>
    </section>
  );
}
