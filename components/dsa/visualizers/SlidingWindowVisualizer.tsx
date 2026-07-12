"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ArrayElement {
  value: number | string;
  state: "default" | "current" | "found" | "comparing" | "done";
}

interface SlidingWindowVisualizerProps {
  elements: ArrayElement[];
  window?: { left: number; right: number };
  windowSize?: number;
}

const stateColors = {
  default: "border border-border bg-card text-foreground",
  current: "bg-primary text-primary-foreground",
  found: "bg-chart-1 text-foreground",
  comparing: "bg-chart-4 text-primary-foreground",
  done: "bg-chart-5 text-primary-foreground",
};

export function SlidingWindowVisualizer({
  elements,
  window,
  windowSize,
}: SlidingWindowVisualizerProps) {
  // Constants for sizing (must match Tailwind classes)
  const ITEM_WIDTH = 48; // w-12
  const GAP_WIDTH = 8; // gap-2
  const TOTAL_WIDTH = ITEM_WIDTH + GAP_WIDTH;

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative pt-12">
        {/* Sliding Window Bracket Overlay */}
        {window && (
          <motion.div
            className="absolute top-0 rounded-t-sm border-x-2 border-t-2 border-primary/50"
            initial={false}
            animate={{
              left: window.left * TOTAL_WIDTH,
              width: Math.max(
                0,
                (window.right - window.left + 1) * TOTAL_WIDTH - GAP_WIDTH
              ),
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            style={{ height: "40px" }} // Extends down to just above elements
          >
            {/* Window Label */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-primary/80 whitespace-nowrap">
              Window
            </div>
          </motion.div>
        )}

        {/* Array Elements */}
        <div className="flex items-end gap-2">
          {elements.map((element, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              {/* Pointer arrows */}
              <div className="h-6 flex items-center justify-center gap-1 z-10">
                {window?.left === index && (
                  <motion.span
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-bold text-primary"
                  >
                    L
                  </motion.span>
                )}
                {window?.right === index && (
                  <motion.span
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-bold text-primary"
                  >
                    R
                  </motion.span>
                )}
              </div>

              {/* Array element */}
              <motion.div
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={cn(
                  "flex h-12 w-12 items-center justify-center font-mono text-sm font-medium z-10 relative rounded-md",
                  stateColors[element.state],
                  // Highlight if in window
                  window &&
                    index >= window.left &&
                    index <= window.right &&
                    element.state === "default" &&
                    "bg-primary/20 text-primary-foreground"
                )}
              >
                {element.value}
              </motion.div>

              {/* Index label */}
              <span className="text-xs text-muted-foreground">{index}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Window Size Indicator */}
      {windowSize !== undefined && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-xs font-medium"
        >
          <span className="text-muted-foreground">Current Window Size:</span>
          <span className="font-mono text-foreground">{windowSize}</span>
        </motion.div>
      )}
    </div>
  );
}
