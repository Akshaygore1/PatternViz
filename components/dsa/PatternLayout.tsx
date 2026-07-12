"use client";

import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon } from "@hugeicons/core-free-icons";
import { StepTracker } from "./StepTracker";
import { VisualizationArea } from "./VisualizationArea";
import { Sidebar } from "./Sidebar";
import { PlaybackControls } from "./PlaybackControls";
import { ThemeToggle } from "./ThemeToggle";
import { useVisualization } from "@/hooks/useVisualization";
import type { Pattern, Example } from "@/lib/patterns";
import { getLearningMeta } from "@/lib/patterns/metadata";
import { hashingPattern } from "@/lib/patterns/hashing";
import { twoPointersPattern } from "@/lib/patterns/twoPointers";
import { stackPattern } from "@/lib/patterns/stack";
import { slidingWindowPattern } from "@/lib/patterns/slidingWindow";
import { binarySearchPattern } from "@/lib/patterns/binarySearch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const patterns: Pattern[] = [
  hashingPattern,
  twoPointersPattern,
  slidingWindowPattern,
  stackPattern,
  binarySearchPattern,
];

export function PatternLayout() {
  const [selectedPattern, setSelectedPattern] = useState<Pattern>(patterns[0]);
  const [selectedExample, setSelectedExample] = useState<Example>(patterns[0].examples[0]);
  const [speed, setSpeed] = useState(1500);

  const visualization = useVisualization({ steps: selectedExample.steps, autoPlaySpeed: speed });
  const meta = getLearningMeta(selectedPattern, selectedExample);

  const handleSelectExample = (pattern: Pattern, example: Example) => {
    setSelectedPattern(pattern);
    setSelectedExample(example);
    visualization.reset();
  };

  const handleTogglePlay = () => {
    if (visualization.isLastStep && !visualization.isPlaying) {
      visualization.reset();
      window.setTimeout(visualization.togglePlay, 0);
      return;
    }
    visualization.togglePlay();
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-background/95 px-3 backdrop-blur sm:px-5">
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon" render={<Link href="/" />} nativeButton={false} aria-label="Back to PatternViz home" />}>
            <HugeiconsIcon icon={Home01Icon} strokeWidth={2} />
          </TooltipTrigger>
          <TooltipContent>Home</TooltipContent>
        </Tooltip>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">P</span>
          <span className="text-sm font-semibold">PatternViz</span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Badge variant={selectedExample.difficulty === "hard" ? "destructive" : "secondary"} className="hidden md:inline-flex">
            {selectedExample.difficulty}
          </Badge>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex h-[calc(100dvh-3.5rem)]">
        <Sidebar patterns={patterns} selectedExample={selectedExample} onSelectExample={handleSelectExample} />
        <main className="grid min-h-0 flex-1 xl:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="flex min-h-[calc(100dvh-7.5rem)] min-w-0 flex-col xl:min-h-0">
            <div className="border-b px-4 py-4 sm:px-6">
              <div className="mx-auto flex max-w-5xl flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span>{selectedPattern.icon} {selectedPattern.title}</span>
                  <span aria-hidden>•</span>
                  <span>{meta.complexity.time} time</span>
                  <span aria-hidden>•</span>
                  <span>{meta.complexity.space} space</span>
                </div>
                <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{selectedExample.title}</h1>
                <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{selectedExample.description}</p>
              </div>
            </div>

            <VisualizationArea
              step={visualization.currentStep}
              patternType={selectedPattern.id as "hashing" | "two-pointers" | "stack" | "sliding-window" | "binary-search"}
            />

            <div className="sticky bottom-0 z-30 border-t bg-background/95 px-3 py-3 backdrop-blur">
              <PlaybackControls
                isPlaying={visualization.isPlaying}
                isFirstStep={visualization.isFirstStep}
                isLastStep={visualization.isLastStep}
                speed={speed}
                onSpeedChange={setSpeed}
                onPrev={visualization.prevStep}
                onNext={visualization.nextStep}
                onTogglePlay={handleTogglePlay}
                onReset={visualization.reset}
              />
            </div>
          </div>

          <StepTracker
            example={selectedExample}
            steps={selectedExample.steps}
            currentStepIndex={visualization.currentStepIndex}
            code={selectedExample.code}
            codeHighlightRange={visualization.currentStep?.codeHighlightRange}
            meta={meta}
            onGoToStep={visualization.goToStep}
            className="min-h-[32rem] border-t xl:h-[calc(100dvh-3.5rem)] xl:border-l xl:border-t-0"
          />
        </main>
      </div>
    </div>
  );
}
