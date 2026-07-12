"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ArrayElement {
  value: number | string;
  state: "default" | "current" | "found" | "comparing" | "done";
}

interface ArrayVisualizerProps {
  elements: ArrayElement[];
  pointers?: { left?: number; right?: number; mid?: number };
}

const stateColors = {
  default: "border border-border bg-card text-foreground",
  current: "bg-primary text-primary-foreground",
  found: "bg-chart-1 text-foreground",
  comparing: "bg-chart-4 text-primary-foreground",
  done: "bg-chart-5 text-primary-foreground",
};

export function ArrayVisualizer({ elements, pointers }: ArrayVisualizerProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-end gap-2">
        {elements.map((element, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            {/* Pointer arrows */}
            <div className="h-6 flex items-center justify-center gap-1">
              {pointers?.left === index && (
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-medium text-primary"
                >
                  L↓
                </motion.span>
              )}
              {pointers?.mid === index && (
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-medium text-chart-2"
                >
                  M↓
                </motion.span>
              )}
              {pointers?.right === index && (
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-medium text-destructive"
                >
                  R↓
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
                "flex h-12 w-12 items-center justify-center font-mono text-sm font-medium",
                stateColors[element.state]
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
  );
}
