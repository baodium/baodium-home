/**
 * Host + path redirects so labs.baodium.com and rebuild-era URLs land on baodium.com.
 * Restored site routes (/system-design, /sre-labs, /labs) stay canonical.
 */

export const APEX_ORIGIN = "https://baodium.com";
export const LABS_HOST = "labs.baodium.com";
export const WWW_HOST = "www.baodium.com";
export const APEX_HOST = "baodium.com";

/** Static lesson slugs under /sre-labs/<slug>. */
export const LESSON_SLUGS = [
  "alert",
  "analytics",
  "api",
  "capacity",
  "cascade",
  "deployment",
  "instrument",
  "slo",
] as const;

/** Product ids that host incident workspaces. */
export const PRODUCT_IDS = ["larder", "northlight", "porch"] as const;

export type PathRedirect = {
  from: string;
  to: string;
};

/**
 * Rebuild-era public paths → restored routes on baodium.com.
 * More-specific prefixes must be checked before less-specific ones.
 */
export const EXACT_PATH_REDIRECTS: readonly PathRedirect[] = [
  { from: "/labs/book", to: "/system-design/experience" },
  { from: "/book", to: "/system-design" },
  { from: "/labs/local", to: "/sre-labs/observability/setup" },
  { from: "/labs/exercises", to: "/sre-labs/coding" },
  { from: "/labs/lessons", to: "/sre-labs" },
  ...LESSON_SLUGS.map((slug) => ({
    from: `/labs/lessons/${slug}`,
    to: `/sre-labs/${slug}`,
  })),
] as const;

function stripTrailingSlash(path: string): string {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path === "" ? "/" : path;
}

/**
 * Map a rebuild-era path to its restored destination, or null if unchanged.
 */
export function mapLegacyPath(pathname: string): string | null {
  const path = stripTrailingSlash(pathname.startsWith("/") ? pathname : `/${pathname}`);

  for (const rule of EXACT_PATH_REDIRECTS) {
    if (path === rule.from) return rule.to;
  }

  if (path.startsWith("/labs/book/")) {
    return `/system-design/experience/${path.slice("/labs/book/".length)}`;
  }

  // Page routes only — leave /book/book-hero.gif and /book/figures/* alone.
  if (path.startsWith("/book/")) {
    const rest = path.slice("/book/".length);
    if (!rest || rest.includes(".") || rest.startsWith("figures/")) return null;
    return `/system-design/${rest}`;
  }

  if (path.startsWith("/labs/exercises/")) {
    return `/sre-labs/coding/${path.slice("/labs/exercises/".length)}`;
  }

  for (const product of PRODUCT_IDS) {
    const prefix = `/labs/incidents/${product}/`;
    if (path.startsWith(prefix)) {
      const incident = path.slice(prefix.length);
      if (incident && !incident.includes("/")) {
        return `/sre-labs/${product}/${incident}`;
      }
    }
  }

  return null;
}

/**
 * Destination path on the apex host for a labs.baodium.com request.
 * Root → /labs; rebuild paths map to restored routes; everything else keeps the same path.
 */
export function mapLabsHostPath(pathname: string): string {
  const path = stripTrailingSlash(pathname.startsWith("/") ? pathname : `/${pathname}`);
  if (path === "/") return "/labs";
  return mapLegacyPath(path) ?? path;
}

/** Absolute Location for a permanent redirect onto baodium.com. */
export function apexLocation(path: string): string {
  const normalized = stripTrailingSlash(path.startsWith("/") ? path : `/${path}`);
  return `${APEX_ORIGIN}${normalized === "/" ? "/" : normalized}`;
}

/**
 * Next.js `redirects()` entries for rebuild-era path renames (permanent → 308).
 * Host-based labs → apex moves live in middleware.
 */
export function nextPathRedirects(): Array<{
  source: string;
  destination: string;
  permanent: true;
}> {
  return [
    {
      source: "/labs/book",
      destination: "/system-design/experience",
      permanent: true,
    },
    {
      source: "/labs/book/:slug*",
      destination: "/system-design/experience/:slug*",
      permanent: true,
    },
    {
      source: "/book",
      destination: "/system-design",
      permanent: true,
    },
    // Single segment without a file extension (not book-hero.gif / figures).
    {
      source: "/book/:slug([^/.]+)",
      destination: "/system-design/:slug",
      permanent: true,
    },
    {
      source: "/labs/local",
      destination: "/sre-labs/observability/setup",
      permanent: true,
    },
    {
      source: "/labs/exercises",
      destination: "/sre-labs/coding",
      permanent: true,
    },
    {
      source: "/labs/exercises/:slug*",
      destination: "/sre-labs/coding/:slug*",
      permanent: true,
    },
    {
      source: "/labs/lessons",
      destination: "/sre-labs",
      permanent: true,
    },
    ...LESSON_SLUGS.map((slug) => ({
      source: `/labs/lessons/${slug}`,
      destination: `/sre-labs/${slug}`,
      permanent: true as const,
    })),
    ...PRODUCT_IDS.map((product) => ({
      source: `/labs/incidents/${product}/:incident`,
      destination: `/sre-labs/${product}/:incident`,
      permanent: true as const,
    })),
  ];
}

/** No internal rewrites required: restored routes are the page modules. */
export function nextPathRewrites(): Array<{
  source: string;
  destination: string;
}> {
  return [];
}
