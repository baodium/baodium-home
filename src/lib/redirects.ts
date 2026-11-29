/**
 * Phase 1 host + path redirect map (brief §3.1 + docs/audit.md).
 * Used by middleware, next.config, and Playwright redirect fixtures.
 */

export const APEX_ORIGIN = "https://baodium.com";
export const LABS_HOST = "labs.baodium.com";
export const WWW_HOST = "www.baodium.com";
export const APEX_HOST = "baodium.com";

/** Static lesson slugs that live under /sre-labs/<slug> today. */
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
  /** Old public path (no trailing slash; "" means apex root). */
  from: string;
  /** New public path on baodium.com. */
  to: string;
};

/**
 * Exact old → new path renames for apex (and for labs-host after mapping).
 * More-specific prefixes must be checked before less-specific ones.
 */
export const EXACT_PATH_REDIRECTS: readonly PathRedirect[] = [
  { from: "/system-design/experience", to: "/labs/book" },
  { from: "/system-design", to: "/book" },
  { from: "/sre-labs/observability/setup", to: "/labs/local" },
  { from: "/sre-labs/coding", to: "/labs/exercises" },
  { from: "/sre-labs", to: "/labs/lessons" },
  ...LESSON_SLUGS.map((slug) => ({
    from: `/sre-labs/${slug}`,
    to: `/labs/lessons/${slug}`,
  })),
] as const;

function stripTrailingSlash(path: string): string {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path === "" ? "/" : path;
}

/**
 * Map an old path to its §3.1 destination path, or null if the path is not renamed.
 * Query strings should be stripped before calling.
 */
export function mapLegacyPath(pathname: string): string | null {
  const path = stripTrailingSlash(pathname.startsWith("/") ? pathname : `/${pathname}`);

  for (const rule of EXACT_PATH_REDIRECTS) {
    if (path === rule.from) return rule.to;
  }

  if (path.startsWith("/system-design/experience/")) {
    return `/labs/book/${path.slice("/system-design/experience/".length)}`;
  }

  if (path.startsWith("/system-design/")) {
    return `/book/${path.slice("/system-design/".length)}`;
  }

  if (path.startsWith("/sre-labs/coding/")) {
    return `/labs/exercises/${path.slice("/sre-labs/coding/".length)}`;
  }

  for (const product of PRODUCT_IDS) {
    const prefix = `/sre-labs/${product}/`;
    if (path.startsWith(prefix)) {
      const incident = path.slice(prefix.length);
      if (incident && !incident.includes("/")) {
        return `/labs/incidents/${product}/${incident}`;
      }
    }
  }

  return null;
}

/**
 * Destination path on the apex host for a labs.baodium.com request.
 * Root → /labs; renamed paths use mapLegacyPath; everything else keeps the same path.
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
 * Next.js `redirects()` entries for apex path renames (permanent → 308).
 * Host-based labs → apex moves live in middleware.
 */
export function nextPathRedirects(): Array<{
  source: string;
  destination: string;
  permanent: true;
}> {
  return [
    {
      source: "/system-design/experience",
      destination: "/labs/book",
      permanent: true,
    },
    {
      source: "/system-design/experience/:slug*",
      destination: "/labs/book/:slug*",
      permanent: true,
    },
    {
      source: "/system-design",
      destination: "/book",
      permanent: true,
    },
    {
      source: "/system-design/:slug*",
      destination: "/book/:slug*",
      permanent: true,
    },
    {
      source: "/sre-labs/observability/setup",
      destination: "/labs/local",
      permanent: true,
    },
    {
      source: "/sre-labs/coding",
      destination: "/labs/exercises",
      permanent: true,
    },
    {
      source: "/sre-labs/coding/:slug*",
      destination: "/labs/exercises/:slug*",
      permanent: true,
    },
    {
      source: "/sre-labs",
      destination: "/labs/lessons",
      permanent: true,
    },
    ...LESSON_SLUGS.map((slug) => ({
      source: `/sre-labs/${slug}`,
      destination: `/labs/lessons/${slug}`,
      permanent: true as const,
    })),
    ...PRODUCT_IDS.map((product) => ({
      source: `/sre-labs/${product}/:incident`,
      destination: `/labs/incidents/${product}/:incident`,
      permanent: true as const,
    })),
  ];
}

/**
 * Internal rewrites so new paths serve existing page modules (no UI move).
 * Evaluated after redirects, so old URLs never fall through here.
 */
export function nextPathRewrites(): Array<{
  source: string;
  destination: string;
}> {
  return [
    { source: "/book", destination: "/system-design" },
    { source: "/book/:slug*", destination: "/system-design/:slug*" },
    { source: "/labs/book", destination: "/system-design/experience" },
    {
      source: "/labs/book/:slug*",
      destination: "/system-design/experience/:slug*",
    },
    { source: "/labs/lessons", destination: "/sre-labs" },
    ...LESSON_SLUGS.map((slug) => ({
      source: `/labs/lessons/${slug}`,
      destination: `/sre-labs/${slug}`,
    })),
    { source: "/labs/exercises", destination: "/sre-labs/coding" },
    {
      source: "/labs/exercises/:slug*",
      destination: "/sre-labs/coding/:slug*",
    },
    { source: "/labs/local", destination: "/sre-labs/observability/setup" },
    ...PRODUCT_IDS.map((product) => ({
      source: `/labs/incidents/${product}/:incident`,
      destination: `/sre-labs/${product}/:incident`,
    })),
  ];
}
