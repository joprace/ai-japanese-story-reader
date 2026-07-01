"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Header } from "@/components/story/Header";
import { LevelSelector } from "@/components/story/LevelSelector";
import { StoryControls } from "@/components/story/StoryControls";
import { StoryDisplay } from "@/components/story/StoryDisplay";
import { StoryLoading } from "@/components/story/StoryLoading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { buildReadingMap, generateMockStory } from "@/lib/mock-story";
import type { DifficultyLevel, Story } from "@/types";

export default function Home() {
  const [level, setLevel] = useState<DifficultyLevel>(1);
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFurigana, setShowFurigana] = useState(true);
  const [showSummary, setShowSummary] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      // TODO (Phase 4): replace with a real fetch("/api/generate-story", { level })
      // that builds the vocab/grammar/kanji-constrained prompt and calls the AI.
      // TODO (Phase 5): the API route will validate every token against
      // vocabulary.json before returning, so this component never needs to change.
      await new Promise((resolve) => setTimeout(resolve, 700)); // simulate network latency
      const next = generateMockStory(level);
      setStory(next);
      setShowSummary(false);
    } catch {
      setError("Something went wrong generating your story. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const readingMap = story ? buildReadingMap(story) : {};

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pb-20 sm:px-6">
      <Header />

      <Card className="mb-6">
        <CardContent className="flex flex-col items-center gap-6 py-8">
          <LevelSelector value={level} onChange={setLevel} disabled={loading} />
          <Button
            size="lg"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full max-w-xs"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Generate Story
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Card className="mb-6 border-danger/30 bg-danger/5">
          <CardContent className="flex items-center justify-between gap-4 py-4">
            <p className="text-sm text-danger">{error}</p>
            <Button variant="outline" size="sm" onClick={handleGenerate}>
              Retry
            </Button>
          </CardContent>
        </Card>
      )}

      {loading && (
        <Card>
          <CardContent className="py-8">
            <StoryLoading />
          </CardContent>
        </Card>
      )}

      {!loading && story && (
        <Card>
          <CardContent className="space-y-6 py-8">
            <StoryDisplay
              story={story}
              showFurigana={showFurigana}
              showSummary={showSummary}
              readingMap={readingMap}
            />
            <StoryControls
              showFurigana={showFurigana}
              onToggleFurigana={() => setShowFurigana((v) => !v)}
              showSummary={showSummary}
              onToggleSummary={() => setShowSummary((v) => !v)}
              onGenerateNew={handleGenerate}
              disabled={loading}
            />
          </CardContent>
        </Card>
      )}

      {!loading && !story && !error && (
        <div className="animate-fade-in-up flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
          <p className="text-sm">
            Pick a level and click{" "}
            <span className="font-medium text-foreground">Generate Story</span>{" "}
            to get started.
          </p>
        </div>
      )}
    </main>
  );
}
