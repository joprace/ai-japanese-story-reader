"use client";

import { cn } from "@/lib/utils";
import type { DifficultyLevel } from "@/types";

const LEVELS: { level: DifficultyLevel; label: string }[] = [
  { level: 1, label: "Beginner" },
  { level: 2, label: "Level 2" },
  { level: 3, label: "Level 3" },
  { level: 4, label: "Level 4" },
  { level: 5, label: "Full N5" },
];

interface LevelSelectorProps {
  value: DifficultyLevel;
  onChange: (level: DifficultyLevel) => void;
  disabled?: boolean;
}

export function LevelSelector({ value, onChange, disabled }: LevelSelectorProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Difficulty level
      </span>
      <div
        role="radiogroup"
        aria-label="Difficulty level"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {LEVELS.map(({ level, label }) => {
          const active = value === level;
          return (
            <button
              key={level}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={disabled}
              onClick={() => onChange(level)}
              className={cn(
                "flex h-14 w-16 flex-col items-center justify-center rounded-[var(--radius-md)] border text-sm font-medium transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                "disabled:pointer-events-none disabled:opacity-50",
                active
                  ? "border-accent bg-accent text-white shadow-sm scale-[1.03]"
                  : "border-border bg-white text-foreground hover:border-accent/50 hover:bg-accent-soft"
              )}
            >
              <span className="text-base font-semibold">{level}</span>
              <span
                className={cn(
                  "text-[10px] leading-none",
                  active ? "text-white/80" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
