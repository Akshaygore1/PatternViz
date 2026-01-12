"use client";

import type { Step } from "@/lib/patterns";
import { Button } from "@/components/ui/button";
import { CodeSnippet } from "./CodeSnippet";
import { cn } from "@/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  PlayIcon,
  PauseIcon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  RefreshIcon,
} from "@hugeicons/core-free-icons";

interface StepTrackerProps {
  steps: Step[];
  currentStepIndex: number;
  isPlaying: boolean;
  isFirstStep: boolean;
  isLastStep: boolean;
  code?: string;
  codeHighlightRange?: { start: number; end: number };
  onGoToStep: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

export function StepTracker({
  steps,
  currentStepIndex,
  isPlaying,
  isFirstStep,
  isLastStep,
  code,
  codeHighlightRange,
  onGoToStep,
  onPrev,
  onNext,
  onTogglePlay,
  onReset,
}: StepTrackerProps) {
  const currentStep = steps[currentStepIndex];

  return (
    <aside className="flex h-full w-96 flex-col border-l border-border bg-card">
      {/* Code Snippet */}
      {code && (
        <div className="border-b border-border p-3 bg-zinc-950/50">
          <CodeSnippet code={code} highlightRange={codeHighlightRange} />
        </div>
      )}

      {/* Current Step Info */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-semibold text-foreground">
            {currentStep?.title}
          </h2>
          <span className="text-xs text-muted-foreground">
            {currentStepIndex + 1}/{steps.length}
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {currentStep?.description}
        </p>
      </div>

      {/* Step List */}
      <div className="flex-1 overflow-y-auto p-2">
        {steps.map((step, index) => {
          const isCurrent = index === currentStepIndex;
          const isCompleted = index < currentStepIndex;

          return (
            <button
              key={step.id}
              onClick={() => onGoToStep(index)}
              className={cn(
                "flex w-full items-center gap-3 px-2 py-2 text-left text-xs transition-colors",
                isCurrent
                  ? "bg-primary/10 text-primary"
                  : isCompleted
                  ? "text-muted-foreground"
                  : "text-foreground hover:bg-muted"
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center text-[10px] font-medium",
                  isCurrent
                    ? "bg-primary text-primary-foreground"
                    : isCompleted
                    ? "bg-chart-1 text-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {isCompleted ? "✓" : index + 1}
              </span>
              <span className="flex-1 truncate">{step.title}</span>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={onReset}
            disabled={isFirstStep && !isPlaying}
          >
            <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={onPrev}
            disabled={isFirstStep}
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
          </Button>
          <Button variant="default" size="icon" onClick={onTogglePlay}>
            <HugeiconsIcon
              icon={isPlaying ? PauseIcon : PlayIcon}
              strokeWidth={2}
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={onNext}
            disabled={isLastStep}
          >
            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
          </Button>
        </div>
      </div>
    </aside>
  );
}
