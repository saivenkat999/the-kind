"use client";

import { motion } from "motion/react";
import type { BrewId } from "@/content/brews";

type Mark = {
  kind: "bean" | "cherry" | "leaf" | "drop" | "steam" | "ice" | "star";
  top: string;
  left: string;
  size: number;
  rotate: number;
  opacity: number;
  delay: number;
};

const PER_BREW: Record<BrewId, Mark[]> = {
  "pour-over": [
    { kind: "bean", top: "18%", left: "12%", size: 34, rotate: -18, opacity: 0.7, delay: 0 },
    { kind: "leaf", top: "62%", left: "8%", size: 48, rotate: 14, opacity: 0.55, delay: 0.08 },
    { kind: "drop", top: "78%", left: "72%", size: 22, rotate: 0, opacity: 0.6, delay: 0.16 },
    { kind: "bean", top: "32%", left: "84%", size: 26, rotate: 32, opacity: 0.6, delay: 0.24 },
    { kind: "star", top: "14%", left: "70%", size: 18, rotate: 0, opacity: 0.5, delay: 0.3 },
  ],
  espresso: [
    { kind: "bean", top: "22%", left: "18%", size: 40, rotate: -26, opacity: 0.8, delay: 0 },
    { kind: "bean", top: "68%", left: "76%", size: 32, rotate: 18, opacity: 0.7, delay: 0.08 },
    { kind: "steam", top: "10%", left: "60%", size: 60, rotate: 0, opacity: 0.5, delay: 0.16 },
    { kind: "cherry", top: "72%", left: "14%", size: 28, rotate: 0, opacity: 0.75, delay: 0.24 },
  ],
  "cold-brew": [
    { kind: "ice", top: "24%", left: "14%", size: 36, rotate: -10, opacity: 0.6, delay: 0 },
    { kind: "ice", top: "64%", left: "82%", size: 28, rotate: 14, opacity: 0.55, delay: 0.08 },
    { kind: "drop", top: "16%", left: "78%", size: 22, rotate: 0, opacity: 0.7, delay: 0.16 },
    { kind: "drop", top: "80%", left: "22%", size: 18, rotate: 0, opacity: 0.65, delay: 0.24 },
    { kind: "leaf", top: "46%", left: "88%", size: 34, rotate: 40, opacity: 0.45, delay: 0.3 },
  ],
  filter: [
    { kind: "leaf", top: "20%", left: "80%", size: 44, rotate: -22, opacity: 0.5, delay: 0 },
    { kind: "cherry", top: "74%", left: "84%", size: 30, rotate: 0, opacity: 0.7, delay: 0.08 },
    { kind: "bean", top: "70%", left: "10%", size: 30, rotate: -14, opacity: 0.6, delay: 0.16 },
    { kind: "star", top: "22%", left: "14%", size: 20, rotate: 0, opacity: 0.55, delay: 0.24 },
  ],
};

export function IngredientScatter({
  id,
  stroke,
}: {
  id: BrewId;
  stroke: string;
}) {
  const marks = PER_BREW[id];
  return (
    <>
      {marks.map((m, i) => (
        <motion.div
          key={`${id}-${i}`}
          className="pointer-events-none absolute"
          style={{
            top: m.top,
            left: m.left,
            width: m.size,
            height: m.size,
            color: stroke,
            opacity: m.opacity,
          }}
          initial={{ opacity: 0, y: 20, scale: 0.7, rotate: m.rotate - 10 }}
          animate={{
            opacity: m.opacity,
            y: [0, -6, 0],
            scale: 1,
            rotate: m.rotate,
          }}
          exit={{ opacity: 0, y: -10, scale: 0.8, transition: { duration: 0.3 } }}
          transition={{
            opacity: { delay: m.delay, duration: 0.6 },
            scale: { delay: m.delay, duration: 0.6, type: "spring", stiffness: 120, damping: 14 },
            rotate: { delay: m.delay, duration: 0.6 },
            y: {
              delay: m.delay + 0.6,
              duration: 4 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Mark kind={m.kind} />
        </motion.div>
      ))}
    </>
  );
}

function Mark({ kind }: { kind: Mark["kind"] }) {
  const common = { stroke: "currentColor", strokeWidth: 1.2, fill: "none" } as const;
  switch (kind) {
    case "bean":
      return (
        <svg viewBox="0 0 32 32" width="100%" height="100%">
          <ellipse cx="16" cy="16" rx="11" ry="14" {...common} />
          <path d="M16 4 Q20 16 16 28" {...common} />
        </svg>
      );
    case "cherry":
      return (
        <svg viewBox="0 0 32 32" width="100%" height="100%">
          <circle cx="16" cy="22" r="8" {...common} />
          <path d="M16 14 Q16 6 22 4" {...common} />
          <path d="M22 4 Q26 6 26 10" {...common} />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 32 32" width="100%" height="100%">
          <path d="M6 26 Q6 6 26 6 Q26 26 6 26 Z" {...common} />
          <path d="M6 26 L26 6" {...common} />
        </svg>
      );
    case "drop":
      return (
        <svg viewBox="0 0 32 32" width="100%" height="100%">
          <path d="M16 4 Q6 18 10 24 Q14 30 22 24 Q26 18 16 4 Z" {...common} />
        </svg>
      );
    case "steam":
      return (
        <svg viewBox="0 0 40 40" width="100%" height="100%">
          <path d="M8 32 Q4 22 12 14 Q18 8 14 2" {...common} />
          <path d="M20 36 Q16 26 22 18 Q28 12 24 6" {...common} />
        </svg>
      );
    case "ice":
      return (
        <svg viewBox="0 0 32 32" width="100%" height="100%">
          <rect x="6" y="6" width="20" height="20" {...common} />
          <path d="M6 6 L26 26" opacity="0.55" {...common} />
          <path d="M26 6 L6 26" opacity="0.55" {...common} />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 20 20" width="100%" height="100%">
          <path d="M10 1 L10 19 M1 10 L19 10 M3 3 L17 17 M17 3 L3 17" {...common} />
        </svg>
      );
  }
}
