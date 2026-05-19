import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  icon?: ReactNode;
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-turquoise text-charcoal shadow-[0_14px_32px_rgba(31,207,193,0.22)] hover:-translate-y-0.5 hover:bg-turquoise-dark hover:text-surface hover:shadow-[0_18px_42px_rgba(13,145,139,0.28)]",
  secondary:
    "border border-[rgba(31,207,193,0.42)] bg-surface/60 text-charcoal hover:-translate-y-0.5 hover:border-turquoise hover:bg-cyan-soft hover:text-turquoise-dark"
};

const baseClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-center text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turquoise sm:px-6";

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
