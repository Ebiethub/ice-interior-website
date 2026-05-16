import type { HTMLAttributes, ReactNode } from "react";

type FadeInProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function FadeIn({ children, className = "", ...props }: FadeInProps) {
  return (
    <div className={`fade-in-up ${className}`} {...props}>
      {children}
    </div>
  );
}
