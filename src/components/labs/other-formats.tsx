import NextLink from "next/link";
import { labsCopy, labsFormatCards } from "../../../content/copy/labs";

export function OtherFormats() {
  const items = labsFormatCards();
  return (
    <section
      className="mt-[var(--space-24)]"
      aria-labelledby="labs-formats-title"
    >
      <h2
        id="labs-formats-title"
        className="text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)] text-text-2"
      >
        {labsCopy.moreTitle}
      </h2>
      <ul className="mt-[var(--space-6)] grid gap-[var(--space-4)] sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            <NextLink
              href={item.href}
              className="block rounded-[var(--radius-lg)] border border-border bg-surface p-[var(--space-4)] transition-shadow hover:shadow-[var(--shadow-2)] focus-visible:shadow-[var(--focus)]"
            >
              <span className="flex items-baseline justify-between gap-[var(--space-3)]">
                <span className="text-[length:var(--text-lg)] font-semibold leading-[var(--leading-lg)] text-text">
                  {item.title}
                </span>
                <span className="font-mono text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2 tabular-nums">
                  {item.count}
                </span>
              </span>
              <span className="mt-[var(--space-2)] block text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
                {item.body}
              </span>
              <span className="mt-[var(--space-3)] inline-flex text-[length:var(--text-sm)] font-medium leading-[var(--leading-sm)] text-accent">
                {item.action}
              </span>
            </NextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
