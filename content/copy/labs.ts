import {
  bookLabCount,
  exerciseCount,
  incidentCount,
  lessonCount,
  localLabCount,
} from "../counts";

export const labsCopy = {
  kicker: "Baodium Labs",
  h1: "Practice production engineering on three working products.",
  paragraph:
    "Larder sells pantry goods, Northlight streams films, and Porch is a neighborhood network in Chicago. All three run in your browser, with their own logs, traces, metrics, code and release history, and each has an open incident. Reproduce the failure in the product, find the cause in the telemetry, deploy a fix, and confirm recovery against the resolution checks.",
  productsTitle: "Products",
  moreTitle: "Other formats",
  incidentsTitle: "Incidents",
  metadataDescription:
    "Practice production engineering on three working products: a pantry shop, a film streaming service, and a neighborhood network, each with logs, traces, code, and releases.",

  /** Brief §2.4 L3 — label on Larder failing-state previews. */
  larderOpenIncidentLabel: "Incident open: totals are off by a cent",

  headerMediaAlt:
    "Larder checkout-errors workspace in the failing state: shop error, amount_mismatch in Logs, and a failing test",
  headerMediaSrc: "/home/larder-workspace-failing@2x.png",
  headerMediaWidth: 2720,
  headerMediaHeight: 1700,

  columns: {
    incident: "Incident",
    product: "Product",
    skillArea: "Skill area",
    signals: "Signals",
    time: "Time",
    difficulty: "Difficulty",
    status: "Status",
  },

  filters: {
    legend: "Filter incidents",
    product: "Product",
    skillArea: "Skill area",
    difficulty: "Difficulty",
    status: "Status",
    all: "All",
    clear: "Clear filters",
  },

  emptyTitle: "No incidents match these filters",
  emptyDescription: "Clear one or more filters to see incidents again.",

  minutesSuffix: "min",
  incidentSingular: "incident",
  incidentPlural: "incidents",

  productCaptures: {
    larder: {
      src: "/home/larder-workspace-failing@2x.png",
      alt: "Larder workspace with an open checkout incident",
      width: 2720,
      height: 1700,
    },
    northlight: {
      src: "/labs/northlight-workspace@2x.png",
      alt: "Northlight workspace with an open streaming incident",
      width: 2720,
      height: 1702,
    },
    porch: {
      src: "/labs/porch-workspace@2x.png",
      alt: "Porch workspace with an open sign-in incident",
      width: 2720,
      height: 1702,
    },
  },
} as const;

export function labsFormatCards() {
  return [
    {
      href: "/labs/lessons",
      title: "Lessons",
      body: `${lessonCount} short browser lessons, each on one reliability technique, from finding a slow call to writing an alert and rolling back a bad release.`,
      action: "Browse the lessons",
      count: lessonCount,
    },
    {
      href: "/labs/exercises",
      title: "Exercises",
      body: `${exerciseCount} SRE tooling functions in Go, TypeScript, or Python, each with Write, Complete, and Debug modes where those variants exist.`,
      action: "Open the exercises",
      count: exerciseCount,
    },
    {
      href: "/labs/book",
      title: "Book labs",
      body: `${bookLabCount} labs from the book, including the recommendation service's 40-connection pool reaching its limit and a payment charged twice after a client timeout.`,
      action: "Open the book labs",
      count: bookLabCount,
    },
    {
      href: "/labs/local",
      title: "Local lab",
      body: `${localLabCount} Docker or Codespaces stack: Express and FastAPI with Prometheus, Grafana, OpenTelemetry and Jaeger.`,
      action: "Set up the local lab",
      count: localLabCount,
    },
  ] as const;
}

export function labsProjectsBlurb() {
  return `${incidentCount} production incidents, ${lessonCount} lessons, ${exerciseCount} coding exercises, and a Docker lab with Express, FastAPI, Prometheus, Grafana and Jaeger.`;
}

/** Canonical workspace path for an incident (brief §3.1). */
export function incidentWorkspaceHref(product: string, incidentId: string) {
  return `/labs/incidents/${product}/${incidentId}`;
}
