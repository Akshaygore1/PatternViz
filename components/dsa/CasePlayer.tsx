
import { Link } from "react-router-dom";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import type { ArenaCase, CaseOption, Clue } from "@/lib/case-types";
import { getCaseExample, detectiveCases, caseScore } from "@/lib/cases";
import { markTrainingDay, newSession, readProgress, recordCaseResult, writeProgress, type CaseSession } from "@/lib/case-storage";
import { ensureDailyWorkout, localDateKey } from "@/lib/league";
import { VisualizationArea } from "./VisualizationArea";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CodeArena = lazy(() => import("./CodeArena").then((module) => ({ default: module.CodeArena })));

const stages = ["briefing", "strategy", "simulation", "bug-hunt", "debrief", "coding", "results"] as const;
const stageLabels = ["Briefing", "Strategy", "Simulation", "Bug hunt", "Debrief", "Code arena", "Results"];

function XpCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDisplay(value); return; }
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 650);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 4))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{display}</>;
}

function OptionList({ options, value, onChange, revealed, correctId, label = "Answer choices" }: { options: CaseOption[]; value?: string; onChange: (id: string) => void; revealed?: boolean; correctId: string; label?: string }) {
  return <div className="grid gap-2" role="radiogroup" aria-label={label}>{options.map((item) => {
    const selected = value === item.id;
    const correct = revealed && item.id === correctId;
    const incorrect = revealed && selected && item.id !== correctId;
    return <button key={item.id} type="button" role="radio" aria-checked={selected} disabled={revealed} onClick={() => onChange(item.id)} className={cn("case-option text-left", selected && "case-option-selected", correct && "case-option-correct", incorrect && "case-option-wrong")}>
      <span className="case-radio" aria-hidden>{correct ? "✓" : incorrect ? "×" : selected ? "●" : "○"}</span><span>{item.label}</span>
    </button>;
  })}</div>;
}

function CluePanel({ clues, used, onReveal }: { clues: Clue[]; used: string[]; onReveal: (clue: Clue) => void }) {
  const visible = clues.filter((clue) => used.includes(clue.id));
  const next = clues.find((clue) => !used.includes(clue.id));
  return <div className="mt-5 rounded-lg border border-signal-amber/40 bg-signal-amber/8 p-4">
    {visible.map((clue) => <p key={clue.id} className="mb-2 text-sm leading-6 text-muted-foreground"><span className="font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400">Hint −{clue.cost}</span><br/>{clue.text}</p>)}
    {next && <Button variant="ghost" className="-ml-2 text-amber-700 dark:text-amber-400" onClick={() => onReveal(next)}>Use hint (−{next.cost})</Button>}
  </div>;
}

function Feedback({ option, correct }: { option?: CaseOption; correct: boolean }) {
  if (!option) return null;
  return <div role="status" className={cn("mt-5 rounded-lg border p-4 text-sm leading-6", correct ? "border-signal-green/50 bg-signal-green/8" : "border-signal-red/40 bg-signal-red/7")}><strong>{correct ? "That move holds. " : "That move breaks the solution. "}</strong>{option.feedback}</div>;
}

