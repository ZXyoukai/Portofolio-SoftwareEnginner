import { cn } from "@/app/lib/utils";

interface SkillBadgeProps {
  name: string;
  className?: string;
}

export default function SkillBadge({ name, className }: Readonly<SkillBadgeProps>) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium",
        "bg-[var(--bg-base)] border border-[var(--border)]",
        "text-[var(--fg-muted)]",
        "hover:border-[var(--accent)]/60 hover:text-[var(--accent)] hover:bg-[var(--accent-subtle)]",
        "transition-colors duration-150 cursor-default",
        className
      )}
    >
      {name}
    </span>
  );
}
