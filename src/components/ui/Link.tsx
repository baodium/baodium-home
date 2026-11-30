import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { site } from "@/data/site";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "children"> & {
  children: ReactNode;
  /** Force external treatment. When omitted, inferred from the URL host. */
  external?: boolean;
  /** @deprecated External icons are automatic for off-site URLs (F4). */
  trailingIcon?: boolean;
  className?: string;
};

export function hrefToString(href: ComponentProps<typeof NextLink>["href"]): string {
  if (typeof href === "string") return href;
  if (typeof href === "object" && href !== null && "pathname" in href) {
    const pathname = typeof href.pathname === "string" ? href.pathname : "";
    const search = typeof href.search === "string" ? href.search : "";
    const hash = typeof href.hash === "string" ? href.hash : "";
    return `${pathname}${search}${hash}`;
  }
  return "/";
}

/** True when the href leaves this site (different host). mailto/tel count as external. */
export function isExternalHref(href: string, siteHost = new URL(site.url).host): boolean {
  if (/^(mailto:|tel:)/i.test(href)) return true;
  if (href.startsWith("/") || href.startsWith("#") || href.startsWith("?")) return false;
  try {
    const url = new URL(href, site.url);
    return url.host !== siteHost;
  } catch {
    return false;
  }
}

export function Link({
  children,
  external,
  trailingIcon: _trailingIcon,
  className = "",
  ...props
}: LinkProps) {
  const href = hrefToString(props.href);
  const treatExternal = external ?? isExternalHref(href);
  const classes = `inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline focus-visible:shadow-[var(--focus)] rounded-[var(--radius-sm)] ${className}`;

  if (treatExternal) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        data-external="true"
      >
        {children}
        <ArrowUpRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          data-external-icon="true"
        />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <NextLink className={classes} data-external="false" {...props}>
      {children}
    </NextLink>
  );
}
