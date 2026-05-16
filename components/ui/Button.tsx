import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  icon?: ReactNode;
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-charcoal text-surface hover:bg-bronze-dark",
  secondary:
    "border border-[var(--line)] bg-transparent text-charcoal hover:border-bronze hover:text-bronze-dark"
};

const baseClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-center text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze sm:px-6";

export function Button({
  children,
  className = "",
  href,
  icon,
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = `${baseClass} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        <span>{children}</span>
        {icon}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
