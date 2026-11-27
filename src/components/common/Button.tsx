import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant = "dark" | "cream" | "purple";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  variant = "dark",
  fullWidth = false,
  type = "button",
  disabled = false,
  onClick,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const classes = [
    "podlux-btn",
    `podlux-btn--${variant}`,
    fullWidth ? "podlux-btn--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="podlux-btn__label">{children}</span>
      <span className="podlux-btn__overlay" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
