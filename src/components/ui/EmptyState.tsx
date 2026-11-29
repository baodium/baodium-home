import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
  className = "",
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-start gap-3 rounded-[var(--radius-lg)] border border-border bg-surface p-6 ${className}`}
    >
      <h2 className="text-[length:var(--text-lg)] font-semibold leading-[var(--leading-lg)] text-text">
        {title}
      </h2>
      {description ? (
        <p className="max-w-prose text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
          {description}
        </p>
      ) : null}
      {action}
    </div>
  );
}
