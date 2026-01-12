"use client";

import type { Pattern, Example } from "@/lib/patterns";
import { cn } from "@/lib/utils";

interface SidebarProps {
  patterns: Pattern[];
  selectedExample: Example | null;
  onSelectExample: (pattern: Pattern, example: Example) => void;
}

export function Sidebar({
  patterns,
  selectedExample,
  onSelectExample,
}: SidebarProps) {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-sidebar">
      {/* Header */}
      <div className="border-b border-border p-4">
        <h1 className="text-sm font-semibold text-foreground">DSA Patterns</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Learn with animations
        </p>
      </div>

      {/* Pattern List */}
      <nav className="flex-1 overflow-y-auto p-2">
        {patterns.map((pattern) => (
          <div key={pattern.id} className="mb-4">
            {/* Pattern Category */}
            <div className="flex items-center gap-2 px-2 py-1.5">
              <span className="text-base">{pattern.icon}</span>
              <span className="text-xs font-medium text-foreground">
                {pattern.title}
              </span>
            </div>

            {/* Examples */}
            <div className="mt-1 flex flex-col gap-0.5">
              {pattern.examples.map((example) => {
                const isSelected = selectedExample?.id === example.id;
                return (
                  <button
                    key={example.id}
                    onClick={() => onSelectExample(pattern, example)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 text-left text-xs transition-colors",
                      isSelected
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                    )}
                  >
                    <span className="flex-1">{example.title}</span>
                    <span
                      className={cn(
                        "text-[10px] px-1.5 py-0.5",
                        example.difficulty === "easy" &&
                          "bg-chart-1/20 text-chart-1",
                        example.difficulty === "medium" &&
                          "bg-chart-4/20 text-chart-4",
                        example.difficulty === "hard" &&
                          "bg-destructive/20 text-destructive"
                      )}
                    >
                      {example.difficulty}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
