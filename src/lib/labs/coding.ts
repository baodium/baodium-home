import data from "./coding-problems.json";
export type CodingCase = {
  id: string;
  title: string;
  kwargs: Record<string, unknown>;
  expected: unknown;
  example: boolean;
  /** What to inspect next when this check fails. */
  coach?: string;
};
export type CodingProblem = {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  minutes: number;
  format: string;
  prompt: string;
  /** What breaks in production when this check is wrong. */
  situation?: string;
  /** What the function must guarantee. */
  guarantee?: string;
  /** Edge cases called out before code. */
  edges?: string[];
  /** Fallback coaching when a check fails without a per-case coach. */
  failureGuide?: string;
  signature: string;
  entrypoint: string;
  starter: string;
  constraints: string[];
  /** Progressive hints in order: concept, approach, partial sketch. */
  hints: string[];
  explanation: string;
  complexity: string;
  followUp: string;
  solution: string;
  cases: CodingCase[];
  origin?: string;
};
export type ProblemSummary = Pick<
  CodingProblem,
  "id" | "title" | "category" | "difficulty" | "minutes" | "format" | "entrypoint"
>;

/** Practice modes on a function page (brief §4.4). */
export type ExerciseMode = "write" | "complete" | "debug";

export const EXERCISE_MODE_LABEL: Record<ExerciseMode, string> = {
  write: "Write",
  complete: "Complete",
  debug: "Debug",
};

const FORMAT_TO_MODE: Record<string, ExerciseMode> = {
  implementation: "write",
  write: "write",
  complete: "complete",
  debug: "debug",
};

export type CodingFunction = {
  entrypoint: string;
  title: string;
  category: string;
  difficulty: string;
  minutes: number;
  modes: ExerciseMode[];
  /** Preferred problem id for the Write mode (or the only mode). */
  defaultProblemId: string;
  variants: Partial<Record<ExerciseMode, CodingProblem>>;
};

export const CODING_PROBLEMS = data as unknown as CodingProblem[];
export const CODING_CATEGORIES = [
  "Fleet health",
  "Signals",
  "Automation",
  "Reliability algorithms",
  "Safe delivery",
];

export function modeForFormat(format: string): ExerciseMode | null {
  return FORMAT_TO_MODE[format] ?? null;
}

export function codingFunctions(): CodingFunction[] {
  const byEntrypoint = new Map<string, CodingFunction>();
  for (const problem of CODING_PROBLEMS) {
    const mode = modeForFormat(problem.format);
    if (!mode) continue;
    const existing = byEntrypoint.get(problem.entrypoint);
    if (!existing) {
      byEntrypoint.set(problem.entrypoint, {
        entrypoint: problem.entrypoint,
        title: problem.title,
        category: problem.category,
        difficulty: problem.difficulty,
        minutes: problem.minutes,
        modes: [mode],
        defaultProblemId: problem.id,
        variants: { [mode]: problem },
      });
      continue;
    }
    existing.variants[mode] = problem;
    if (!existing.modes.includes(mode)) existing.modes.push(mode);
    if (mode === "write") existing.defaultProblemId = problem.id;
  }
  const order: ExerciseMode[] = ["write", "complete", "debug"];
  return CODING_CATEGORIES.flatMap((category) =>
    [...byEntrypoint.values()]
      .filter((item) => item.category === category)
      .map((item) => ({
        ...item,
        modes: order.filter((mode) => item.modes.includes(mode)),
      })),
  );
}

export function findCodingFunction(slug: string): CodingFunction | undefined {
  const functions = codingFunctions();
  const byEntrypoint = functions.find((item) => item.entrypoint === slug);
  if (byEntrypoint) return byEntrypoint;
  const problem = CODING_PROBLEMS.find((item) => item.id === slug);
  if (!problem) return undefined;
  return functions.find((item) => item.entrypoint === problem.entrypoint);
}

export function resolveCodingProblem(
  slug: string,
  mode?: ExerciseMode | null,
): CodingProblem | undefined {
  const fn = findCodingFunction(slug);
  if (!fn) {
    return CODING_PROBLEMS.find((item) => item.id === slug);
  }
  if (mode && fn.variants[mode]) return fn.variants[mode];
  if (fn.variants.write) return fn.variants.write;
  for (const preferred of ["write", "complete", "debug"] as const) {
    const variant = fn.variants[preferred];
    if (variant) return variant;
  }
  return undefined;
}

/** One row per distinct function for the exercises list. */
export function codingSummaries(): ProblemSummary[] {
  return codingFunctions().flatMap((item) => {
    const problem =
      item.variants.write ?? item.variants.complete ?? item.variants.debug;
    if (!problem) return [];
    return [
      {
        id: item.entrypoint,
        title: item.title,
        category: item.category,
        difficulty: item.difficulty,
        minutes: item.minutes,
        format: problem.format,
        entrypoint: item.entrypoint,
      },
    ];
  });
}
