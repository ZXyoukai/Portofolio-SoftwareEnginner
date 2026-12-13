import { cn } from "@/app/lib/utils";

export interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className }: Readonly<BadgeProps>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-sm text-fg-base",
        className,
      )}
    >
      {children}
    </span>
  );
}
