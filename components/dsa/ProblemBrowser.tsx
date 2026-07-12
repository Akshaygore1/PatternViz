"use client";

import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import type { Example, Pattern } from "@/lib/patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Difficulty = "all" | Example["difficulty"];

interface ProblemBrowserProps {
  patterns: Pattern[];
  selectedExample: Example;
  onSelectExample: (pattern: Pattern, example: Example) => void;
}

export function ProblemBrowser({ patterns, selectedExample, onSelectExample }: ProblemBrowserProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return patterns
      .map((pattern) => ({
        ...pattern,
        examples: pattern.examples.filter(
          (example) =>
            (difficulty === "all" || example.difficulty === difficulty) &&
            (!normalized ||
              example.title.toLowerCase().includes(normalized) ||
              pattern.title.toLowerCase().includes(normalized))
        ),
      }))
      .filter((pattern) => pattern.examples.length > 0);
  }, [patterns, query, difficulty]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="outline" className="max-w-[15rem] justify-start sm:max-w-xs" />
        }
      >
        <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} data-icon="inline-start" />
        <span className="truncate">{selectedExample.title}</span>
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(92vw,24rem)] sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle>Choose an interview question</SheetTitle>
          <SheetDescription>Search by question or browse the pattern you want to practise.</SheetDescription>
        </SheetHeader>

        <div className="flex gap-2 border-b p-4">
          <div className="relative flex-1">
            <HugeiconsIcon
              icon={Search01Icon}
              strokeWidth={2}
              className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions"
              aria-label="Search questions"
              className="pl-8"
            />
          </div>
          <Select value={difficulty} onValueChange={(value) => setDifficulty(value as Difficulty)}>
            <SelectTrigger className="w-28" aria-label="Filter by difficulty">
              <SelectValue>{difficulty === "all" ? "All levels" : difficulty}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All levels</SelectItem>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <nav className="flex-1 overflow-y-auto p-3" aria-label="DSA questions">
          {filtered.length ? (
            <div className="flex flex-col gap-5">
              {filtered.map((pattern) => (
                <section key={pattern.id} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 px-2 py-1">
                    <span aria-hidden>{pattern.icon}</span>
                    <h2 className="text-xs font-semibold">{pattern.title}</h2>
                    <span className="text-xs text-muted-foreground">{pattern.examples.length}</span>
                  </div>
                  {pattern.examples.map((example) => (
                    <button
                      key={example.id}
                      type="button"
                      onClick={() => {
                        onSelectExample(pattern, example);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex min-h-10 w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selectedExample.id === example.id
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted"
                      )}
                    >
                      <span className="flex-1">{example.title}</span>
                      <Badge variant={example.difficulty === "hard" ? "destructive" : "secondary"}>
                        {example.difficulty}
                      </Badge>
                    </button>
                  ))}
                </section>
              ))}
            </div>
          ) : (
            <div className="flex h-40 flex-col items-center justify-center gap-1 text-center">
              <p className="text-sm font-medium">No matching questions</p>
              <p className="text-xs text-muted-foreground">Try another name or difficulty.</p>
            </div>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
