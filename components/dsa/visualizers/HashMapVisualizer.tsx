"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface HashMapVisualizerProps {
  hashMap: Map<number | string, number | string | boolean> | undefined;
  highlightKeys?: (number | string)[];
}

export function HashMapVisualizer({
  hashMap,
  highlightKeys = [],
}: HashMapVisualizerProps) {
  if (!hashMap || hashMap.size === 0) {
    return (
      <div className="flex items-center justify-center rounded-md border border-dashed border-muted-foreground/60 bg-card p-6">
        <span className="text-sm text-muted-foreground">Hash Map is empty</span>
      </div>
    );
  }

  const entries = Array.from(hashMap.entries());

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-medium text-muted-foreground mb-2">
        Hash Map
      </span>
      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {entries.map(([key, value]) => {
            const isHighlighted = highlightKeys.includes(key);
            return (
              <motion.div
                key={String(key)}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 font-mono text-xs",
                  isHighlighted
                    ? "bg-chart-1 text-foreground"
                    : "border border-border bg-card text-foreground"
                )}
              >
                <span className="font-medium">{String(key)}</span>
                <span className="text-muted-foreground">:</span>
                <span>{String(value)}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
