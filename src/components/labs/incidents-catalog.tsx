"use client";

import NextLink from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useTransition } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Table, type TableColumn } from "@/components/ui/Table";
import { Tag } from "@/components/ui/Tag";
import {
  filterIncidents,
  labsFiltersToSearchParams,
  parseLabsFilters,
  uniqueSkillAreas,
  type LabsFilterState,
} from "@/lib/labs-filters";
import { getStatus, useProgressStore, type ProgressStatus } from "@/lib/progress";
import { DifficultySchema, StatusLabelSchema, type IncidentMeta } from "../../../content/schemas";
import { labsCopy, incidentWorkspaceHref } from "../../../content/copy/labs";
import { productById, products } from "../../../content/registry";

function statusTone(status: ProgressStatus): "info" | "warn" | "ok" {
  if (status === "Passed") return "ok";
  if (status === "In progress") return "warn";
  return "info";
}

function formatTime(minutes: number) {
  return `${minutes} ${labsCopy.minutesSuffix}`;
}

function productName(id: IncidentMeta["product"]) {
  return productById(id)?.name ?? id;
}

export function IncidentsCatalog({
  incidents,
}: {
  incidents: readonly IncidentMeta[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const progress = useProgressStore();

  const filters = useMemo(
    () => parseLabsFilters(searchParams),
    [searchParams],
  );

  const statusOf = useCallback(
    (id: string) => getStatus(id, progress),
    [progress],
  );

  const rows = useMemo(
    () => filterIncidents(incidents, filters, statusOf),
    [incidents, filters, statusOf],
  );

  const skillOptions = useMemo(() => uniqueSkillAreas(incidents), [incidents]);

  const setFilters = (next: LabsFilterState) => {
    const params = labsFiltersToSearchParams(next);
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  };

  const patchFilter = <K extends keyof LabsFilterState>(
    key: K,
    value: LabsFilterState[K],
  ) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      product: null,
      skill: null,
      difficulty: null,
      status: null,
    });
  };

  const hasFilters = Boolean(
    filters.product || filters.skill || filters.difficulty || filters.status,
  );

  const columns: TableColumn<IncidentMeta>[] = [
    {
      id: "incident",
      header: labsCopy.columns.incident,
      sortable: true,
      sortValue: (row) => row.title,
      cell: (row) => (
        <NextLink
          href={incidentWorkspaceHref(row.product, row.id)}
          className="font-medium text-text underline-offset-4 hover:underline focus-visible:shadow-[var(--focus)]"
          data-incident-id={row.id}
        >
          {row.title}
        </NextLink>
      ),
    },
    {
      id: "product",
      header: labsCopy.columns.product,
      sortable: true,
      sortValue: (row) => productName(row.product),
      cell: (row) => productName(row.product),
    },
    {
      id: "skill",
      header: labsCopy.columns.skillArea,
      sortable: true,
      sortValue: (row) => row.skillArea,
      cell: (row) => row.skillArea,
    },
    {
      id: "signals",
      header: labsCopy.columns.signals,
      cell: (row) => row.signals.join(", "),
    },
    {
      id: "time",
      header: labsCopy.columns.time,
      sortable: true,
      sortValue: (row) => row.minutes,
      cell: (row) => (
        <span className="tabular-nums">{formatTime(row.minutes)}</span>
      ),
    },
    {
      id: "difficulty",
      header: labsCopy.columns.difficulty,
      sortable: true,
      sortValue: (row) => row.difficulty,
      cell: (row) => row.difficulty,
    },
    {
      id: "status",
      header: labsCopy.columns.status,
      sortable: true,
      sortValue: (row) => statusOf(row.id),
      cell: (row) => {
        const status = statusOf(row.id);
        return (
          <Tag tone="status" status={statusTone(status)}>
            {status}
          </Tag>
        );
      },
    },
  ];

  const selectClass =
    "rounded-[var(--radius-md)] border border-border bg-surface px-[var(--space-2)] py-[var(--space-1)] text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text focus-visible:shadow-[var(--focus)]";

  return (
    <section aria-labelledby="labs-incidents-title" className="mt-[var(--space-12)]">
      <h2
        id="labs-incidents-title"
        className="text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)] text-text-2"
      >
        {labsCopy.incidentsTitle}
      </h2>

      <form
        className="mt-[var(--space-4)] flex flex-wrap items-end gap-[var(--space-3)]"
        aria-label={labsCopy.filters.legend}
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="flex flex-col gap-[var(--space-1)] text-[length:var(--text-xs)] font-medium text-text-2">
          {labsCopy.filters.product}
          <select
            className={selectClass}
            name="product"
            value={filters.product ?? ""}
            onChange={(e) =>
              patchFilter("product", e.target.value ? e.target.value : null)
            }
            data-testid="filter-product"
          >
            <option value="">{labsCopy.filters.all}</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-[var(--space-1)] text-[length:var(--text-xs)] font-medium text-text-2">
          {labsCopy.filters.skillArea}
          <select
            className={selectClass}
            name="skill"
            value={filters.skill ?? ""}
            onChange={(e) =>
              patchFilter("skill", e.target.value ? e.target.value : null)
            }
            data-testid="filter-skill"
          >
            <option value="">{labsCopy.filters.all}</option>
            {skillOptions.map((skill) => (
              <option key={skill} value={skill}>
                {skill}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-[var(--space-1)] text-[length:var(--text-xs)] font-medium text-text-2">
          {labsCopy.filters.difficulty}
          <select
            className={selectClass}
            name="difficulty"
            value={filters.difficulty ?? ""}
            onChange={(e) =>
              patchFilter(
                "difficulty",
                e.target.value
                  ? (e.target.value as IncidentMeta["difficulty"])
                  : null,
              )
            }
            data-testid="filter-difficulty"
          >
            <option value="">{labsCopy.filters.all}</option>
            {DifficultySchema.options.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-[var(--space-1)] text-[length:var(--text-xs)] font-medium text-text-2">
          {labsCopy.filters.status}
          <select
            className={selectClass}
            name="status"
            value={filters.status ?? ""}
            onChange={(e) =>
              patchFilter(
                "status",
                e.target.value ? (e.target.value as ProgressStatus) : null,
              )
            }
            data-testid="filter-status"
          >
            <option value="">{labsCopy.filters.all}</option>
            {StatusLabelSchema.options.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        {hasFilters ? (
          <button
            type="button"
            className="rounded-[var(--radius-md)] border border-border bg-surface px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-sm)] font-medium text-text focus-visible:shadow-[var(--focus)]"
            onClick={clearFilters}
          >
            {labsCopy.filters.clear}
          </button>
        ) : null}
      </form>

      <p
        className="mt-[var(--space-3)] font-mono text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2 tabular-nums"
        data-testid="incident-count"
        aria-live="polite"
      >
        {rows.length}{" "}
        {rows.length === 1
          ? labsCopy.incidentSingular
          : labsCopy.incidentPlural}
      </p>

      {rows.length === 0 ? (
        <EmptyState
          className="mt-[var(--space-4)]"
          title={labsCopy.emptyTitle}
          description={labsCopy.emptyDescription}
          {...(hasFilters
            ? {
                action: (
                  <button
                    type="button"
                    className="rounded-[var(--radius-md)] border border-border bg-surface px-[var(--space-3)] py-[var(--space-2)] text-[length:var(--text-sm)] font-medium text-text focus-visible:shadow-[var(--focus)]"
                    onClick={clearFilters}
                  >
                    {labsCopy.filters.clear}
                  </button>
                ),
              }
            : {})}
        />
      ) : (
        <>
          <div className="mt-[var(--space-4)] hidden md:block" data-testid="incidents-table">
            <Table
              columns={columns}
              rows={rows}
              rowKey={(row) => row.id}
              caption={labsCopy.incidentsTitle}
            />
          </div>

          <ul
            className="mt-[var(--space-4)] grid gap-[var(--space-3)] md:hidden"
            data-testid="incidents-cards"
          >
            {rows.map((row) => {
              const status = statusOf(row.id);
              return (
                <li key={row.id}>
                  <NextLink
                    href={incidentWorkspaceHref(row.product, row.id)}
                    className="block rounded-[var(--radius-lg)] border border-border bg-surface p-[var(--space-4)] focus-visible:shadow-[var(--focus)] hover:shadow-[var(--shadow-2)]"
                    data-incident-id={row.id}
                  >
                    <p className="text-[length:var(--text-base)] font-semibold leading-[var(--leading-base)] text-text">
                      {row.title}
                    </p>
                    <dl className="mt-[var(--space-3)] grid grid-cols-2 gap-x-[var(--space-3)] gap-y-[var(--space-2)] text-[length:var(--text-sm)] leading-[var(--leading-sm)]">
                      <div>
                        <dt className="text-text-3">{labsCopy.columns.product}</dt>
                        <dd className="text-text-2">{productName(row.product)}</dd>
                      </div>
                      <div>
                        <dt className="text-text-3">{labsCopy.columns.skillArea}</dt>
                        <dd className="text-text-2">{row.skillArea}</dd>
                      </div>
                      <div>
                        <dt className="text-text-3">{labsCopy.columns.signals}</dt>
                        <dd className="text-text-2">{row.signals.join(", ")}</dd>
                      </div>
                      <div>
                        <dt className="text-text-3">{labsCopy.columns.time}</dt>
                        <dd className="text-text-2 tabular-nums">
                          {formatTime(row.minutes)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-text-3">{labsCopy.columns.difficulty}</dt>
                        <dd className="text-text-2">{row.difficulty}</dd>
                      </div>
                      <div>
                        <dt className="text-text-3">{labsCopy.columns.status}</dt>
                        <dd>
                          <Tag tone="status" status={statusTone(status)}>
                            {status}
                          </Tag>
                        </dd>
                      </div>
                    </dl>
                  </NextLink>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
