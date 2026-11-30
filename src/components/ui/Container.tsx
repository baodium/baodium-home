import type { ReactNode } from "react";

/**
 * Shared page container (fix pass §1.3 / F13).
 * max-width 1200px, gutter 24px (16px below 640px), centred.
 */
export function Container({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "nav" | "header" | "footer" | "main";
}) {
  return (
    <Tag
      data-container=""
      className={`mx-auto w-full max-w-[var(--content-max)] px-[var(--gutter-mobile)] sm:px-[var(--gutter)] ${className}`}
    >
      {children}
    </Tag>
  );
}