export function CasePlayer({ caseFile }: { caseFile: ArenaCase }) {
  const { example } = getCaseExample(caseFile);
  const [session, setSession] = useState<CaseSession>(newSession);
  const [ready, setReady] = useState(false);
  const [selection, setSelection] = useState<string>();
  const [pin, setPin] = useState<string>();
  const [attemptFeedback, setAttemptFeedback] = useState<string>();

  useEffect(() => {
    const progress = readProgress();
    const saved = progress.sessions[caseFile.id];
    // Browser storage is intentionally loaded after hydration.
    setSession(saved?.stage === "results" && !progress.code[caseFile.id]?.masteredAt ? { ...saved, stage: "coding" } : saved ?? newSession());
    setReady(true);
  }, [caseFile.id]);

  useEffect(() => {
    if (!ready) return;
    const progress = readProgress();
    progress.sessions[caseFile.id] = session;
    writeProgress(progress);
  }, [session, ready, caseFile.id]);

  useEffect(() => {
    // Transient choices belong to a single stage/checkpoint.
    setSelection(undefined);
    setPin(undefined);
    setAttemptFeedback(undefined);
  }, [session.stage, session.checkpointIndex]);

  const update = (changes: Partial<CaseSession>) => setSession((value) => ({ ...value, ...changes }));
  const revealClue = (clue: Clue) => setSession((value) => value.usedClues.includes(clue.id) ? value : { ...value, usedClues: [...value.usedClues, clue.id] });
  const clueCost = (clues: Clue[]) => clues.filter((clue) => session.usedClues.includes(clue.id)).reduce((sum, clue) => sum + clue.cost, 0);
  const revealNextClue = (clues: Clue[]) => {
    const next = clues.find((clue) => !session.usedClues.includes(clue.id));
    if (next) revealClue(next);
  };
  const stageIndex = stages.indexOf(session.stage);
  const currentCheckpoint = caseFile.checkpoints[session.checkpointIndex];
  const submitSuspect = () => {
    if (!selection) return;
    if (selection !== caseFile.correctSuspectId) { setAttemptFeedback(selection); revealNextClue(caseFile.suspectClues); setSelection(undefined); return; }
    update({ recognition: Math.max(0, caseScore.recognition.max - clueCost(caseFile.suspectClues)), answers: { ...session.answers, suspect: selection } });
  };

  const submitCheckpoint = () => {
    if (!selection || !pin) return;
    if (selection !== currentCheckpoint.correctOptionId || pin !== currentCheckpoint.evidencePin.correctOptionId) {
      setAttemptFeedback(selection);
      revealNextClue(currentCheckpoint.clues);
      setSelection(undefined);
      setPin(undefined);
      return;
    }
    const base = Math.floor(caseScore.predictions.max / caseFile.checkpoints.length);
    const allocation = base + (session.checkpointIndex < caseScore.predictions.max % caseFile.checkpoints.length ? 1 : 0);
    const available = Math.max(0, allocation - clueCost(currentCheckpoint.clues));
    const earned = available;
    update({ predictions: session.predictions + earned, answers: { ...session.answers, [currentCheckpoint.id]: selection }, pins: { ...session.pins, [currentCheckpoint.id]: pin } });
  };

  const submitBug = () => {
    if (!selection) return;
    if (selection !== caseFile.misconception.correctOptionId) { setAttemptFeedback(selection); revealNextClue(caseFile.misconception.clues); setSelection(undefined); return; }
    update({ debugging: Math.max(0, caseScore.debugging.max - clueCost(caseFile.misconception.clues)), answers: { ...session.answers, "bug-hunt": selection } });
  };

  const clearTheory = () => {
    const chosen = caseFile.explanation.map((slot) => session.answers[`explanation-${slot.id}`]);
    if (chosen.some((value) => !value)) return;
    const explanation = caseFile.explanation.reduce((sum, slot, i) => sum + (chosen[i] === slot.correctOptionId ? slot.points : 0), 0);
    const next = { ...session, explanation, stage: "coding" as const };
    setSession(next);
    const progress = readProgress();
    const total = next.recognition + next.predictions + next.debugging + explanation;
    const result = { caseId: caseFile.id, completedAt: new Date().toISOString(), recognition: next.recognition, predictions: next.predictions, debugging: next.debugging, explanation, clueCount: next.usedClues.length, total };
    const patternCaseIds = detectiveCases.filter((item) => item.patternId === caseFile.patternId).map((item) => item.id);
    recordCaseResult(progress, result, caseFile.patternId, patternCaseIds);
    const workout = ensureDailyWorkout(progress, detectiveCases);
    if (workout.challengeIds.includes(caseFile.id) && !workout.completedIds.includes(caseFile.id)) workout.completedIds.push(caseFile.id);
    markTrainingDay(progress, localDateKey());
    progress.sessions[caseFile.id] = next;
    writeProgress(progress);
  };

  const resetCase = () => { const fresh = newSession(); setSession(fresh); setSelection(undefined); setPin(undefined); setAttemptFeedback(undefined); };
  const retryWeakStage = () => {
    const answers = { ...session.answers };
    const pins = { ...session.pins };
    if (weakest === "recognition") { delete answers.suspect; update({ stage: "strategy", recognition: 0, answers }); }
    if (weakest === "predictions") { caseFile.checkpoints.forEach((checkpoint) => { delete answers[checkpoint.id]; delete pins[checkpoint.id]; }); update({ stage: "simulation", checkpointIndex: 0, predictions: 0, answers, pins }); }
    if (weakest === "debugging") { delete answers["bug-hunt"]; update({ stage: "bug-hunt", debugging: 0, answers }); }
    if (weakest === "explanation") { caseFile.explanation.forEach((slot) => delete answers[`explanation-${slot.id}`]); update({ stage: "debrief", explanation: 0, answers }); }
  };

  const result = useMemo(() => ({ recognition: session.recognition, predictions: session.predictions, debugging: session.debugging, explanation: session.explanation }), [session]);
  const total = Object.values(result).reduce((a, b) => a + b, 0);
  const awardedProgress = session.stage === "results" ? readProgress() : undefined;
  const awardedXp = (awardedProgress?.results[caseFile.id]?.total ?? total) + (awardedProgress?.code[caseFile.id]?.masteryBonus ?? 0);
  const promotion = awardedProgress?.code[caseFile.id]?.promotion;
  const weakest = (Object.keys(caseScore) as (keyof typeof caseScore)[]).sort((a, b) => result[a] / caseScore[a].max - result[b] / caseScore[b].max)[0];
  const nextCase = detectiveCases[detectiveCases.findIndex((item) => item.id === caseFile.id) + 1];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable='true'], button, a") || session.stage === "coding") return;
      const optionSets = session.stage === "strategy"
        ? caseFile.suspects
        : session.stage === "simulation"
          ? currentCheckpoint?.options
          : session.stage === "bug-hunt"
            ? caseFile.misconception.options
            : undefined;
      const number = Number(event.key);
      if (optionSets && number >= 1 && number <= optionSets.length) {
        event.preventDefault();
        setSelection(optionSets[number - 1].id);
        return;
      }
      if (event.key !== "Enter") return;
      if (session.stage === "briefing") update({ stage: "strategy" });
      else if (session.stage === "strategy") {
        if (session.answers.suspect) update({ stage: "simulation", checkpointIndex: 0 });
        else submitSuspect();
      }
      else if (session.stage === "simulation") {
        if (session.answers[currentCheckpoint.id]) {
          if (session.checkpointIndex < caseFile.checkpoints.length - 1) update({ checkpointIndex: session.checkpointIndex + 1 });
          else update({ stage: "bug-hunt" });
        } else submitCheckpoint();
      } else if (session.stage === "bug-hunt") {
        if (session.answers["bug-hunt"]) update({ stage: "debrief" });
        else submitBug();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!ready) return <div className="min-h-dvh bg-background" />;

  return <div className="min-h-dvh bg-background">
    <header className="mission-hud sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-3 px-4 py-2 sm:px-6"><Link to="/" className="case-stamp" aria-label="Back to PatternViz Arena">PV</Link><div className="min-w-0"><p className="truncate text-sm font-semibold">{caseFile.title}</p><p className="text-xs text-muted-foreground">Mission {caseFile.caseNumber}</p></div><div className="ml-auto hidden items-center gap-5 text-xs sm:flex"><span><b className="font-mono text-foreground">{total}</b> theory XP</span><span><b className="font-mono text-foreground">{session.usedClues.length}</b> hints</span><span className="hidden text-muted-foreground lg:block">{session.stage === "coding" ? "R samples · Ctrl/⌘ Enter submit" : "1–4 select · Enter confirm"}</span></div><div className="ml-auto flex items-center gap-1 sm:ml-0"><SoundToggle/><ThemeToggle /></div></div>
      <nav aria-label="Mission progress" className="border-t"><div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6"><p className="text-xs font-medium text-muted-foreground">Round {stageIndex + 1} of {stages.length}<span className="hidden sm:inline"> · {stageLabels[stageIndex]}</span></p><ol className="hidden items-center sm:flex">{stageLabels.map((label, index) => <li key={label} aria-current={index === stageIndex ? "step" : undefined} className={cn("case-stage", index === stageIndex && "case-stage-active", index < stageIndex && "case-stage-done")}><span>{index < stageIndex ? "✓" : index + 1}</span><span className="sr-only">{label}</span></li>)}</ol><div className="ml-4 h-1.5 w-28 overflow-hidden rounded-full bg-muted sm:hidden"><div className="h-full bg-primary transition-[width]" style={{ width: `${((stageIndex + 1) / stages.length) * 100}%` }} /></div></div></nav>
    </header>

    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {session.stage === "briefing" && <section className="case-sheet">
        <div className="case-sheet-heading"><div><p className="case-kicker">Mission {caseFile.caseNumber} · Briefing</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{caseFile.title}</h1><p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{caseFile.brief}</p></div></div>
        <div className="mt-10 grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">{caseFile.evidence.map((item) => <div className="bg-card p-4" key={item.label}><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{item.label}</p><p className="mt-2 overflow-x-auto font-mono text-sm font-semibold">{item.value}</p></div>)}</div>
        <div className="mt-8 grid gap-8 md:grid-cols-2"><div><h2 className="case-section-title">Objective</h2><p className="mt-3 text-sm leading-6">{caseFile.objective}</p></div><div><h2 className="case-section-title">Useful observations</h2><ul className="mt-3 space-y-2 text-sm leading-6">{caseFile.observations.map((entry) => <li key={entry} className="flex gap-2"><span className="text-primary">—</span>{entry}</li>)}</ul></div></div>
        <div className="mt-10 flex justify-end"><Button size="lg" onClick={() => update({ stage: "strategy" })}>Enter strategy round →</Button></div>
      </section>}

      {session.stage === "strategy" && <section className="mx-auto max-w-3xl"><p className="case-kicker">Strategy · 25 XP</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance">Which loadout fits the mission?</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Compare each approach against the constraints. A hint reduces the available score.</p>
        <div className="mt-8 space-y-3">{caseFile.suspects.map((item) => { const chosen = (session.answers.suspect ?? selection) === item.id; const isRevealed = Boolean(session.answers.suspect); return <button key={item.id} disabled={isRevealed} onClick={() => setSelection(item.id)} className={cn("case-suspect", chosen && "case-suspect-selected", isRevealed && item.id === caseFile.correctSuspectId && "case-suspect-correct")}><div className="flex items-start justify-between gap-4"><h2 className="font-semibold">{item.label}</h2><span className="case-radio">{chosen ? "●" : "○"}</span></div>{item.supportingClue && <p className="mt-3 text-xs leading-5 text-emerald-700 dark:text-emerald-400">Supports: {item.supportingClue}</p>}{item.conflictingClue && <p className="mt-2 text-xs leading-5 text-primary">Conflict: {item.conflictingClue}</p>}</button>; })}</div>
        <CluePanel clues={caseFile.suspectClues} used={session.usedClues} onReveal={revealClue}/>
        {attemptFeedback && !session.answers.suspect && <Feedback option={caseFile.suspects.find((item) => item.id === attemptFeedback)} correct={false}/>} {session.answers.suspect && <Feedback option={caseFile.suspects.find((item) => item.id === session.answers.suspect)} correct/>}<div className="mt-8 flex justify-end">{session.answers.suspect ? <Button size="lg" onClick={() => update({ stage: "simulation", checkpointIndex: 0 })}>Start simulation →</Button> : <Button size="lg" disabled={!selection} onClick={submitSuspect}>{attemptFeedback ? "Try another approach" : "Lock strategy"}</Button>}</div>
      </section>}

      {session.stage === "simulation" && (() => {
        const answer = session.answers[currentCheckpoint.id]; const pinAnswer = session.pins[currentCheckpoint.id]; const targetIndex = example.steps.findIndex((step) => step.id === currentCheckpoint.stepId); const shownIndex = answer ? targetIndex : Math.max(0, targetIndex - 1); const selectedOption = currentCheckpoint.options.find((item) => item.id === answer);
        return <section><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="case-kicker">Simulation {session.checkpointIndex + 1} of {caseFile.checkpoints.length} · 35 XP total</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance">Predict before the simulator advances.</h1></div><span className="case-status">Step {currentCheckpoint.stepId}</span></div>
          <div className="mt-7 grid overflow-hidden border lg:grid-cols-[1.25fr_0.75fr]"><div className="min-w-0 border-b lg:border-b-0 lg:border-r"><VisualizationArea step={example.steps[shownIndex]} patternType={caseFile.patternId}/><div className="border-t bg-card p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{answer ? "Revealed move" : "Current evidence"}</p><p className="mt-2 text-sm leading-6">{example.steps[shownIndex].description}</p></div></div>
          <div className="bg-card p-5 sm:p-7"><h2 className="text-xl font-semibold leading-7">{currentCheckpoint.prompt}</h2><div className="mt-5"><OptionList options={currentCheckpoint.options} value={answer ?? selection} onChange={setSelection} revealed={Boolean(answer)} correctId={currentCheckpoint.correctOptionId}/></div>
            <div className="mt-7 border-t pt-6"><p className="case-kicker text-primary">Pin the evidence</p><p className="mt-2 text-sm font-medium">{currentCheckpoint.evidencePin.prompt}</p><div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={currentCheckpoint.evidencePin.prompt}>{currentCheckpoint.evidencePin.options.map((item) => <button role="radio" aria-checked={(pinAnswer ?? pin) === item.id} key={item.id} disabled={Boolean(answer)} onClick={() => setPin(item.id)} className={cn("case-pin", (pinAnswer ?? pin) === item.id && "case-pin-selected", Boolean(answer) && item.id === currentCheckpoint.evidencePin.correctOptionId && "case-pin-correct")}>{item.label}</button>)}</div></div>
            {!answer && <CluePanel clues={currentCheckpoint.clues} used={session.usedClues} onReveal={revealClue}/>} {attemptFeedback && !answer && (attemptFeedback === currentCheckpoint.correctOptionId ? <div role="status" className="mt-5 rounded-lg border border-primary/40 bg-primary/7 p-4 text-sm leading-6"><strong>The move holds, but the pin does not prove it. </strong>Use the visible value, boundary, map entry, or stack item that directly licenses the move.</div> : <Feedback option={currentCheckpoint.options.find((item) => item.id === attemptFeedback)} correct={false}/>)} {answer && <><Feedback option={selectedOption} correct/><p className="mt-3 text-xs text-signal-green">{currentCheckpoint.evidencePin.success}</p></>}
            <div className="mt-7 flex justify-end">{answer ? <Button onClick={() => session.checkpointIndex < caseFile.checkpoints.length - 1 ? update({ checkpointIndex: session.checkpointIndex + 1 }) : update({ stage: "bug-hunt" })}>{session.checkpointIndex < caseFile.checkpoints.length - 1 ? "Next checkpoint →" : "Check the bug →"}</Button> : <Button disabled={!selection || !pin} onClick={submitCheckpoint}>Confirm prediction</Button>}</div>
          </div></div></section>;
      })()}

      {session.stage === "bug-hunt" && <section className="mx-auto max-w-3xl"><p className="case-kicker">Bug hunt · 20 XP</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Catch the believable mistake.</h1><div className="mt-7 rounded-lg border bg-muted/40 p-5"><p className="text-xs font-semibold text-primary">Review the implementation</p><p className="mt-2 text-sm leading-6">{caseFile.misconception.scenario}</p></div><h2 className="mt-7 text-xl font-semibold">{caseFile.misconception.prompt}</h2><div className="mt-5"><OptionList options={caseFile.misconception.options} value={session.answers["bug-hunt"] ?? selection} onChange={setSelection} revealed={Boolean(session.answers["bug-hunt"])} correctId={caseFile.misconception.correctOptionId}/></div>{!session.answers["bug-hunt"] && <CluePanel clues={caseFile.misconception.clues} used={session.usedClues} onReveal={revealClue}/>} {attemptFeedback && !session.answers["bug-hunt"] && <Feedback option={caseFile.misconception.options.find((item) => item.id === attemptFeedback)} correct={false}/>} {session.answers["bug-hunt"] && <Feedback option={caseFile.misconception.options.find((item) => item.id === session.answers["bug-hunt"])} correct/>}<div className="mt-8 flex justify-end">{session.answers["bug-hunt"] ? <Button size="lg" onClick={() => update({ stage: "debrief" })}>Build debrief →</Button> : <Button size="lg" disabled={!selection} onClick={submitBug}>Confirm finding</Button>}</div></section>}

      {session.stage === "debrief" && <section className="mx-auto max-w-4xl"><p className="case-kicker">Debrief · 20 XP</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance">Build the explanation you could say aloud.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Choose one fragment for each part. Clear theory to unlock the code arena.</p><div className="mt-8 grid gap-4">{caseFile.explanation.map((slot) => <div key={slot.id} className="rounded-lg border bg-card p-5 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6"><div><p className="case-kicker">{slot.label}</p><p className="mt-2 text-sm font-medium">{slot.prompt}</p></div><div className="mt-4 sm:mt-0"><OptionList options={slot.options} value={session.answers[`explanation-${slot.id}`]} onChange={(id) => update({ answers: { ...session.answers, [`explanation-${slot.id}`]: id } })} correctId={slot.correctOptionId}/></div></div>)}</div><div className="mt-8 flex justify-end"><Button size="lg" onClick={clearTheory} disabled={caseFile.explanation.some((slot) => !session.answers[`explanation-${slot.id}`])}>Clear theory · enter code arena</Button></div></section>}

      {session.stage === "coding" && <Suspense fallback={<div className="arena-loading"><span>Loading code arena…</span></div>}><CodeArena caseId={caseFile.id} challenge={caseFile.codingChallenge} onMastered={() => update({ stage: "results" })} /></Suspense>}

      {session.stage === "results" && <section className="mastery-unlock mx-auto max-w-5xl"><div className="grid gap-8 border-b pb-8 md:grid-cols-[1fr_auto] md:items-end"><div><p className="case-kicker">Mission {caseFile.caseNumber} mastered</p><h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Protocol verified.</h1><p className="mt-4 text-muted-foreground">Theory cleared, code survived, mastery core secured.</p>{promotion && <p className="mt-4 inline-flex rounded-full bg-primary/12 px-3 py-1 font-mono text-xs font-bold text-primary">PROMOTED TO {promotion.rank.toUpperCase()}</p>}</div><div className="case-score case-score-mastered"><strong><XpCounter value={awardedXp}/></strong><span>BEST XP</span></div></div>
        <div className="mt-8 grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">{(Object.entries(caseScore) as [keyof typeof caseScore, (typeof caseScore)[keyof typeof caseScore]][]).map(([key,score]) => <div className="bg-card p-5" key={key}><p className="text-xs text-muted-foreground">{score.label}</p><p className="mt-2 font-mono text-2xl font-semibold">{result[key]}<span className="text-sm text-muted-foreground">/{score.max}</span></p><div className="mt-3 h-1 bg-muted"><div className="h-full bg-primary" style={{width:`${result[key]/score.max*100}%`}}/></div></div>)}</div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]"><div className="rounded-lg border bg-card p-6"><p className="case-kicker">Recommended next move</p><h2 className="mt-3 text-xl font-semibold">{total >= 85 ? (nextCase ? `Attempt ${nextCase.title}` : "Replay a mastered mission") : weakest === "predictions" ? "Replay the simulation rounds" : weakest === "recognition" ? "Retry strategy recognition" : `Retry the ${weakest.replace("debugging", "bug hunt")} stage`}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{session.usedClues.length ? `${session.usedClues.length} hint${session.usedClues.length === 1 ? " was" : "s were"} used. A clean retry can raise your best score.` : "You mastered this mission without a hint."}</p><div className="mt-6 flex flex-wrap gap-2">{total < 85 && <Button onClick={retryWeakStage}>Retry weak stage</Button>}{nextCase && <Button variant="outline" render={<Link to={`/cases/${nextCase.id}`} />} nativeButton={false}>Next mission</Button>}<Button variant="ghost" onClick={resetCase}>Restart mission</Button><Button variant="ghost" render={<Link to="/" />} nativeButton={false}>Arena home</Button></div></div>
          <div className="overflow-hidden rounded-lg border bg-[#111820] text-slate-100"><div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><span className="text-xs font-medium text-slate-300">Solution · JavaScript</span><span className="text-xs text-emerald-400">Verified</span></div><pre className="overflow-x-auto p-5 text-xs leading-6"><code>{example.code}</code></pre></div></div>
      </section>}
    </main>
  </div>;
}
