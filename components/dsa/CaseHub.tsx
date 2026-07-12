"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { detectiveCases } from "@/lib/cases";
import { emptyProgress, readProgress, type DetectiveProgress } from "@/lib/case-storage";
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
  const nextCase = useMemo(
    () => detectiveCases.find((item) => {
      const session = progress.sessions[item.id];
      return session && session.stage !== "evidence" && session.stage !== "result";
    }) ?? detectiveCases.find((item) => !progress.results[item.id]) ?? detectiveCases[0],
    [progress]
  );
  const nextSession = progress.sessions[nextCase.id];
  const nextResult = progress.results[nextCase.id];
  const nextAction = nextResult ? "Review case" : nextSession && nextSession.stage !== "evidence" ? "Resume case" : "Start case";

  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="DSA Detective home">
            <span className="case-stamp">DD</span>
            <span className="font-semibold tracking-tight">DSA Detective</span>
          </Link>
          <span className="ml-4 hidden text-sm text-muted-foreground sm:inline">Cases</span>
          <div className="ml-auto"><ThemeToggle /></div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
        <section className="grid gap-7 border-b pb-10 md:grid-cols-[minmax(0,1fr)_13rem] md:items-end">
          <div>
            <p className="case-kicker">Algorithm learning, one decision at a time</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">Build pattern recognition by working the case.</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">Read the evidence, choose the approach, predict each move, and explain why it works before the solution is revealed.</p>
          </div>
          <div className="case-progress-summary">
            <strong>{complete}<span>/5</span></strong>
            <p>Cases completed</p>
          </div>
        </section>

        <section className="mt-8 border bg-card p-5 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-6">
          <div>
            <p className="case-kicker">Continue learning</p>
            <h2 className="mt-2 text-xl font-semibold">Case {nextCase.caseNumber}: {nextCase.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{nextResult ? `Best score: ${nextResult.total}/100` : nextSession && nextSession.stage !== "evidence" ? "Your previous progress is saved locally." : nextCase.brief}</p>
          </div>
          <Button className="mt-5 shrink-0 sm:mt-0" render={<Link href={`/cases/${nextCase.id}`} />} nativeButton={false}>
            {nextAction}<HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} data-icon="inline-end" />
          </Button>
        </section>

        <section className="mt-12">
          <div className="flex items-baseline justify-between gap-4"><h2 className="text-xl font-semibold">Case desk</h2><p className="text-sm text-muted-foreground">Five foundational patterns</p></div>
          <div className="mt-4 divide-y border-y">
            {detectiveCases.map((item) => {
              const result = progress.results[item.id];
              const session = progress.sessions[item.id];
              const state = result ? `${result.total}/100` : session && session.stage !== "evidence" ? "In progress" : "Open";
              const action = result ? "Review" : session && session.stage !== "evidence" ? "Resume" : "Open";
              return (
                <Link key={item.id} href={`/cases/${item.id}`} className="case-row group">
                  <span className="case-row-number">{item.caseNumber}</span>
                  <div className="min-w-0"><p className="text-xs font-medium text-primary">{item.patternId.replace("-", " ")}</p><h3 className="mt-1 text-base font-semibold">{item.title}</h3><p className="mt-1 truncate text-sm text-muted-foreground">{item.brief}</p></div>
                  <span className={result ? "case-state case-state-complete" : "case-state"}>{state}</span>
                  <span className="hidden text-sm font-medium text-primary sm:inline">{action} <span aria-hidden>→</span></span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
