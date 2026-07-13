import { useEffect, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon, PlayIcon, ReloadIcon } from "@hugeicons/core-free-icons";
import type { CodeRunResult, CodingChallenge } from "@/lib/case-types";
import { readProgress, recordCodeRun, setCodeDraft, writeProgress } from "@/lib/case-storage";
import { runCodeInWorker } from "@/lib/code-runner";
import { getDivision, leaguePoints } from "@/lib/league";
import { useArenaSound } from "@/hooks/useArenaSound";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CodeEditor } from "./CodeEditor";

function createRunId() {
  return typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

export function CodeArena({ caseId, challenge, onMastered }: {
  caseId: string;
  challenge: CodingChallenge;
  onMastered: () => void;
}) {
  const saved = useMemo(() => readProgress().code[caseId], [caseId]);
  const [source, setSource] = useState(saved?.draft ?? challenge.starterCode);
  const [result, setResult] = useState<CodeRunResult>();
  const [running, setRunning] = useState<"run" | "submit">();
  const { play } = useArenaSound();

  const saveDraft = (next: string) => {
    setSource(next);
    const progress = readProgress();
    setCodeDraft(progress, caseId, next);
    writeProgress(progress);
  };

  const execute = async (mode: "run" | "submit") => {
    if (running) return;
    setRunning(mode);
    setResult(undefined);
    play("run");
    const next = await runCodeInWorker({ runId: createRunId(), source, challenge, mode });
    setResult(next);
    setRunning(undefined);
    const passed = next.status === "complete" && next.tests.length > 0 && next.tests.every((test) => test.status === "passed");
    if (mode === "submit") {
      const progress = readProgress();
      const previousRank = getDivision(leaguePoints(progress)).current.name;
      recordCodeRun(progress, caseId, {
        passed,
        passedTests: next.tests.filter((test) => test.status === "passed").length,
        totalTests: challenge.tests.length,
        mode,
        result: next,
      });
      setCodeDraft(progress, caseId, source);
      const nextRank = getDivision(leaguePoints(progress)).current.name;
      const promoted = nextRank !== previousRank;
      if (promoted) progress.code[caseId].promotion = { rank: nextRank, awardedAt: new Date().toISOString() };
      writeProgress(progress);
      play(promoted ? "rank-up" : passed ? "success" : "failure");
      if (passed) window.setTimeout(onMastered, 650);
    } else play(passed ? "success" : "failure");
  };

  const passedCount = result?.tests.filter((test) => test.status === "passed").length ?? 0;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key.toLowerCase() === "r" && !event.metaKey && !event.ctrlKey && !event.altKey && !target?.closest("input, textarea, [contenteditable='true']")) {
        event.preventDefault();
        void execute("run");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return <section className="arena-code-shell" aria-labelledby="code-arena-title">
    <div className="arena-code-toolbar">
      <div>
        <p className="arena-kicker">Final protocol · 25 mastery XP</p>
        <h1 id="code-arena-title" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Make the solution survive contact.</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Run the visible simulations, then submit against every edge protocol. Your draft saves automatically.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => saveDraft(challenge.starterCode)} disabled={Boolean(running)}><HugeiconsIcon icon={ReloadIcon} />Reset</Button>
        <Button variant="outline" onClick={() => void execute("run")} disabled={Boolean(running)}><HugeiconsIcon icon={PlayIcon} />{running === "run" ? "Running…" : "Run samples"}</Button>
        <Button onClick={() => void execute("submit")} disabled={Boolean(running)}><HugeiconsIcon icon={CheckmarkCircle02Icon} />{running === "submit" ? "Submitting…" : "Submit run"}</Button>
      </div>
    </div>

    <div className="arena-code-grid">
      <div className="min-w-0 border-b border-border lg:border-b-0 lg:border-r"><CodeEditor value={source} onChange={saveDraft} onRun={() => void execute("run")} onSubmit={() => void execute("submit")} /></div>
      <aside className="arena-test-panel" aria-live="polite">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="text-sm font-semibold">Test telemetry</span>
          <span className="font-mono text-xs text-muted-foreground">{result ? `${passedCount}/${result.tests.length}` : `${challenge.tests.length} protocols`}</span>
        </div>
        {!result && <div className="p-5 text-sm leading-6 text-muted-foreground"><p>Run samples to inspect visible inputs and outputs.</p><p className="mt-3">Submit when you are ready for the three locked edge protocols.</p><p className="mt-5 font-mono text-xs">Alt+R · samples<br/>Ctrl/Cmd+Enter · submit</p></div>}
        {result && <div className="divide-y divide-border">
          {result.error && <div className="bg-destructive/8 p-4 text-sm text-destructive">{result.error}</div>}
          {result.tests.map((test, index) => <div key={test.id} className="test-result p-4" style={{ animationDelay: `${index * 45}ms` }}>
            <div className="flex items-center justify-between gap-3"><span className="text-sm font-medium">{test.visibility === "locked" ? "Locked protocol" : test.label}</span><span className={cn("test-state", `test-state-${test.status}`)}>{test.status}</span></div>
            {test.visibility === "sample" && test.status !== "passed" && <div className="mt-3 space-y-1 font-mono text-xs text-muted-foreground"><p>Expected: {JSON.stringify(test.expected)}</p><p>Received: {test.error ?? JSON.stringify(test.actual)}</p></div>}
          </div>)}
          {result.console.length > 0 && <div className="bg-code-surface p-4 font-mono text-xs text-code-foreground"><p className="mb-2 text-muted-foreground">Console</p>{result.console.map((line, index) => <p key={`${line}-${index}`}>{line}</p>)}</div>}
        </div>}
      </aside>
    </div>
  </section>;
}
