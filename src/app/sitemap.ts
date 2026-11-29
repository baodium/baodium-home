import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAllSlugs } from "@/lib/book/catalog";
import { CODING_PROBLEMS } from "@/lib/labs/coding";
import { labChapters } from "@/lib/learning/registry";
import { PRODUCT_ORDER, PRODUCTS } from "@/lib/products/registry";
import { LESSON_SLUGS } from "@/lib/redirects";
import { playGames } from "@/data/play-games";

function url(path: string): string {
  if (path === "/") return site.url;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    "/",
    "/about",
    "/news",
    "/projects",
    "/labs",
    "/book",
    "/labs/lessons",
    "/labs/exercises",
    "/labs/book",
    "/labs/local",
    "/play",
  ].map((path) => ({
    url: url(path),
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  for (const slug of getAllSlugs()) {
    entries.push({
      url: url(`/book/${slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const slug of LESSON_SLUGS) {
    entries.push({
      url: url(`/labs/lessons/${slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const problem of CODING_PROBLEMS) {
    entries.push({
      url: url(`/labs/exercises/${problem.id}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  for (const product of PRODUCT_ORDER) {
    for (const incident of PRODUCTS[product].incidents) {
      entries.push({
        url: url(`/labs/incidents/${product}/${incident.id}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  for (const chapter of labChapters()) {
    const slug = chapter.labHref?.split("/").pop();
    if (!slug) continue;
    entries.push({
      url: url(`/labs/book/${slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const game of playGames) {
    entries.push({
      url: url(`/play/${game.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    });
  }

  // Unrenamed public routes that remain reachable after Phase 1.
  entries.push(
    {
      url: url("/sre-labs/observability"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...["metrics", "promql", "dashboards", "traces", "logs", "alerts", "incident"].map(
      (lesson) => ({
        url: url(`/sre-labs/observability/${lesson}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.4,
      }),
    ),
  );

  for (const product of PRODUCT_ORDER) {
    entries.push({
      url: url(`/sre-labs/${product}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
