import type { ReactNode } from "react";

type Tone = "neutral" | "accent" | "status";
type Status = "ok" | "warn" | "bad" | "info";

const toneClass: Record<Tone, string> = {
  neutral: "bg-surface-2 text-text-2 border-border",
  accent: "bg-accent-soft text-accent border-transparent",
  status: "border-transparent",
};

const statusClass: Record<Status, string> = {
  ok: "bg-accent-soft text-ok",
  warn: "bg-surface-2 text-warn",
  bad: "bg-surface-2 text-bad",
  info: "bg-accent-soft text-info",
};

export function Tag({
  children,
  tone = "neutral",
  status = "info",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  status?: Status;
  className?: string;
}) {
  const statusTone = tone === "status" ? statusClass[status] : "";
  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-0.5 text-[length:var(--text-xs)] font-medium leading-[var(--leading-xs)] ${toneClass[tone]} ${statusTone} ${className}`}
    >
      {children}
    </span>
  );
}
