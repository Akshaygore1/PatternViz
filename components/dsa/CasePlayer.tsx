
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import type { Case, CaseOption, Clue } from "@/lib/case-types";
import { getCaseExample, detectiveCases, caseScore } from "@/lib/cases";
import { markTrainingDay, newSession, readProgress, recordCaseResult, writeProgress, type CaseSession } from "@/lib/case-storage";
import { ensureDailyWorkout, localDateKey } from "@/lib/league";
import { VisualizationArea } from "./VisualizationArea";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const stages = ["evidence", "suspect", "investigation", "bug-hunt", "explanation", "result"] as const;
const stageLabels = ["Problem setup", "Choose strategy", "Prediction rounds", "Debug round", "Explain", "Result"];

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
  return <div className="mt-5 border-l-2 border-amber-500/70 pl-4">
    {visible.map((clue) => <p key={clue.id} className="mb-2 text-sm leading-6 text-muted-foreground"><span className="font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400">Hint −{clue.cost}</span><br/>{clue.text}</p>)}
    {next && <Button variant="ghost" className="-ml-2 text-amber-700 dark:text-amber-400" onClick={() => onReveal(next)}>Use hint (−{next.cost})</Button>}
  </div>;
}

function Feedback({ option, correct }: { option?: CaseOption; correct: boolean }) {
  if (!option) return null;
  return <div role="status" className={cn("mt-5 border-l-2 p-4 text-sm leading-6", correct ? "border-emerald-600 bg-emerald-500/8" : "border-primary bg-primary/7")}><strong>{correct ? "That move holds. " : "That move breaks the solution. "}</strong>{option.feedback}</div>;
}

