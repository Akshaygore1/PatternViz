"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { detectiveCases } from "@/lib/cases";
import { readProgress, type DetectiveProgress, emptyProgress } from "@/lib/case-storage";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";

export function CaseHub() {
  const [progress, setProgress] = useState<DetectiveProgress>(emptyProgress);
  useEffect(() => {
    // Browser storage is intentionally loaded after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(readProgress());
  }, []);
  const complete = Object.keys(progress.results).length;

  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b bg-card/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="DSA Detective home">
            <span className="case-stamp">DD</span><span className="font-semibold tracking-tight">DSA Detective</span>
          </Link>
          <span className="hidden border-l pl-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">Case registry</span>
          <div className="ml-auto flex items-center gap-2"><Button variant="ghost" render={<Link href="/visualizer" />} nativeButton={false}>Explore all 33</Button><ThemeToggle /></div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-8 border-b pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><p className="case-kicker">Active desk · beginner division</p><h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Five patterns.<br/><span className="text-primary">Five cases to crack.</span></h1><p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">Inspect the evidence, name the hidden pattern, predict each move, and explain why it works. Code stays sealed until your reasoning is complete.</p></div>
          <div className="min-w-52 border-l-2 border-primary bg-muted/50 p-5"><p className="font-mono text-3xl font-semibold">{complete}/5</p><p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">Cases closed</p></div>
        </div>
        <div className="mt-8 grid gap-px overflow-hidden border bg-border md:grid-cols-2">
          {detectiveCases.map((item, index) => {
            const result = progress.results[item.id];
            const session = progress.sessions[item.id];
            return <Link key={item.id} href={`/cases/${item.id}`} className="group relative bg-card p-6 transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary sm:p-8">
              <div className="flex items-start justify-between gap-4"><span className="font-mono text-xs tracking-[0.2em] text-muted-foreground">CASE {item.caseNumber}</span><span className={`case-status ${result ? "case-status-closed" : ""}`}>{result ? `${result.total}/100` : session && session.stage !== "evidence" ? "IN PROGRESS" : index === 0 ? "START HERE" : "OPEN"}</span></div>
              <div className="mt-10"><p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">{item.patternId.replace("-", " ")}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">{item.title}</h2><p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{item.brief}</p></div>
              <div className="mt-8 flex items-center justify-between border-t pt-4 text-xs"><span className="text-muted-foreground">{item.checkpoints.length} checkpoints · 1 bug</span><span className="font-semibold text-primary transition-transform group-hover:translate-x-1">{result ? "View result →" : session && session.stage !== "evidence" ? "Resume →" : "Open file →"}</span></div>
            </Link>;
          })}
        </div>
      </main>
    </div>
  );
}
