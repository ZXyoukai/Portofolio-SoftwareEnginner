import { cn } from "@/app/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "lg";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  href?: string;
  target?: React.ComponentPropsWithoutRef<"a">["target"];
  rel?: string;
  download?: boolean | string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  id?: string;
  title?: string;
  tabIndex?: number;
  "aria-label"?: string;
  "aria-current"?: React.AriaAttributes["aria-current"];
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
  "aria-pressed"?: boolean | "mixed";
  "aria-disabled"?: boolean;
}

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

const VARIANT: Record<ButtonVariant, string> = {
  primary: [
    "border border-signal-fill bg-signal-fill font-semibold text-signal-on",
    "hover:border-signal-fill-hover hover:bg-signal-fill-hover hover:text-signal-on",
    "active:border-signal-fill-hover active:bg-signal-fill-hover active:text-signal-on",
    "disabled:border-border-strong disabled:bg-bg-press disabled:text-fg-muted",
  ].join(" "),
  secondary: [
    "border border-border-strong bg-transparent text-fg-base",
    "hover:border-signal hover:text-signal",
    "active:border-signal-hover active:text-signal-hover",
  ].join(" "),
  ghost: "bg-transparent text-fg-muted hover:text-fg-base active:text-signal",
};

const SIZE: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-[2.875rem] px-[1.375rem] text-base",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xs font-sans font-medium whitespace-nowrap",
    "transition-colors duration-color ease-standard",
    "disabled:pointer-events-none disabled:opacity-100",
    FOCUS,
    VARIANT[variant],
    SIZE[size],
    className,
  );
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  target,
  rel,
  download,
  type = "button",
  disabled = false,
  onClick,
  id,
  title,
  tabIndex,
  "aria-label": ariaLabel,
  "aria-current": ariaCurrent,
  "aria-expanded": ariaExpanded,
  "aria-controls": ariaControls,
  "aria-pressed": ariaPressed,
  "aria-disabled": ariaDisabled,
}: Readonly<ButtonProps>) {
  const classNames = cn(
    buttonClasses(variant, size, className),
    disabled && "pointer-events-none",
    disabled && variant === "primary" && "border-border-strong bg-bg-press text-fg-muted",
    disabled && variant !== "primary" && "text-fg-muted",
  );
  const shared = {
    id,
    title,
    tabIndex,
    onClick,
    className: classNames,
    "aria-label": ariaLabel,
    "aria-current": ariaCurrent,
    "aria-expanded": ariaExpanded,
    "aria-controls": ariaControls,
    "aria-pressed": ariaPressed,
    "aria-disabled": (disabled || ariaDisabled) || undefined,
  };

  if (href !== undefined) {
    return (
      <a
        {...shared}
        href={href}
        target={target}
        rel={rel}
        download={download}
        tabIndex={disabled ? -1 : tabIndex}
      >
        {children}
      </a>
    );
  }

  return (
    <button {...shared} type={type} disabled={disabled}>
      {children}
    </button>
  );
}
