"use client";

import type { Example, LearningMeta, Step } from "@/lib/patterns";
import { Badge } from "@/components/ui/badge";
import { CodeSnippet } from "./CodeSnippet";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getWorkedExampleOutput, getWorkedStep } from "@/lib/patterns/workedExample";

interface StepTrackerProps {
  example: Example;
  steps: Step[];
  currentStepIndex: number;
  code?: string;
  codeHighlightRange?: { start: number; end: number };
  meta: LearningMeta;
  className?: string;
  onGoToStep: (index: number) => void;
}

export function StepTracker({
  example,
  steps,
  currentStepIndex,
  code,
  codeHighlightRange,
  meta,
  className,
  onGoToStep,
}: StepTrackerProps) {
  const currentStep = steps[currentStepIndex];
  const workedStep = currentStep ? getWorkedStep(currentStep, currentStepIndex, steps, example.approach) : undefined;
  const output = getWorkedExampleOutput(example);

  return (
    <section className={cn("flex min-h-0 flex-col border-border bg-card", className)} aria-label="Learning panel">
      <Tabs defaultValue="learn" className="min-h-0 flex-1 gap-0">
        <div className="border-b px-4 py-2">
          <TabsList variant="line" className="w-full justify-start">
            <TabsTrigger value="learn">Worked example</TabsTrigger>
            <TabsTrigger value="steps">Steps</TabsTrigger>
            <TabsTrigger value="code" disabled={!code}>Code</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="learn" className="overflow-y-auto p-5">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">The problem</p>
              <p className="text-sm leading-6">{example.description}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border bg-muted/40 p-3">
                <p className="text-xs font-semibold text-muted-foreground">Given</p>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-5">{JSON.stringify(example.input, null, 2)}</pre>
              </div>
              <div className="rounded-lg border bg-state-found/10 p-3">
                <p className="text-xs font-semibold text-state-found">Expected output</p>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-5">{output}</pre>
              </div>
            </div>

            <div className="rounded-lg border-l-4 border-primary bg-primary/8 p-4">
              <p className="mb-1 text-xs font-semibold text-primary">Approach</p>
              <p className="text-sm leading-6">{example.approach}</p>
            </div>

            <div aria-live="polite" className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Step {currentStepIndex + 1}</p>
                  <h2 className="mt-1 text-base font-semibold">{currentStep?.title}</h2>
                </div>
                <Badge variant="outline">{currentStepIndex + 1} / {steps.length}</Badge>
              </div>
              {workedStep && (
                <div className="mt-1 grid gap-3">
                  <div className="rounded-lg border bg-card p-3">
                    <p className="text-xs font-semibold text-primary">Why</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{workedStep.why}</p>
                  </div>
                  <div className="rounded-lg border bg-card p-3">
                    <p className="text-xs font-semibold text-foreground">Do</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{workedStep.do}</p>
                  </div>
                  <div className="rounded-lg border bg-card p-3">
                    <p className="text-xs font-semibold text-state-found">Result</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{workedStep.result}</p>
                  </div>
                  <p className="text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">Next:</span> {workedStep.next}</p>
                </div>
              )}
            </div>

            <div className="rounded-lg bg-primary/8 p-4">
              <p className="mb-1 text-xs font-semibold text-primary">Interview takeaway</p>
              <p className="text-sm leading-6">{meta.takeaway}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted p-3">
                <p className="text-xs text-muted-foreground">Time</p>
                <p className="mt-1 font-mono text-sm font-semibold">{meta.complexity.time}</p>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <p className="text-xs text-muted-foreground">Space</p>
                <p className="mt-1 font-mono text-sm font-semibold">{meta.complexity.space}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold">State legend</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm border border-border bg-card" />Untouched</span>
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-primary" />Current</span>
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-state-compare" />Comparing</span>
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-state-found" />Found</span>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="steps" className="overflow-y-auto p-3">
          <div className="flex flex-col gap-1">
            {steps.map((step, index) => {
              const isCurrent = index === currentStepIndex;
              const isCompleted = index < currentStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onGoToStep(index)}
                  aria-current={isCurrent ? "step" : undefined}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isCurrent ? "bg-primary/10 text-primary" : "hover:bg-muted"
                  )}
                >
                  <span className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold",
                    isCurrent ? "bg-primary text-primary-foreground" : isCompleted ? "bg-state-found text-white" : "bg-muted text-muted-foreground"
                  )}>
                    {isCompleted ? "✓" : index + 1}
                  </span>
                  <span className="leading-5">{step.title}</span>
                </button>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="code" className="overflow-auto p-3">
          {code && <CodeSnippet code={code} highlightRange={codeHighlightRange} />}
        </TabsContent>
      </Tabs>
    </section>
  );
}