export function CasePlayer({ caseFile }: { caseFile: Case }) {
  const { example } = getCaseExample(caseFile);
  const [session, setSession] = useState<CaseSession>(newSession);
  const [ready, setReady] = useState(false);
  const [selection, setSelection] = useState<string>();
  const [pin, setPin] = useState<string>();
  const [attemptFeedback, setAttemptFeedback] = useState<string>();

  useEffect(() => {
    const saved = readProgress().sessions[caseFile.id];
    // Browser storage is intentionally loaded after hydration.
    setSession(saved ?? newSession());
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

  const closeCase = () => {
    const chosen = caseFile.explanation.map((slot) => session.answers[`explanation-${slot.id}`]);
    if (chosen.some((value) => !value)) return;
    const explanation = caseFile.explanation.reduce((sum, slot, i) => sum + (chosen[i] === slot.correctOptionId ? slot.points : 0), 0);
    const next = { ...session, explanation, stage: "result" as const };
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
    if (weakest === "recognition") { delete answers.suspect; update({ stage: "suspect", recognition: 0, answers }); }
    if (weakest === "predictions") { caseFile.checkpoints.forEach((checkpoint) => { delete answers[checkpoint.id]; delete pins[checkpoint.id]; }); update({ stage: "investigation", checkpointIndex: 0, predictions: 0, answers, pins }); }
    if (weakest === "debugging") { delete answers["bug-hunt"]; update({ stage: "bug-hunt", debugging: 0, answers }); }
    if (weakest === "explanation") { caseFile.explanation.forEach((slot) => delete answers[`explanation-${slot.id}`]); update({ stage: "explanation", explanation: 0, answers }); }
  };

  const result = useMemo(() => ({ recognition: session.recognition, predictions: session.predictions, debugging: session.debugging, explanation: session.explanation }), [session]);
  const total = Object.values(result).reduce((a, b) => a + b, 0);
  const weakest = (Object.keys(caseScore) as (keyof typeof caseScore)[]).sort((a, b) => result[a] / caseScore[a].max - result[b] / caseScore[b].max)[0];
  const nextCase = detectiveCases[detectiveCases.findIndex((item) => item.id === caseFile.id) + 1];

  if (!ready) return <div className="min-h-dvh bg-background" />;

  return <div className="min-h-dvh bg-background">
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6"><Link to="/" className="case-stamp" aria-label="Back to Algorithm League">PV</Link><div className="min-w-0"><p className="truncate text-sm font-semibold">{caseFile.title}</p><p className="text-xs text-muted-foreground">Match {caseFile.caseNumber}</p></div><div className="ml-auto"><ThemeToggle /></div></div>
      <nav aria-label="Match progress" className="border-t"><div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6"><p className="text-xs font-medium text-muted-foreground">Round {stageIndex + 1} of {stages.length}<span className="hidden sm:inline"> · {stageLabels[stageIndex]}</span></p><ol className="hidden items-center sm:flex">{stageLabels.map((label, index) => <li key={label} aria-current={index === stageIndex ? "step" : undefined} className={cn("case-stage", index === stageIndex && "case-stage-active", index < stageIndex && "case-stage-done")}><span>{index < stageIndex ? "✓" : index + 1}</span><span className="sr-only">{label}</span></li>)}</ol><div className="ml-4 h-1.5 w-28 overflow-hidden rounded-full bg-muted sm:hidden"><div className="h-full bg-primary transition-[width]" style={{ width: `${((stageIndex + 1) / stages.length) * 100}%` }} /></div></div></nav>
    </header>

    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {session.stage === "evidence" && <section className="case-sheet">
        <div className="case-sheet-heading"><div><p className="case-kicker">Match {caseFile.caseNumber} · Problem setup</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{caseFile.title}</h1><p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{caseFile.brief}</p></div></div>
        <div className="mt-10 grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">{caseFile.evidence.map((item) => <div className="bg-card p-4" key={item.label}><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{item.label}</p><p className="mt-2 overflow-x-auto font-mono text-sm font-semibold">{item.value}</p></div>)}</div>
        <div className="mt-8 grid gap-8 md:grid-cols-2"><div><h2 className="case-section-title">Objective</h2><p className="mt-3 text-sm leading-6">{caseFile.objective}</p></div><div><h2 className="case-section-title">Useful observations</h2><ul className="mt-3 space-y-2 text-sm leading-6">{caseFile.observations.map((entry) => <li key={entry} className="flex gap-2"><span className="text-primary">—</span>{entry}</li>)}</ul></div></div>
        <div className="mt-10 flex justify-end"><Button size="lg" onClick={() => update({ stage: "suspect" })}>Choose an approach →</Button></div>
      </section>}

      {session.stage === "suspect" && <section className="mx-auto max-w-3xl"><p className="case-kicker">Pattern recognition · 25 points</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance">Which strategy fits the problem?</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Compare each approach against the constraints. A hint reduces the available score.</p>
        <div className="mt-8 space-y-3">{caseFile.suspects.map((item) => { const chosen = (session.answers.suspect ?? selection) === item.id; const isRevealed = Boolean(session.answers.suspect); return <button key={item.id} disabled={isRevealed} onClick={() => setSelection(item.id)} className={cn("case-suspect", chosen && "case-suspect-selected", isRevealed && item.id === caseFile.correctSuspectId && "case-suspect-correct")}><div className="flex items-start justify-between gap-4"><h2 className="font-semibold">{item.label}</h2><span className="case-radio">{chosen ? "●" : "○"}</span></div>{item.supportingClue && <p className="mt-3 text-xs leading-5 text-emerald-700 dark:text-emerald-400">Supports: {item.supportingClue}</p>}{item.conflictingClue && <p className="mt-2 text-xs leading-5 text-primary">Conflict: {item.conflictingClue}</p>}</button>; })}</div>
        <CluePanel clues={caseFile.suspectClues} used={session.usedClues} onReveal={revealClue}/>
        {attemptFeedback && !session.answers.suspect && <Feedback option={caseFile.suspects.find((item) => item.id === attemptFeedback)} correct={false}/>} {session.answers.suspect && <Feedback option={caseFile.suspects.find((item) => item.id === session.answers.suspect)} correct/>}<div className="mt-8 flex justify-end">{session.answers.suspect ? <Button size="lg" onClick={() => update({ stage: "investigation", checkpointIndex: 0 })}>Start prediction rounds →</Button> : <Button size="lg" disabled={!selection} onClick={submitSuspect}>{attemptFeedback ? "Try another approach" : "Confirm approach"}</Button>}</div>
      </section>}

      {session.stage === "investigation" && (() => {
        const answer = session.answers[currentCheckpoint.id]; const pinAnswer = session.pins[currentCheckpoint.id]; const targetIndex = example.steps.findIndex((step) => step.id === currentCheckpoint.stepId); const shownIndex = answer ? targetIndex : Math.max(0, targetIndex - 1); const selectedOption = currentCheckpoint.options.find((item) => item.id === answer);
        return <section><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="case-kicker">Checkpoint {session.checkpointIndex + 1} of {caseFile.checkpoints.length} · 35 points total</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance">Predict before the visualization advances.</h1></div><span className="case-status">Step {currentCheckpoint.stepId}</span></div>
          <div className="mt-7 grid overflow-hidden border lg:grid-cols-[1.25fr_0.75fr]"><div className="min-w-0 border-b lg:border-b-0 lg:border-r"><VisualizationArea step={example.steps[shownIndex]} patternType={caseFile.patternId}/><div className="border-t bg-card p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{answer ? "Revealed move" : "Current evidence"}</p><p className="mt-2 text-sm leading-6">{example.steps[shownIndex].description}</p></div></div>
          <div className="bg-card p-5 sm:p-7"><h2 className="text-xl font-semibold leading-7">{currentCheckpoint.prompt}</h2><div className="mt-5"><OptionList options={currentCheckpoint.options} value={answer ?? selection} onChange={setSelection} revealed={Boolean(answer)} correctId={currentCheckpoint.correctOptionId}/></div>
            <div className="mt-7 border-t pt-6"><p className="case-kicker text-primary">Pin the evidence</p><p className="mt-2 text-sm font-medium">{currentCheckpoint.evidencePin.prompt}</p><div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={currentCheckpoint.evidencePin.prompt}>{currentCheckpoint.evidencePin.options.map((item) => <button role="radio" aria-checked={(pinAnswer ?? pin) === item.id} key={item.id} disabled={Boolean(answer)} onClick={() => setPin(item.id)} className={cn("case-pin", (pinAnswer ?? pin) === item.id && "case-pin-selected", Boolean(answer) && item.id === currentCheckpoint.evidencePin.correctOptionId && "case-pin-correct")}>{item.label}</button>)}</div></div>
            {!answer && <CluePanel clues={currentCheckpoint.clues} used={session.usedClues} onReveal={revealClue}/>} {attemptFeedback && !answer && (attemptFeedback === currentCheckpoint.correctOptionId ? <div role="status" className="mt-5 border-l-2 border-primary bg-primary/7 p-4 text-sm leading-6"><strong>The move holds, but the pin does not prove it. </strong>Use the visible value, boundary, map entry, or stack item that directly licenses the move.</div> : <Feedback option={currentCheckpoint.options.find((item) => item.id === attemptFeedback)} correct={false}/>)} {answer && <><Feedback option={selectedOption} correct/><p className="mt-3 text-xs text-emerald-700 dark:text-emerald-400">{currentCheckpoint.evidencePin.success}</p></>}
            <div className="mt-7 flex justify-end">{answer ? <Button onClick={() => session.checkpointIndex < caseFile.checkpoints.length - 1 ? update({ checkpointIndex: session.checkpointIndex + 1 }) : update({ stage: "bug-hunt" })}>{session.checkpointIndex < caseFile.checkpoints.length - 1 ? "Next checkpoint →" : "Check the bug →"}</Button> : <Button disabled={!selection || !pin} onClick={submitCheckpoint}>Confirm prediction</Button>}</div>
          </div></div></section>;
      })()}

      {session.stage === "bug-hunt" && <section className="mx-auto max-w-3xl"><p className="case-kicker">Bug hunt · 20 points</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Catch the believable mistake.</h1><div className="mt-7 rounded-lg border bg-muted/40 p-5"><p className="text-xs font-semibold text-primary">Review the implementation</p><p className="mt-2 text-sm leading-6">{caseFile.misconception.scenario}</p></div><h2 className="mt-7 text-xl font-semibold">{caseFile.misconception.prompt}</h2><div className="mt-5"><OptionList options={caseFile.misconception.options} value={session.answers["bug-hunt"] ?? selection} onChange={setSelection} revealed={Boolean(session.answers["bug-hunt"])} correctId={caseFile.misconception.correctOptionId}/></div>{!session.answers["bug-hunt"] && <CluePanel clues={caseFile.misconception.clues} used={session.usedClues} onReveal={revealClue}/>} {attemptFeedback && !session.answers["bug-hunt"] && <Feedback option={caseFile.misconception.options.find((item) => item.id === attemptFeedback)} correct={false}/>} {session.answers["bug-hunt"] && <Feedback option={caseFile.misconception.options.find((item) => item.id === session.answers["bug-hunt"])} correct/>}<div className="mt-8 flex justify-end">{session.answers["bug-hunt"] ? <Button size="lg" onClick={() => update({ stage: "explanation" })}>Build explanation →</Button> : <Button size="lg" disabled={!selection} onClick={submitBug}>Confirm finding</Button>}</div></section>}

      {session.stage === "explanation" && <section className="mx-auto max-w-4xl"><p className="case-kicker">Final explanation · 20 points</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance">Build the explanation you could say aloud.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Choose one fragment for each part. The complete code is revealed after you finish.</p><div className="mt-8 grid gap-4">{caseFile.explanation.map((slot) => <div key={slot.id} className="rounded-lg border bg-card p-5 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6"><div><p className="case-kicker">{slot.label}</p><p className="mt-2 text-sm font-medium">{slot.prompt}</p></div><div className="mt-4 sm:mt-0"><OptionList options={slot.options} value={session.answers[`explanation-${slot.id}`]} onChange={(id) => update({ answers: { ...session.answers, [`explanation-${slot.id}`]: id } })} correctId={slot.correctOptionId}/></div></div>)}</div><div className="mt-8 flex justify-end"><Button size="lg" onClick={closeCase} disabled={caseFile.explanation.some((slot) => !session.answers[`explanation-${slot.id}`])}>Finish case</Button></div></section>}

      {session.stage === "result" && <section className="mx-auto max-w-5xl"><div className="grid gap-8 border-b pb-8 md:grid-cols-[1fr_auto] md:items-end"><div><p className="case-kicker">Match {caseFile.caseNumber} complete</p><h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Match complete.</h1><p className="mt-4 text-muted-foreground">See what clicked, then train the skill that needs another pass.</p></div><div className="case-score"><strong>{total}</strong><span>/100</span></div></div>
        <div className="mt-8 grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">{(Object.entries(caseScore) as [keyof typeof caseScore, (typeof caseScore)[keyof typeof caseScore]][]).map(([key,score]) => <div className="bg-card p-5" key={key}><p className="text-xs text-muted-foreground">{score.label}</p><p className="mt-2 font-mono text-2xl font-semibold">{result[key]}<span className="text-sm text-muted-foreground">/{score.max}</span></p><div className="mt-3 h-1 bg-muted"><div className="h-full bg-primary" style={{width:`${result[key]/score.max*100}%`}}/></div></div>)}</div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]"><div className="rounded-lg border bg-card p-6"><p className="case-kicker">Recommended next move</p><h2 className="mt-3 text-xl font-semibold">{total >= 85 ? (nextCase ? `Attempt ${nextCase.title}` : "Replay a completed match") : weakest === "predictions" ? "Replay the prediction rounds" : weakest === "recognition" ? "Retry pattern recognition" : `Retry the ${weakest.replace("debugging", "debug round")} stage`}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{session.usedClues.length ? `${session.usedClues.length} hint${session.usedClues.length === 1 ? " was" : "s were"} used. A clean retry can raise your best score.` : "You completed this match without a hint."}</p><div className="mt-6 flex flex-wrap gap-2">{total < 85 && <Button onClick={retryWeakStage}>Retry weak stage</Button>}{nextCase && <Button variant="outline" render={<Link to={`/cases/${nextCase.id}`} />} nativeButton={false}>Next match</Button>}<Button variant="ghost" onClick={resetCase}>Restart match</Button><Button variant="ghost" render={<Link to="/" />} nativeButton={false}>League home</Button></div></div>
          <div className="overflow-hidden rounded-lg border bg-[#111820] text-slate-100"><div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><span className="text-xs font-medium text-slate-300">Solution · JavaScript</span><span className="text-xs text-emerald-400">Verified</span></div><pre className="overflow-x-auto p-5 text-xs leading-6"><code>{example.code}</code></pre></div></div>
      </section>}
    </main>
  </div>;
}
