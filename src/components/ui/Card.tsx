import NextLink from "next/link";
import type { ReactNode } from "react";

export function Card({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  const base =
    `block rounded-[var(--radius-lg)] border border-border bg-surface p-4 ${
      href
        ? "transition-shadow hover:shadow-[var(--shadow-2)] focus-visible:shadow-[var(--focus)]"
        : ""
    } ${className}`;

  if (href) {
    return (
      <NextLink href={href} className={base}>
        {children}
      </NextLink>
    );
  }

  return <div className={base}>{children}</div>;
}
