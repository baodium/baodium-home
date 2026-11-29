"use client";

import {
  useId,
  useState,
  type ReactNode,
} from "react";

export function Tooltip({
  content,
  children,
  className = "",
}: {
  content: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={open ? id : undefined}>{children}</span>
      {open ? (
        <span
          role="tooltip"
          id={id}
          className="absolute bottom-[calc(100%+6px)] left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-[var(--radius-sm)] border border-border bg-text px-2 py-1 text-[length:var(--text-xs)] leading-[var(--leading-xs)] text-on-accent shadow-[var(--shadow-1)]"
        >
          {content}
        </span>
      ) : null}
    </span>
  );
}
