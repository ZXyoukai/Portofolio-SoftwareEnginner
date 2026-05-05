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
        // Square corners, no box border
        "inline-flex items-center px-2.5 py-0.5 text-xs font-medium transition-colors",
        {
          default: "bg-[var(--bg-card)] text-[var(--fg-muted)]",
          accent:  "bg-[var(--accent-subtle)] text-[var(--accent)]",
          // outline variant: bottom underline instead of full box border
          outline: "border-b border-[var(--border-strong)] text-[var(--fg-muted)] bg-transparent",
        }[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
