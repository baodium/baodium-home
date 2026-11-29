import { chapters, exercises, incidents, lessons, products } from "./registry";

/** Derived counts only. Never hard-code item counts in UI copy. */
export const incidentCount = incidents.length;
export const lessonCount = lessons.length;
export const exerciseCount = exercises.length;
export const bookLabCount = chapters.filter((chapter) => chapter.lab).length;
export const localLabCount = 1;
export const chapterCount = chapters.length;
export const freeChapterCount = chapters.filter((chapter) => chapter.edition === "free").length;
export const fullChapterCount = chapters.filter((chapter) => chapter.edition === "full").length;
export const productCount = products.length;

export const incidentCountByProduct: Record<string, number> = Object.fromEntries(
  products.map((product) => [
    product.id,
    incidents.filter((incident) => incident.product === product.id).length,
  ]),
);

export const counts = {
  incidentCount,
  lessonCount,
  exerciseCount,
  bookLabCount,
  localLabCount,
  chapterCount,
  freeChapterCount,
  fullChapterCount,
  productCount,
  incidentCountByProduct,
} as const;
