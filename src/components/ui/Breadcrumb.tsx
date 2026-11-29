import NextLink from "next/link";
import type { ReactNode } from "react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumb({
  items,
  className = "",
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="text-text-3">
                  /
                </span>
              ) : null}
              {item.href && !last ? (
                <NextLink
                  href={item.href}
                  className="rounded-[var(--radius-sm)] hover:text-text focus-visible:shadow-[var(--focus)]"
                >
                  {item.label}
                </NextLink>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={last ? "text-text font-medium" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function BreadcrumbTrail({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
