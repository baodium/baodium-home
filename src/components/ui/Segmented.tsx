"use client";

import { Lock } from "lucide-react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/motion-prefs";
import "@/components/learning/lesson-craft.css";

export type SegmentOption<T extends string> = {
  id: T;
  label: string;
  disabled?: boolean;
  title?: string;
};

/**
 * Sliding-pill control. One spring, no wash.
 * layoutId must be unique on the page so pills do not cross controls.
 * Locked modes keep the mode name as the label and put instructions in the tooltip (F7).
 */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  layoutId,
  size = "md",
  className = "",
}: {
  value: T;
  onChange: (id: T) => void;
  options: readonly SegmentOption<T>[];
  label: string;
  layoutId: string;
  size?: "md" | "sm";
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();

  return (
    <div
      className={`seg ${size === "sm" ? "seg-sm" : ""} ${className}`}
      role="group"
      aria-label={label}
    >
      {options.map((option) => {
        const active = value === option.id;
        const locked = Boolean(option.disabled);
        return (
          <button
            key={option.id}
            type="button"
            aria-disabled={locked ? "true" : undefined}
            aria-label={locked ? `${option.label}, locked` : option.label}
            aria-pressed={active}
            aria-describedby={option.title ? `${layoutId}-${option.id}-tip` : undefined}
            title={option.title}
            onClick={() => {
              if (locked) return;
              onChange(option.id);
            }}
            onKeyDown={(event) => {
              if (!locked) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
              }
            }}
            className={`seg-btn${locked ? " is-locked" : ""}`}
          >
            {active ? (
              <motion.span
                {...(reduce ? {} : { layoutId })}
                className="seg-pill"
                initial={false}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 480, damping: 36 }
                }
              />
            ) : null}
            <span className={`seg-label ${active ? "is-active" : ""}`}>
              {locked ? (
                <Lock
                  size={14}
                  aria-hidden="true"
                  className="seg-lock"
                />
              ) : null}
              {option.label}
            </span>
            {option.title ? (
              <span className="hint-bubble" role="tooltip" id={`${layoutId}-${option.id}-tip`}>
                {option.title}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
