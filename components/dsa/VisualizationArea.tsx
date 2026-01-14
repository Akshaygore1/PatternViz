"use client";

import type { Step } from "@/lib/patterns";
import { ArrayVisualizer } from "./visualizers/ArrayVisualizer";
import { HashMapVisualizer } from "./visualizers/HashMapVisualizer";
import { StackVisualizer } from "./visualizers/StackVisualizer";
import { motion, AnimatePresence } from "framer-motion";

interface VisualizationAreaProps {
  step: Step;
  patternType: "hashing" | "two-pointers" | "stack";
}

export function VisualizationArea({
  step,
  patternType,
}: VisualizationAreaProps) {
  const { state, highlights } = step;

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 p-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center gap-8"
        >
          {/* Array Visualization */}
          {state.array && (
            <ArrayVisualizer
              elements={state.array}
              pointers={
                patternType === "two-pointers"
                  ? highlights?.pointers
                  : undefined
              }
            />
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
