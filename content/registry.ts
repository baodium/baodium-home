import { RegistrySchema, type Registry } from "./schemas";
import { registryData } from "./data/registry-data";

const parsed = RegistrySchema.safeParse(registryData);

if (!parsed.success) {
  const detail = parsed.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  throw new Error(`content/registry.ts schema validation failed:\n${detail}`);
}

export const registry: Registry = parsed.data;

export const products = registry.products;
export const incidents = registry.incidents;
export const lessons = registry.lessons;
export const exercises = registry.exercises;
export const chapters = registry.chapters;
export const book = registry.book;
export const projects = registry.projects;
export const news = registry.news;
export const authorFacts = registry.authorFacts;
export const statusLabels = registry.statusLabels;
export const formatNames = registry.formatNames;

export function incidentById(id: string) {
  return registry.incidents.find((item) => item.id === id);
}

export function productById(id: string) {
  return registry.products.find((item) => item.id === id);
}

export function lessonById(id: string) {
  return registry.lessons.find((item) => item.id === id);
}

export function chapterBySlug(slug: string) {
  return registry.chapters.find((item) => item.slug === slug || item.slug === `chapter-${slug}`);
}

export function incidentsForProduct(productId: string) {
  return registry.incidents.filter((item) => item.product === productId);
}

export type {
  Registry,
  IncidentMeta,
  LessonMeta,
  ExerciseMeta,
  ChapterMeta,
  ProductMeta,
} from "./schemas";
