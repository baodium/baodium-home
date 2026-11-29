import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent hover:bg-accent-hover border border-transparent",
  secondary:
    "bg-surface text-text border border-border hover:border-border-strong hover:bg-surface-2",
  ghost:
    "bg-transparent text-text-2 border border-transparent hover:bg-surface-2 hover:text-text",
};

const sizeClass: Record<Size, string> = {
  sm: "min-h-8 px-3 text-[length:var(--text-sm)] leading-[var(--leading-sm)]",
  md: "min-h-10 px-4 text-[length:var(--text-base)] leading-[var(--leading-base)]",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-medium transition-colors focus-visible:shadow-[var(--focus)] disabled:opacity-40 disabled:pointer-events-none ${variantClass[variant]} ${sizeClass[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
