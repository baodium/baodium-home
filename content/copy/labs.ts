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
  metadataDescription:
    "Practice production engineering on three working products: a pantry shop, a film streaming service, and a neighborhood network, each with logs, traces, code, and releases.",
} as const;

export function labsFormatCards() {
  return [
    {
      href: "/sre-labs",
      title: "Lessons",
      body: `${lessonCount} short browser lessons, each on one reliability technique, from finding a slow call to writing an alert and rolling back a bad release.`,
      action: "Browse the lessons",
    },
    {
      href: "/sre-labs/coding",
      title: "Exercises",
      body: `${exerciseCount} SRE tooling functions in Go, TypeScript, or Python, each with Write, Complete, and Debug modes where those variants exist.`,
      action: "Open the exercises",
    },
    {
      href: "/system-design/experience",
      title: "Book labs",
      body: `${bookLabCount} labs from the book, including the recommendation service's 40-connection pool reaching its limit and a payment charged twice after a client timeout.`,
      action: "Open the book labs",
    },
    {
      href: "/sre-labs/observability/setup",
      title: "Local lab",
      body: `${localLabCount} Docker or Codespaces stack: Express and FastAPI with Prometheus, Grafana, OpenTelemetry and Jaeger.`,
      action: "Set up the local lab",
    },
  ] as const;
}

export function labsProjectsBlurb() {
  return `${incidentCount} production incidents, ${lessonCount} lessons, ${exerciseCount} coding exercises, and a Docker lab with Express, FastAPI, Prometheus, Grafana and Jaeger.`;
}
