import { cn } from "@/app/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className,
}: Readonly<BadgeProps>) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium transition-colors",
        {
          default:
            "bg-[var(--bg-card)] text-[var(--fg-muted)] border border-[var(--border)]",
          accent:
            "bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30",
          outline:
            "border border-[var(--border-strong)] text-[var(--fg-muted)] bg-transparent",
        }[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
