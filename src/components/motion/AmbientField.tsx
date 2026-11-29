"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/motion-prefs";
import { at } from "@/lib/strict";

type Tone = "warm" | "tide" | "slate" | "moss";

const TONE: Record<Tone, { node: string; line: string }> = {
  warm: {
    node: "rgba(222,162,124,0.85)",
    line: "rgba(173,79,54,0.28)",
  },
  tide: {
    node: "rgba(94,168,168,0.9)",
    line: "rgba(58,120,128,0.32)",
  },
  slate: {
    node: "rgba(148,168,196,0.9)",
    line: "rgba(90,112,148,0.3)",
  },
  moss: {
    node: "rgba(150,168,110,0.88)",
    line: "rgba(100,120,72,0.28)",
  },
};

type Node = { x: number; y: number; r: number; delay: number; dur: number };

/**
 * Continuous constellation field — drifts and pulses without pointer input.
 * Point nodes and links only; no radial glow washes.
 */
export function AmbientField({
  tone = "warm",
  density = 18,
  className = "",
}: {
  tone?: Tone;
  density?: number;
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();
  const colors = TONE[tone];
  const nodes = useMemo(() => seedNodes(density), [density]);
  const links = useMemo(() => linkNearby(nodes), [nodes]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        {links.map(([a, b], i) => (
          <motion.line
            key={`l-${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={colors.line}
            strokeWidth={0.12}
            initial={false}
            animate={
              reduce
                ? { opacity: 0.35 }
                : { opacity: [0.15, 0.55, 0.2, 0.45, 0.15] }
            }
            {...(reduce
              ? {}
              : {
                  transition: {
                    duration: 5.5 + (i % 5) * 0.7,
                    repeat: Infinity,
                    ease: "easeInOut" as const,
                    delay: (i % 7) * 0.35,
                  },
                })}
          />
        ))}

        {nodes.map((node, i) => (
          <motion.g
            key={`n-${i}`}
            initial={false}
            {...(reduce
              ? {}
              : {
                  animate: {
                    x: [0, (i % 2 === 0 ? 1.2 : -1) * 1.4, 0.4, 0],
                    y: [0, (i % 3 === 0 ? -1 : 1) * 1.1, 0.6, 0],
                  },
                  transition: {
                    duration: node.dur,
                    repeat: Infinity,
                    ease: "easeInOut" as const,
                    delay: node.delay,
                  },
                })}
          >
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={colors.node}
              {...(reduce
                ? {}
                : {
                    animate: {
                      opacity: [0.35, 1, 0.45, 0.9, 0.35],
                      r: [node.r, node.r * 1.35, node.r],
                    },
                    transition: {
                      duration: 2.8 + (i % 4) * 0.55,
                      repeat: Infinity,
                      ease: "easeInOut" as const,
                      delay: node.delay,
                    },
                  })}
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

function seedNodes(count: number): Node[] {
  const out: Node[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 1) / (count + 1);
    const spiral = i * 2.399963;
    out.push({
      x: 8 + (((Math.cos(spiral) * 0.5 + 0.5) * 84 + t * 12) % 84),
      y: 10 + (((Math.sin(spiral * 1.3) * 0.5 + 0.5) * 80 + (i % 5) * 7) % 80),
      r: 0.28 + (i % 4) * 0.08,
      delay: (i % 9) * 0.28,
      dur: 9 + (i % 6) * 1.4,
    });
  }
  return out;
}

function linkNearby(nodes: Node[]): Array<[Node, Node]> {
  const links: Array<[Node, Node]> = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = at(nodes, i, "nodes");
      const b = at(nodes, j, "nodes");
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      if (dx * dx + dy * dy < 280) links.push([a, b]);
    }
  }
  return links.slice(0, Math.min(links.length, 28));
}
