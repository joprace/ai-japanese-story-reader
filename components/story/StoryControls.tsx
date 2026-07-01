"use client";

import { Eye, EyeOff, Languages, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StoryControlsProps {
  showFurigana: boolean;
  onToggleFurigana: () => void;
  showSummary: boolean;
  onToggleSummary: () => void;
  onGenerateNew: () => void;
  disabled?: boolean;
}

export function StoryControls({
  showFurigana,
  onToggleFurigana,
  showSummary,
  onToggleSummary,
  onGenerateNew,
  disabled,
}: StoryControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
      <Button variant="outline" size="sm" onClick={onToggleFurigana}>
        {showFurigana ? (
          <>
            <EyeOff className="h-3.5 w-3.5" /> Hide Furigana
          </>
        ) : (
          <>
            <Eye className="h-3.5 w-3.5" /> Show Furigana
          </>
        )}
      </Button>
      <Button variant="outline" size="sm" onClick={onToggleSummary}>
        <Languages className="h-3.5 w-3.5" />
        {showSummary ? "Hide English Summary" : "Show English Summary"}
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onClick={onGenerateNew}
        disabled={disabled}
        className="ml-auto"
      >
        <RefreshCw className="h-3.5 w-3.5" /> Generate New Story
      </Button>
    </div>
  );
}
