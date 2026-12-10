import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { IconComponent } from "@/types/icon";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "on-brand"
  | "on-brand-outline";
type ButtonSize = "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconComponent;
  iconPosition?: "left" | "right";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
};

const baseStyles =
  "group/button inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-60";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_14px_30px_-14px_rgba(12,122,75,0.75)] hover:-translate-y-0.5 hover:bg-brand-strong hover:shadow-[0_18px_36px_-16px_rgba(12,122,75,0.8)] focus-visible:ring-brand",
  secondary:
    "border border-line-strong bg-white text-ink shadow-soft hover:-translate-y-0.5 hover:border-brand/30 hover:bg-mint focus-visible:ring-brand",
  ghost:
    "border border-transparent text-ink-soft hover:bg-brand-soft hover:text-brand-strong focus-visible:ring-brand",
  "on-brand":
    "bg-white text-brand-strong shadow-[0_14px_30px_-16px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:bg-brand-soft focus-visible:ring-brand",
  "on-brand-outline":
    "border border-white/30 bg-white/10 text-white backdrop-blur hover:-translate-y-0.5 hover:bg-white/20 focus-visible:ring-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

export function Button({
  children,
  href,
  external = false,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}: ButtonProps) {
  const Icon = icon;
  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  const content = (
    <>
      {Icon && iconPosition === "left" ? (
        <Icon
          className="size-4 shrink-0 transition-transform duration-300 group-hover/button:-translate-x-0.5"
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
      {Icon && iconPosition === "right" ? (
        <Icon
          className="size-4 shrink-0 transition-transform duration-300 group-hover/button:translate-x-0.5"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
