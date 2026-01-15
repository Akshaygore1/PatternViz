"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { StackState } from "@/lib/patterns";

interface MatrixVisualizerProps {
  matrix: {
    value: number | string;
    state: StackState;
  }[][];
}

const stateColors = {
  default: "bg-muted text-foreground",
  current: "bg-primary text-primary-foreground",
  found: "bg-chart-1 text-foreground",
  comparing: "bg-chart-4 text-primary-foreground",
  done: "bg-chart-5 text-primary-foreground",
};

export function MatrixVisualizer({ matrix }: MatrixVisualizerProps) {
  return (
    <div className="flex flex-col gap-1">
      {matrix.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1">
          {row.map((cell, colIndex) => (
            <motion.div
              key={`${rowIndex}-${colIndex}`}
              layout
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded border border-border/50 text-sm font-medium",
                stateColors[cell.state]
              )}
            >
              {cell.value}
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}
