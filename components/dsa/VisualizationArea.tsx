"use client";

import type { Step } from "@/lib/patterns";
import { ArrayVisualizer } from "./visualizers/ArrayVisualizer";
import { SlidingWindowVisualizer } from "./visualizers/SlidingWindowVisualizer";
import { HashMapVisualizer } from "./visualizers/HashMapVisualizer";
import { StackVisualizer } from "./visualizers/StackVisualizer";
import { MatrixVisualizer } from "./visualizers/MatrixVisualizer";
import { motion, AnimatePresence } from "framer-motion";

interface VisualizationAreaProps {
  step: Step;
  patternType:
    | "hashing"
    | "two-pointers"
    | "stack"
    | "sliding-window"
    | "binary-search";
}

export function VisualizationArea({
  step,
  patternType,
}: VisualizationAreaProps) {
  const { state, highlights } = step;

  return (
    <div className="flex min-h-[24rem] flex-1 flex-col items-center justify-center overflow-hidden bg-visualization p-4 sm:p-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex w-full max-w-5xl flex-col items-center gap-8 overflow-x-auto py-8"
        >
          {/* Binary Search Visualization */}
          {patternType === "binary-search" && (
            <>
              {/* Single Array (Standard) */}
              {state.array && (
                <ArrayVisualizer
                  elements={state.array}
                  pointers={highlights?.pointers}
                />
              )}

              {/* Matrix */}
              {state.matrix && <MatrixVisualizer matrix={state.matrix.data} />}

              {/* Multiple Arrays (e.g. Median of Two Sorted Arrays) */}
              {state.arrays && (
                <div className="flex flex-col gap-6">
                  {state.arrays.map((arr, i) => (
                    <div key={i} className="flex flex-col gap-2 items-center">
                      {arr.title && (
                        <span className="text-xs font-medium text-muted-foreground">
                          {arr.title}
                        </span>
                      )}
                      <ArrayVisualizer
                        elements={arr.data}
                        pointers={arr.pointers}
                      />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Array Visualization */}
          {state.array && patternType !== "sliding-window" && patternType !== "binary-search" && (
            <ArrayVisualizer
              elements={state.array}
              pointers={
                patternType === "two-pointers"
                  ? highlights?.pointers
                  : undefined
              }
            />
          )}

          {/* Sliding Window Visualization */}
          {patternType === "sliding-window" && state.array && (
            <>
              <SlidingWindowVisualizer
                elements={state.array}
                window={highlights?.window}
                windowSize={state.windowSize}
              />
              {/* Also show Hash Map if present (e.g. for char counts) */}
              {state.hashMap && (
                <HashMapVisualizer
                  hashMap={state.hashMap}
                  highlightKeys={highlights?.hashMap}
                />
              )}
            </>
          )}

          {/* Stack Visualization */}
          {patternType === "stack" && step.state.stack && (
            <>
              <StackVisualizer
                stacks={step.state.stack}
                arrayElements={state.array}
              />
              {/* Hash Map Visualization for stack patterns (e.g., Valid Parentheses) */}
              {state.hashMap && (
                <HashMapVisualizer
                  hashMap={state.hashMap}
                  highlightKeys={highlights?.hashMap}
                />
              )}
            </>
          )}

          {/* Hash Map Visualization */}
          {patternType === "hashing" && (
            <HashMapVisualizer
              hashMap={state.hashMap}
              highlightKeys={highlights?.hashMap}
            />
          )}

          {/* Result Display */}
          {state.result !== undefined && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 bg-chart-1/20 px-4 py-2 text-sm"
            >
              <span className="font-medium">Result:</span>
              <span className="font-mono">{JSON.stringify(state.result)}</span>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
