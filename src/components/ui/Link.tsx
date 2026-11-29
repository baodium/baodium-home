import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "children"> & {
  children: ReactNode;
  trailingIcon?: boolean;
  external?: boolean;
};

function hrefToString(href: ComponentProps<typeof NextLink>["href"]): string {
  if (typeof href === "string") return href;
  if (typeof href === "object" && href !== null && "pathname" in href) {
    const pathname = typeof href.pathname === "string" ? href.pathname : "";
    const search = typeof href.search === "string" ? href.search : "";
    const hash = typeof href.hash === "string" ? href.hash : "";
    return `${pathname}${search}${hash}`;
  }
  return "/";
}

export function Link({
  children,
  trailingIcon = false,
  external = false,
  className = "",
  ...props
}: LinkProps) {
  const classes = `inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline focus-visible:shadow-[var(--focus)] rounded-[var(--radius-sm)] ${className}`;

  if (external) {
    return (
      <a
        href={hrefToString(props.href)}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        {trailingIcon ? (
          <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        ) : null}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <NextLink className={classes} {...props}>
      {children}
      {trailingIcon ? (
        <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
      ) : null}
    </NextLink>
  );
}
