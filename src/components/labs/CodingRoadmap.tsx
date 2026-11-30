"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { exerciseCount } from "../../../content/counts";
import type { CodingFunction } from "@/lib/labs/coding";
import {
  codingServerSnapshot,
  exerciseProgressId,
  languageServerSnapshot,
  loadCodingProgress,
  loadPracticeLanguage,
  progressKey,
  storePracticeLanguage,
  subscribeCodingProgress,
  subscribePracticeLanguage,
} from "@/lib/labs/coding-progress";
import { languageEntrypoint, languageLabel, PRACTICE_LANGUAGES } from "@/lib/labs/languages";
import {
  getStatus,
  useProgressStore,
  type ProgressStatus,
} from "@/lib/progress";
import { at } from "@/lib/strict";

function statusLabel(status: ProgressStatus): string {
  return status;
}

export function CodingRoadmap({
  functions,
  categories,
}: {
  functions: CodingFunction[];
  categories: string[];
}) {
  const shared = useProgressStore();
  const progress = useSyncExternalStore(
    subscribeCodingProgress,
    loadCodingProgress,
    codingServerSnapshot,
  );
  const language = useSyncExternalStore(
    subscribePracticeLanguage,
    loadPracticeLanguage,
    languageServerSnapshot,
  );
  const statusFor = (entrypoint: string): ProgressStatus => {
    const sharedStatus = getStatus(exerciseProgressId(entrypoint), shared);
    if (sharedStatus !== "Not started") return sharedStatus;
    // Fall back to legacy per-language/variant keys for this session.
    const variants = functions.find((item) => item.entrypoint === entrypoint);
    if (!variants) return "Not started";
    const ids = Object.values(variants.variants).map((problem) => problem.id);
    if (
      ids.some(
        (id) => progress[progressKey(id, language)]?.status === "passed",
      )
    ) {
      return "Passed";
    }
    if (
      ids.some(
        (id) => progress[progressKey(id, language)]?.status === "attempted",
      )
    ) {
      return "In progress";
    }
    return "Not started";
  };
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const [status, setStatus] = useState("All exercises");
  const complete = functions.filter(
    (item) => statusFor(item.entrypoint) === "Passed",
  ).length;
  const next =
    functions.find((item) => statusFor(item.entrypoint) !== "Passed") ??
    at(functions, 0, "functions");
  const filtered = functions.filter(
    (item) =>
      `${item.title} ${item.category}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (category === "All topics" || category === item.category) &&
      (status === "All exercises" ||
        (status === "Passed"
          ? statusFor(item.entrypoint) === "Passed"
          : statusFor(item.entrypoint) !== "Passed")),
  );
  return (
    <>
      <div className="coding-roadmap-summary">
        <div>
          <strong>
            {complete}
            <span> / {exerciseCount}</span>
          </strong>
          <p>
            Passed of {exerciseCount} distinct functions
            {language ? ` · viewing ${languageLabel(language)}` : ""}
          </p>
        </div>
        <progress
          aria-label="Coding exercises completed"
          value={complete}
          max={exerciseCount}
        />
        <Link
          className="labs-button"
          href={`/labs/exercises/${next.entrypoint}?lang=${language}`}
        >
          {complete === functions.length
            ? "Review an exercise"
            : "Continue practice"}{" "}
           to 
        </Link>
      </div>
      <div className="coding-languages" role="group" aria-label="Practice language">
        {PRACTICE_LANGUAGES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={language === item.id}
            onClick={() => storePracticeLanguage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ol className="coding-stages" aria-label="Stages in this language">
        {categories.map((group, index) => {
          const rows = functions.filter((item) => item.category === group);
          const done = rows.filter(
            (item) => statusFor(item.entrypoint) === "Passed",
          ).length;
          const current =
            done < rows.length &&
            categories
              .slice(0, index)
              .every((earlier) =>
                functions
                  .filter((item) => item.category === earlier)
                  .every(
                    (item) => statusFor(item.entrypoint) === "Passed",
                  ),
              );
          return (
            <li
              key={group}
              data-done={done === rows.length && rows.length > 0 ? "true" : "false"}
              data-current={current ? "true" : "false"}
            >
              <span>
                {index + 1}. {group}
              </span>
              <small>
                {done} of {rows.length} passed
              </small>
            </li>
          );
        })}
      </ol>
      <div className="coding-filters">
        <label>
          Find an exercise
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Logs, retries, deployment"
          />
        </label>
        <label>
          Topic
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {["All topics", ...categories].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label>
          Progress
          <select
            aria-label="Progress"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {["All exercises", "To practice", "Passed"].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="coding-note" role="status">
        {filtered.length === functions.length
          ? ""
          : `${filtered.length} of ${functions.length} exercises match.`}
      </p>
      {filtered.length === 0 ? (
        <div className="labs-empty">
          <h2>No matching exercises</h2>
          <button
            className="labs-button secondary"
            onClick={() => {
              setQuery("");
              setCategory("All topics");
              setStatus("All exercises");
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        categories.map((group) => {
          const rows = filtered.filter((item) => item.category === group);
          return rows.length ? (
            <section className="coding-roadmap-group" key={group}>
              <header>
                <div>
                  <h2>{group}</h2>
                  <p>
                    {
                      functions.filter(
                        (item) =>
                          item.category === group &&
                          statusFor(item.entrypoint) === "Passed",
                      ).length
                    }{" "}
                    of{" "}
                    {
                      functions.filter((item) => item.category === group)
                        .length
                    }{" "}
                    passed
                  </p>
                </div>
              </header>
              <ol>
                {rows.map((item) => {
                  const status = statusFor(item.entrypoint);
                  return (
                    <li key={item.entrypoint}>
                      <Link
                        href={`/labs/exercises/${item.entrypoint}?lang=${language}`}
                      >
                        <span
                          className={`coding-status ${status === "Passed" ? "passed" : ""}`}
                          aria-label={statusLabel(status)}
                        >
                          {status === "Passed"
                            ? "✓"
                            : status === "In progress"
                              ? "◐"
                              : "○"}
                        </span>
                        <strong>{item.title}</strong>
                        <code className="coding-row-meta">
                          {languageEntrypoint(item.entrypoint, language)}
                        </code>
                        <span className="coding-row-status">{status}</span>
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ) : null;
        })
      )}
    </>
  );
}
