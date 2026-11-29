import type { ReactNode } from "react";

type Tone = "info" | "warn" | "bad" | "ok";

const toneClass: Record<Tone, string> = {
  info: "border-info/30 bg-accent-soft text-text",
  warn: "border-warn/30 bg-surface-2 text-text",
  bad: "border-bad/30 bg-surface-2 text-text",
  ok: "border-ok/30 bg-accent-soft text-text",
};

const labelClass: Record<Tone, string> = {
  info: "text-info",
  warn: "text-warn",
  bad: "text-bad",
  ok: "text-ok",
};

export function Callout({
  tone = "info",
  title,
  children,
  className = "",
}: {
  tone?: Tone;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={`rounded-[var(--radius-md)] border px-4 py-3 text-[length:var(--text-sm)] leading-[var(--leading-sm)] ${toneClass[tone]} ${className}`}
      data-tone={tone}
    >
      {title ? (
        <p className={`mb-1 font-semibold ${labelClass[tone]}`}>{title}</p>
      ) : null}
      <div className="text-text-2">{children}</div>
    </aside>
  );
}
