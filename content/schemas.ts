import { z } from "zod";

export const SkillAreaSchema = z.enum([
  "Programming",
  "Observability",
  "Configuration",
  "Data",
  "Release",
  "Capacity",
]);

export const DifficultySchema = z.enum(["Beginner", "Intermediate", "Advanced"]);

export const StatusLabelSchema = z.enum(["Not started", "In progress", "Passed"]);

export const ProductSchema = z.object({
  id: z.enum(["larder", "northlight", "porch"]),
  name: z.string().min(1),
  description: z.string().min(1),
  incidentIds: z.array(z.string().min(1)).min(1),
});

export const IncidentSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  product: z.enum(["larder", "northlight", "porch"]),
  skillArea: SkillAreaSchema,
  signals: z.array(z.string().min(1)).min(1),
  concepts: z.array(z.string().min(1)).min(1),
  language: z.string().min(1).optional(),
  difficulty: DifficultySchema,
  minutes: z.number().int().positive(),
  href: z.string().min(1),
});

export const LessonModeSchema = z.enum(["Guided", "Practice", "Challenge"]);

export const LessonSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  modes: z.array(LessonModeSchema).min(1),
  /** Present only when an incident requires this lesson's technique (F8). */
  sharedTechnique: z.string().min(1).optional(),
  relatedIncidentText: z.string().min(1).optional(),
  topic: z.string().min(1),
  difficulty: DifficultySchema,
  minutes: z.number().int().positive(),
  href: z.string().min(1),
});

export const ExerciseModeSchema = z.enum(["write", "complete", "debug"]);

export const ExerciseSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  modes: z.array(ExerciseModeSchema).min(1),
  languages: z.array(z.enum(["Go", "TypeScript", "Python"])).min(1),
  category: z.string().min(1),
  difficulty: DifficultySchema,
  minutes: z.number().int().positive(),
});

export const ChapterSchema = z.object({
  number: z.number().int().positive(),
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  edition: z.enum(["free", "full"]),
  lab: z
    .object({
      href: z.string().min(1),
      subtitle: z.string().min(1),
    })
    .optional(),
});

export const BookSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  author: z.string().min(1),
  amazonUrl: z.string().url(),
  coverAsset: z.string().min(1),
  readPath: z.string().min(1),
});

export const ProjectSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  url: z.string().url(),
  status: z.string().min(1),
});

export const NewsItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  blurb: z.string().min(1),
  source: z.string().min(1),
  date: z.string().min(1),
  dateLabel: z.string().min(1),
  href: z.string().url(),
  year: z.number().int(),
});

export const AuthorFactsSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  phd: z.string().min(1),
  dissertationUrl: z.string().url(),
  cosmosAward: z.string().min(1),
  oauScholarship: z.string().min(1),
  email: z.string().min(1),
});

export const RegistrySchema = z.object({
  products: z.array(ProductSchema).min(1),
  incidents: z.array(IncidentSchema).min(1),
  lessons: z.array(LessonSchema).min(1),
  exercises: z.array(ExerciseSchema).min(1),
  chapters: z.array(ChapterSchema).length(14),
  book: BookSchema,
  projects: z.array(ProjectSchema).min(1),
  news: z.array(NewsItemSchema).min(1),
  authorFacts: AuthorFactsSchema,
  statusLabels: z.array(StatusLabelSchema).length(3),
  formatNames: z.tuple([
    z.literal("Incidents"),
    z.literal("Lessons"),
    z.literal("Exercises"),
    z.literal("Book labs"),
    z.literal("Local lab"),
  ]),
});

export type Registry = z.infer<typeof RegistrySchema>;
export type IncidentMeta = z.infer<typeof IncidentSchema>;
export type LessonMeta = z.infer<typeof LessonSchema>;
export type ExerciseMeta = z.infer<typeof ExerciseSchema>;
export type ChapterMeta = z.infer<typeof ChapterSchema>;
export type ProductMeta = z.infer<typeof ProductSchema>;
