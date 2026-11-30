import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LabsShell } from "@/components/labs/LabsShell";
import { CodingWorkspace } from "@/components/labs/CodingWorkspace";
import {
  codingFunctions,
  CODING_PROBLEMS,
  findCodingFunction,
  resolveCodingProblem,
  type ExerciseMode,
} from "@/lib/labs/coding";

const functions = codingFunctions();

export function generateStaticParams() {
  const entrypoints = functions.map((item) => ({ problem: item.entrypoint }));
  const variants = CODING_PROBLEMS.map((item) => ({ problem: item.id }));
  return [...entrypoints, ...variants];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ problem: string }>;
}): Promise<Metadata> {
  const { problem } = await params;
  const fn = findCodingFunction(problem);
  const item = resolveCodingProblem(problem);
  const title = fn?.title ?? item?.title;
  return {
    title: title ? `${title} · Exercises` : "Exercise not found",
    description: item?.prompt,
    alternates: {
      canonical: `https://baodium.com/labs/exercises/${fn?.entrypoint ?? problem}`,
    },
  };
}

function parseMode(value: string | string[] | undefined): ExerciseMode | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "write" || raw === "complete" || raw === "debug") return raw;
  return null;
}

export default async function ProblemPage({
  params,
  searchParams,
}: {
  params: Promise<{ problem: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { problem } = await params;
  const query = await searchParams;
  const fn = findCodingFunction(problem);
  if (!fn) notFound();
  const mode = parseMode(query.mode) ?? "write";
  const item = resolveCodingProblem(problem, mode);
  if (!item) notFound();
  const index = functions.findIndex(
    (row) => row.entrypoint === fn.entrypoint,
  );
  const nextFn = index >= 0 ? functions[index + 1] : undefined;
  return (
    <LabsShell wide>
      <CodingWorkspace
        key={`${fn.entrypoint}:${item.id}`}
        problem={item}
        codingFunction={fn}
        mode={modeForProblem(item.format) ?? mode}
        {...(nextFn
          ? { next: { id: nextFn.entrypoint, title: nextFn.title } }
          : {})}
      />
    </LabsShell>
  );
}

function modeForProblem(format: string): ExerciseMode | null {
  if (format === "implementation" || format === "write") return "write";
  if (format === "complete") return "complete";
  if (format === "debug") return "debug";
  return null;
}
