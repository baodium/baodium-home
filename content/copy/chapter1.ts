/** Brief §5 Chapter 1 lab rewrites. */
export const chapter1Copy = {
  costLives:
    "The change adds one synchronous database query to every personalized product-page request.",
  acquireWaitMoves:
    "When all 40 connections are in use, acquire wait rises while query time stays flat.",
  requestsWaited:
    "Query time stayed near 70 ms while acquire p99 reached about 600 ms.",
  arrivalsTimes:
    "By Little's law, connections in use = arrival rate × mean hold time. Keep that below 40.",
  poolWaitNotProductPage:
    "Time spent waiting for a pool connection is not counted in Product Page's own latency.",
  /** Deleted per §5 — do not render. */
  productChangeLooksSmall: null,
} as const;
