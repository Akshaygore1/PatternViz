"use client";

import { motion } from "framer-motion";
import { Highlight, themes } from "prism-react-renderer";
import { cn } from "@/lib/utils";

interface CodeSnippetProps {
  code: string;
  highlightRange?: { start: number; end: number };
  language?: string;
}

export function CodeSnippet({
  code,
  highlightRange,
  language = "javascript",
}: CodeSnippetProps) {
  return (
    <div className="w-full rounded-lg border border-border bg-zinc-950 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border-b border-border">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500/80" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
          <div className="w-2 h-2 rounded-full bg-green-500/80" />
        </div>
        <span className="text-[10px] text-zinc-500 ml-1 font-mono">
          solution.{language === "typescript" ? "ts" : "js"}
        </span>
      </div>

      {/* Code */}
      <div className="overflow-x-auto max-h-64 overflow-y-auto">
        <Highlight
          theme={themes.nightOwl}
          code={code.trim()}
          language={language}
        >
          {({ tokens, getLineProps, getTokenProps }) => (
            <pre className="text-xs font-mono p-0 m-0 bg-transparent">
              <code>
                {tokens.map((line, lineIndex) => {
                  const lineNum = lineIndex + 1;
                  const isHighlighted =
                    highlightRange &&
                    lineNum >= highlightRange.start &&
                    lineNum <= highlightRange.end;

                  return (
                    <motion.div
                      key={lineIndex}
                      {...getLineProps({ line })}
                      initial={false}
                      animate={{
                        backgroundColor: isHighlighted
                          ? "rgba(99, 102, 241, 0.15)"
                          : "transparent",
                      }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        "flex",
                        isHighlighted && "border-l-2 border-indigo-500"
                      )}
                    >
                      {/* Line number */}
                      <span
                        className={cn(
                          "select-none w-7 text-right pr-2 py-0.5 text-[10px]",
                          isHighlighted ? "text-indigo-400" : "text-zinc-600"
                        )}
                      >
                        {lineNum}
                      </span>
                      {/* Code content */}
                      <span
                        className={cn(
                          "flex-1 py-0.5 pr-2",
                          isHighlighted && "brightness-125"
                        )}
                      >
                        {line.map((token, tokenIndex) => (
                          <span
                            key={tokenIndex}
                            {...getTokenProps({ token })}
                          />
                        ))}
                      </span>
                    </motion.div>
                  );
                })}
              </code>
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  );
}
