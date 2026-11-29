import { lessons as contentLessons } from "../../../content/registry";

export type SreLabKey =
  | "instrument"
  | "slo"
  | "api"
  | "alert"
  | "analytics"
  | "cascade"
  | "capacity"
  | "deployment";
export type SreMode = "guided" | "practice" | "challenge";
export type SreLesson = {
  id: SreLabKey;
  title: string;
  summary: string;
  outcome: string;
  topic:
    | "Observability"
    | "Service levels"
    | "Alerting"
    | "Resilience"
    | "Capacity"
    | "Deployments";
  difficulty: "Beginner" | "Intermediate";
  minutes: number;
  prerequisites: SreLabKey[];
};

const OUTCOMES: Record<SreLabKey, string> = {
  instrument: "The metric shows the slowdown. The trace and the log show the call.",
  slo: "Count a slow success as a miss when the line includes latency.",
  api: "Treat a late success as a miss when the API contract includes a latency line.",
  alert: "Use customer impact and burn rate to separate an incident from noise.",
  analytics: "Page on customer-facing ingest burn rather than a busy warehouse host alone.",
  cascade: "Use traces and measured outcomes to contain retry amplification.",
  capacity: "Recover request success without reducing the offered load.",
  deployment: "Read how customer failures scale with the share on the bad release.",
};

const PREREQS: Record<SreLabKey, SreLabKey[]> = {
  instrument: [],
  slo: ["instrument"],
  api: ["slo"],
  alert: ["slo"],
  analytics: ["alert"],
  cascade: ["instrument", "slo"],
  capacity: ["slo"],
  deployment: ["slo", "alert"],
};

export const SRE_LESSONS: SreLesson[] = contentLessons.map((lesson) => {
  const id = lesson.id as SreLabKey;
  return {
    id,
    title: lesson.title,
    summary: lesson.summary,
    outcome: OUTCOMES[id],
    topic: lesson.topic as SreLesson["topic"],
    difficulty: lesson.difficulty === "Advanced" ? "Intermediate" : lesson.difficulty,
    minutes: lesson.minutes,
    prerequisites: PREREQS[id],
  };
});
