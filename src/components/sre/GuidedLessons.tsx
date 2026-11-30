"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { lessonsCopy } from "../../../content/copy/lessons";
import { PageHeader } from "@/components/ui/PageHeader";
import { SRE_LESSONS, type SreLabKey } from "@/lib/sre/catalog";
import { lessonProgressId } from "@/lib/sre/progress";
import {
  countByStatus,
  getStatus,
  useProgressStore,
  type ProgressStatus,
} from "@/lib/progress";
import { at } from "@/lib/strict";
import "@/components/labs/labs-hub.css";
import "./guided.css";

export type RelatedIncident = { href: string; label: string };

export function GuidedLessons({
  related,
}: {
  related: Partial<Record<SreLabKey, RelatedIncident>>;
}) {
  const store = useProgressStore();
  const ids = SRE_LESSONS.map((lesson) => lessonProgressId(lesson.id));
  const passed = countByStatus(ids, "Passed", (id) => getStatus(id, store));
  const statusFor = (id: SreLabKey): ProgressStatus =>
    getStatus(lessonProgressId(id), store);
  const nextIndex = SRE_LESSONS.findIndex(
    (lesson) => statusFor(lesson.id) !== "Passed",
  );
  const next = at(SRE_LESSONS, nextIndex === -1 ? 0 : nextIndex, "SRE_LESSONS");

  return (
    <div className="guided">
      <section className="hub-hero guided-hero">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Labs", href: "/labs" },
            { label: lessonsCopy.listTitle },
          ]}
          eyebrow={lessonsCopy.listTitle}
          title="Learn one reliability technique at a time on a small simulated service."
          description={lessonsCopy.listDescription}
        />
      </section>

      <div className="guided-progress">
        <div>
          <p>
            {passed === 0
              ? "No lessons passed on this device yet."
              : `${passed} of ${SRE_LESSONS.length} lessons passed on this device.`}
          </p>
          <progress
            value={passed}
            max={SRE_LESSONS.length}
            aria-label="Lessons passed"
          />
        </div>
        <Link href={`/labs/lessons/${next.id}`} className="guided-start">
          {passed === 0
            ? "Start with lesson 1"
            : passed === SRE_LESSONS.length
              ? "Revisit lesson 1"
              : `Continue with lesson ${SRE_LESSONS.indexOf(next) + 1}`}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <ol className="guided-list">
        {SRE_LESSONS.map((lesson, index) => {
          const status = statusFor(lesson.id);
          const incident = related[lesson.id];
          return (
            <li key={lesson.id}>
              <span className="guided-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="guided-body">
                <h2>
                  <Link href={`/labs/lessons/${lesson.id}`}>{lesson.title}</Link>
                </h2>
                <p>{lesson.summary}</p>
                <p className="guided-meta">
                  {lesson.topic} · About {lesson.minutes} min · {lesson.difficulty}
                </p>
                {incident ? (
                  <p className="guided-related">
                    <Link href={incident.href}>{incident.label}</Link>
                  </p>
                ) : null}
              </div>
              <span className="guided-status" data-status={status}>
                {status}
              </span>
            </li>
          );
        })}
      </ol>

      <section className="hub-section" aria-labelledby="further-title">
        <h2 id="further-title" className="hub-section-title">
          After the lessons
        </h2>
        <ul className="hub-more">
          <li>
            <Link href="/labs/local">
              <h3>Local lab</h3>
              <p>
                Express and FastAPI with Prometheus, Grafana, OpenTelemetry and
                Jaeger, run with Docker or Codespaces.
              </p>
              <span>
                Set up the local lab <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/labs">
              <h3>Incidents</h3>
              <p>
                Larder, Northlight, and Porch, each with incidents open in a
                working product with its own logs, traces, charts, code, and
                releases.
              </p>
              <span>
                Open the products <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/labs/exercises">
              <h3>Exercises</h3>
              <p>
                Functions for fleet health, retries, rate limits, and safe
                delivery, written in Go, TypeScript, or Python and checked in
                the browser.
              </p>
              <span>
                Open the exercises <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/labs/book">
              <h3>Book labs</h3>
              <p>
                Interactive versions of book-chapter incidents, including
                admission limits, connection pools, caching, tail latency, and
                deadlines between services.
              </p>
              <span>
                Open the book labs <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>
        <p className="guided-note">
          These lessons simulate their services in the browser. None of them
          deploys or changes real infrastructure.
        </p>
      </section>
    </div>
  );
}
