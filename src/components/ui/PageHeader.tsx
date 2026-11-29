import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  media,
  breadcrumbs,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  media?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <header className={`mb-8 ${className}`}>
      {breadcrumbs?.length ? (
        <Breadcrumb items={breadcrumbs} className="mb-4" />
      ) : null}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          {eyebrow ? (
            <p className="mb-2 text-[length:var(--text-sm)] font-medium leading-[var(--leading-sm)] text-accent">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-[length:var(--text-3xl)] font-semibold leading-[var(--leading-3xl)] text-text">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-[68ch] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
              {description}
            </p>
          ) : null}
          {actions ? <div className="mt-4 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {media ? <div className="shrink-0">{media}</div> : null}
      </div>
    </header>
  );
}
