"use client";

import type { StackElement } from "@/lib/patterns";
import { motion, AnimatePresence } from "framer-motion";

interface StackVisualizerProps {
  stacks: {
    name: string;
    elements: StackElement[];
  }[];
  arrayElements?: StackElement[];
  operation?: {
    type: "push" | "pop";
    stackIndex: number;
    value?: number | string;
  };
}

export function StackVisualizer({
  stacks,
  arrayElements,
  operation,
}: StackVisualizerProps) {
  return (
    <div className="flex flex-col items-center gap-8">
      {/* Array display (for array + stack problems) */}
      {arrayElements && (
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Array Input
          </span>
          <div className="flex gap-1">
            {arrayElements.map((element, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative"
              >
                <div
                  className={`
                    w-10 h-10 flex items-center justify-center
                    text-sm font-mono font-medium
                    border-2 rounded-lg
                    ${
                      element.state === "current"
                        ? "bg-primary border-primary text-primary-foreground"
                        : element.state === "found"
                        ? "bg-chart-1 border-chart-1 text-chart-1-foreground"
                        : element.state === "comparing"
                        ? "bg-chart-4 border-chart-4 text-chart-4-foreground"
                        : element.state === "done"
                        ? "bg-chart-5 border-chart-5 text-chart-5-foreground"
                        : "bg-card border-border"
                    }
                  `}
                >
                  {element.value}
                </div>
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">
                  {i}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Stack display */}
      <div className="flex gap-8">
        {stacks.map((stack, stackIndex) => (
          <div key={stack.name} className="flex flex-col items-center gap-2">
            {/* Stack label */}
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {stack.name}
            </span>

            {/* Stack container */}
            <div className="relative">
              {/* Stack base/border */}
              <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-4 min-w-[80px]">
                <div className="flex flex-col-reverse gap-2">
                  <AnimatePresence mode="popLayout">
                    {stack.elements.map((element, i) => (
                      <motion.div
                        key={`${stack.name}-${i}`}
                        initial={{
                          scale: 0.8,
                          opacity: 0,
                          y: -20,
                        }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{
                          scale: 0.8,
                          opacity: 0,
                          y: 20,
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className={`
                          w-16 h-10 flex items-center justify-center
                          text-sm font-mono font-medium
                          rounded-md shadow-sm
                          ${
                            element.state === "current"
                              ? "bg-primary text-primary-foreground"
                              : element.state === "found"
                              ? "bg-chart-1 text-chart-1-foreground"
                              : element.state === "comparing"
                              ? "bg-chart-4 text-chart-4-foreground"
                              : element.state === "done"
                              ? "bg-chart-5 text-chart-5-foreground"
                              : "border border-border bg-card text-foreground"
                          }
                        `}
                      >
                        {element.value}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Empty state */}
                {stack.elements.length === 0 && (
                  <div className="text-center text-muted-foreground text-sm py-4">
                    empty
                  </div>
                )}
              </div>

              {/* Operation indicator */}
              {operation && operation.stackIndex === stackIndex && (
                <motion.div
                  initial={{ opacity: 0, y: operation.type === "push" ? -10 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`
                    absolute left-1/2 -translate-x-1/2
                    ${
                      operation.type === "push"
                        ? "-top-8 text-chart-1"
                        : "bottom-full mb-2 text-chart-5"
                    }
                  `}
                >
                  {operation.type === "push" ? (
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-mono">{operation.value}</span>
                      <motion.div
                        animate={{ y: [0, 4, 0] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      >
                        ↓
                      </motion.div>
                    </div>
                  ) : (
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      ↑
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Stack size indicator */}
            <span className="text-xs text-muted-foreground">
              size: {stack.elements.length}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
