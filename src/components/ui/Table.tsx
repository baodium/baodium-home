"use client";

import {
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

export type TableColumn<T> = {
  id: string;
  header: string;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  cell: (row: T) => ReactNode;
  className?: string;
};

type SortDir = "asc" | "desc";

export function Table<T>({
  columns,
  rows,
  rowKey,
  stickyHeader = true,
  className = "",
  caption,
}: {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  stickyHeader?: boolean;
  className?: string;
  caption?: string;
}) {
  const [sortId, setSortId] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const sorted = useMemo(() => {
    if (!sortId) return rows;
    const col = columns.find((c) => c.id === sortId);
    if (!col?.sortValue) return rows;
    const copy = [...rows];
    const read = col.sortValue;
    copy.sort((a, b) => {
      const av = read(a);
      const bv = read(b);
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [columns, rows, sortDir, sortId]);

  const toggleSort = (id: string) => {
    if (sortId === id) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortId(id);
      setSortDir("asc");
    }
  };

  return (
    <div className={`overflow-auto border border-border rounded-[var(--radius-lg)] ${className}`}>
      <table className="w-full border-collapse text-left text-[length:var(--text-sm)] leading-[var(--leading-sm)]">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead
          className={
            stickyHeader
              ? "sticky top-0 z-[1] bg-surface-2"
              : "bg-surface-2"
          }
        >
          <tr>
            {columns.map((col) => {
              const active = sortId === col.id;
              const Icon = !active
                ? ArrowUpDown
                : sortDir === "asc"
                  ? ArrowUp
                  : ArrowDown;
              return (
                <th
                  key={col.id}
                  scope="col"
                  aria-sort={
                    col.sortable
                      ? active
                        ? sortDir === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                      : undefined
                  }
                  className={`border-b border-border px-3 py-2 font-semibold text-text ${col.className ?? ""}`}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.id)}
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] focus-visible:shadow-[var(--focus)]"
                    >
                      {col.header}
                      <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span className="sr-only">
                        {active
                          ? `sorted ${sortDir === "asc" ? "ascending" : "descending"}`
                          : "sortable"}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={rowKey(row)} className="border-b border-border last:border-b-0">
              {columns.map((col) => (
                <td
                  key={col.id}
                  className={`px-3 py-2 text-text-2 tabular-nums ${col.className ?? ""}`}
                >
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
