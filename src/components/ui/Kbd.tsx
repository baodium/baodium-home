import type { ReactNode } from "react";

export function Kbd({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={`inline-flex min-w-[1.5rem] items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[length:var(--text-xs)] leading-[var(--leading-xs)] text-text-2 ${className}`}
    >
      {children}
    </kbd>
  );
}
