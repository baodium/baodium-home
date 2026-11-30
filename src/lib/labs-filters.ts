import {
  DifficultySchema,
  SkillAreaSchema,
  StatusLabelSchema,
  type IncidentMeta,
} from "../../content/schemas";
import type { ProgressStatus } from "@/lib/progress";
import { products } from "../../content/registry";

export type LabsFilterState = {
  product: string | null;
  skill: string | null;
  difficulty: string | null;
  status: ProgressStatus | null;
};

export const LABS_FILTER_PARAMS = [
  "product",
  "skill",
  "difficulty",
  "status",
] as const;

const productIds = new Set(products.map((p) => p.id));

function parseEnum<T extends string>(
  value: string | null,
  allowed: ReadonlySet<T>,
): T | null {
  if (!value) return null;
  for (const option of allowed) {
    if (option === value) return option;
  }
  return null;
}

export function parseLabsFilters(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
): LabsFilterState {
  const get = (key: string): string | null => {
    if (params instanceof URLSearchParams) {
      return params.get(key);
    }
    const raw = params[key];
    if (Array.isArray(raw)) return raw[0] ?? null;
    return raw ?? null;
  };

  const skillValues = new Set(SkillAreaSchema.options);
  const difficultyValues = new Set(DifficultySchema.options);
  const statusValues = new Set(StatusLabelSchema.options);

  const product = parseEnum(get("product"), productIds);
  const skill = parseEnum(get("skill"), skillValues);
  const difficulty = parseEnum(get("difficulty"), difficultyValues);
  const status = parseEnum(get("status"), statusValues);

  return { product, skill, difficulty, status };
}

export function labsFiltersToSearchParams(filters: LabsFilterState): URLSearchParams {
  const next = new URLSearchParams();
  if (filters.product) next.set("product", filters.product);
  if (filters.skill) next.set("skill", filters.skill);
  if (filters.difficulty) next.set("difficulty", filters.difficulty);
  if (filters.status) next.set("status", filters.status);
  return next;
}

export function filterIncidents(
  incidents: readonly IncidentMeta[],
  filters: LabsFilterState,
  statusOf: (id: string) => ProgressStatus,
): IncidentMeta[] {
  return incidents.filter((incident) => {
    if (filters.product && incident.product !== filters.product) return false;
    if (filters.skill && incident.skillArea !== filters.skill) return false;
    if (filters.difficulty && incident.difficulty !== filters.difficulty) return false;
    if (filters.status && statusOf(incident.id) !== filters.status) return false;
    return true;
  });
}

export function uniqueSkillAreas(incidents: readonly IncidentMeta[]): string[] {
  return [...new Set(incidents.map((i) => i.skillArea))].sort();
}
