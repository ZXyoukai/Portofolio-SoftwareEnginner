import { cn } from "@/app/lib/utils";

interface NavLinkProps {
  href: string;
  label: string;
  current: boolean;
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}

export default function NavLink({
  href,
  label,
  current,
  variant,
  onNavigate,
}: Readonly<NavLinkProps>) {
  const shape =
    variant === "desktop"
      ? "inline-flex h-11 items-center whitespace-nowrap text-sm"
      : "flex min-h-12 items-center rounded-md px-3 font-display text-heading";
  const tone = current
    ? "text-signal"
    : variant === "mobile"
      ? "text-fg-base hover:bg-bg-press"
      : "text-fg-muted hover:text-fg-base";

  return (
    <a
      href={href}
      onClick={onNavigate}
      aria-current={current ? "true" : undefined}
      className={cn("transition-colors duration-color ease-standard", shape, tone)}
    >
      {label}
    </a>
  );
}
