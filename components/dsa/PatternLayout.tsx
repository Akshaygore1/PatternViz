"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { StepTracker } from "./StepTracker";
import { VisualizationArea } from "./VisualizationArea";
import { useVisualization } from "@/hooks/useVisualization";
import type { Pattern, Example } from "@/lib/patterns";
import { hashingPattern } from "@/lib/patterns/hashing";
import { twoPointersPattern } from "@/lib/patterns/twoPointers";
import { stackPattern } from "@/lib/patterns/stack";
import { slidingWindowPattern } from "@/lib/patterns/slidingWindow";
import { binarySearchPattern } from "@/lib/patterns/binarySearch";

const patterns: Pattern[] = [
  hashingPattern,
  twoPointersPattern,
  slidingWindowPattern,
  stackPattern,
  binarySearchPattern,
];

export function PatternLayout() {
  const [selectedPattern, setSelectedPattern] = useState<Pattern>(patterns[0]);
  const [selectedExample, setSelectedExample] = useState<Example>(
    patterns[0].examples[0]
  );

  const {
    currentStep,
    currentStepIndex,
    isFirstStep,
    isLastStep,
    isPlaying,
    goToStep,
    nextStep,
    prevStep,
    reset,
    togglePlay,
  } = useVisualization({ steps: selectedExample.steps });

  const handleSelectExample = (pattern: Pattern, example: Example) => {
    setSelectedPattern(pattern);
    setSelectedExample(example);
    reset(); // Reset step index to 0 when changing examples
  };

  return (
    <div className="flex h-screen w-full bg-background">
      {/* Left Sidebar */}
      <Sidebar
        patterns={patterns}
        selectedExample={selectedExample}
        onSelectExample={handleSelectExample}
      />

      {/* Main Content */}
      <main className="flex flex-1 flex-col">
        {/* Header */}
        <header className="border-b border-border px-6 py-4">
          <h1 className="text-sm font-semibold text-foreground">
            {selectedExample.title}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {selectedExample.description}
          </p>
        </header>

        {/* Visualization */}
        <VisualizationArea
          step={currentStep}
          patternType={
            selectedPattern.id as
              | "hashing"
              | "two-pointers"
              | "stack"
              | "sliding-window"
          }
        />
      </main>

      {/* Right Step Tracker with Code */}
      <StepTracker
        steps={selectedExample.steps}
        currentStepIndex={currentStepIndex}
        isPlaying={isPlaying}
        isFirstStep={isFirstStep}
        isLastStep={isLastStep}
        code={selectedExample.code}
        codeHighlightRange={currentStep?.codeHighlightRange}
        onGoToStep={goToStep}
        onPrev={prevStep}
        onNext={nextStep}
        onTogglePlay={togglePlay}
        onReset={reset}
      />
    </div>
  );
}
