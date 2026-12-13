import { cn } from "@/app/lib/utils";

export interface SectionHeaderProps {
  title: string;
  headingId?: string;
  className?: string;
}

export default function SectionHeader({
  title,
  headingId,
  className,
}: Readonly<SectionHeaderProps>) {
  return (
    <header className={cn("mb-10", className)}>
      <h2 id={headingId} className="font-display text-title text-balance text-fg-base">
        {title}
      </h2>
    </header>
  );
}
