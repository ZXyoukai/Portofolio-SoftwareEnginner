import { cn } from "@/app/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Readonly<ButtonProps>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2",
        {
          primary:
            "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] shadow-sm hover:shadow-md",
          outline:
            "border border-[var(--border-strong)] text-[var(--fg-base)] hover:border-[var(--accent)] hover:text-[var(--accent)] bg-transparent",
          ghost:
            "text-[var(--fg-muted)] hover:text-[var(--fg-base)] hover:bg-[var(--bg-card)] bg-transparent",
        }[variant],
        {
          sm: "text-xs px-3 py-1.5 h-8",
          md: "text-sm px-4 py-2 h-10",
          lg: "text-base px-6 py-3 h-12",
        }[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
