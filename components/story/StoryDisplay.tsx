"use client";

import { cn } from "@/lib/utils";
import type { Story } from "@/types";

interface StoryDisplayProps {
  story: Story;
  showFurigana: boolean;
  showSummary: boolean;
  readingMap: Record<string, string>;
  /** Wired up for real in Phase 6 (clickable word popup). For now it's a no-op-friendly hook. */
  onWordClick?: (surface: string) => void;
}

export function StoryDisplay({
  story,
  showFurigana,
  showSummary,
  readingMap,
  onWordClick,
}: StoryDisplayProps) {
  return (
    <div className="animate-fade-in-up space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="jp-text text-xl font-semibold">{story.title}</h2>
        <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
          {story.topic} · Level {story.level}
        </span>
      </div>

      <p className="jp-text text-2xl leading-loose sm:text-[26px]">
        {story.tokens.map((token, i) => {
          if (!token.isWord) {
            return <span key={i}>{token.surface}</span>;
          }
          const reading = readingMap[token.surface];
          return (
            <button
              key={i}
              type="button"
              onClick={() => onWordClick?.(token.surface)}
              className={cn(
                "rounded-[4px] px-0.5 transition-colors duration-100",
                "hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              )}
            >
              {showFurigana && reading ? (
                <ruby className="jp-text">
                  {token.surface}
                  <rt className="text-[11px] text-muted-foreground">
                    {reading}
                  </rt>
                </ruby>
              ) : (
                token.surface
              )}
            </button>
          );
        })}
      </p>

      {showSummary && (
        <div className="animate-fade-in-up rounded-[var(--radius-md)] bg-muted p-4 text-sm text-muted-foreground">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-foreground/70">
            English summary
          </span>
          {story.englishSummary}
        </div>
      )}
    </div>
  );
}
