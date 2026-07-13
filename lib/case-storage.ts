import type { PatternId } from "./patterns";
import type { CaseResult, CaseStage, CodeRunResult, MissionStatus } from "./case-types";

export const ARENA_STORAGE_KEY = "patternviz.arena.v2";
export const CASE_STORAGE_KEY = "patternviz.league.v1";
export const LEGACY_CASE_STORAGE_KEY = "patternviz.detective.v1";

export interface CaseSession {
  stage: CaseStage;
  checkpointIndex: number;
  recognition: number;
  predictions: number;
  debugging: number;
  explanation: number;
  usedClues: string[];
  answers: Record<string, string>;
  pins: Record<string, string>;
}

export interface CodeProgress {
  draft?: string;
  lastRunAt?: string;
  lastPassedTests?: number;
  lastTotalTests?: number;
  lastRun?: Omit<CodeRunResult, "runId"> & { mode: "run" | "submit"; completedAt: string };
  masteredAt?: string;
  masteryBonus: number;
  promotion?: { rank: string; awardedAt: string };
}

export interface ArenaProgress {
  version: 2;
  sessions: Record<string, CaseSession>;
  results: Record<string, CaseResult>;
  code: Record<string, CodeProgress>;
  weakPatterns: PatternId[];
  dailyWorkout?: { date: string; challengeIds: string[]; completedIds: string[] };
  trainingDays: string[];
  settings: { soundEnabled: boolean };
}

/** @deprecated Kept as a source-compatible alias for the existing league helpers. */
export type DetectiveProgress = ArenaProgress;

export function createEmptyProgress(): ArenaProgress {
  return {
    version: 2,
    sessions: {},
    results: {},
    code: {},
    weakPatterns: [],
    trainingDays: [],
    settings: { soundEnabled: false },
  };
}

export const emptyProgress: ArenaProgress = createEmptyProgress();

export function newSession(): CaseSession {
  return {
    stage: "briefing",
    checkpointIndex: 0,
    recognition: 0,
    predictions: 0,
    debugging: 0,
    explanation: 0,
    usedClues: [],
    answers: {},
    pins: {},
  };
}

function migrateStage(stage: unknown): CaseStage {
  const stages: Record<string, CaseStage> = {
    evidence: "briefing",
    suspect: "strategy",
    investigation: "simulation",
    "bug-hunt": "bug-hunt",
    explanation: "debrief",
    result: "coding",
    briefing: "briefing",
    strategy: "strategy",
    simulation: "simulation",
    debrief: "debrief",
    coding: "coding",
    results: "results",
  };
  return typeof stage === "string" ? stages[stage] ?? "briefing" : "briefing";
}

function migrateProgress(value: unknown): ArenaProgress {
  if (!value || typeof value !== "object") return createEmptyProgress();
  const saved = value as Partial<ArenaProgress> & {
    sessions?: Record<string, Partial<CaseSession>>;
  };
  const sessions = Object.fromEntries(
    Object.entries(saved.sessions ?? {}).map(([caseId, session]) => [
      caseId,
      { ...newSession(), ...session, stage: migrateStage(session.stage) },
    ]),
  );
  const code = Object.fromEntries(
    Object.entries(saved.code ?? {}).map(([caseId, entry]) => [
      caseId,
      { ...entry, masteryBonus: entry.masteredAt ? 25 : entry.masteryBonus ?? 0 },
    ]),
  );
  return {
    version: 2,
    sessions,
    results: saved.results ?? {},
    code,
    weakPatterns: saved.weakPatterns ?? [],
    dailyWorkout: saved.dailyWorkout,
    trainingDays: saved.trainingDays ?? [],
    settings: { soundEnabled: saved.settings?.soundEnabled ?? false },
  };
}

export function readProgress(): ArenaProgress {
  if (typeof window === "undefined") return createEmptyProgress();
  try {
    const saved =
      window.localStorage.getItem(ARENA_STORAGE_KEY) ??
      window.localStorage.getItem(CASE_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_CASE_STORAGE_KEY);
    return migrateProgress(JSON.parse(saved ?? "null"));
  } catch {
    return createEmptyProgress();
  }
}

export function writeProgress(progress: ArenaProgress) {
  window.localStorage.setItem(ARENA_STORAGE_KEY, JSON.stringify({ ...progress, version: 2 }));
}

export function markTrainingDay(progress: ArenaProgress, date: string) {
  if (!progress.trainingDays.includes(date)) progress.trainingDays.push(date);
}

export function recordCaseResult(
  progress: ArenaProgress,
  result: CaseResult,
  patternId: PatternId,
  patternCaseIds: string[],
) {
  const previousBest = progress.results[result.caseId];
  const bestResult = !previousBest || result.total >= previousBest.total ? result : previousBest;
  progress.results[result.caseId] = bestResult;

  const patternIsWeak = patternCaseIds.some((caseId) => {
    const completedCase = progress.results[caseId];
    return completedCase && completedCase.total < 80;
  });
  progress.weakPatterns = patternIsWeak
    ? [...new Set([...progress.weakPatterns, patternId])]
    : progress.weakPatterns.filter((weakPattern) => weakPattern !== patternId);

  return bestResult;
}

export function setCodeDraft(progress: ArenaProgress, caseId: string, draft: string) {
  progress.code[caseId] = {
    ...progress.code[caseId],
    masteryBonus: progress.code[caseId]?.masteryBonus ?? 0,
    draft,
  };
}

export function recordCodeRun(
  progress: ArenaProgress,
  caseId: string,
  run: { passed: boolean; passedTests: number; totalTests: number; mode?: "run" | "submit"; result?: CodeRunResult },
) {
  const previous = progress.code[caseId];
  const firstMastery = run.passed && !previous?.masteredAt;
  progress.code[caseId] = {
    ...previous,
    masteryBonus: firstMastery ? 25 : previous?.masteryBonus ?? 0,
    lastRunAt: new Date().toISOString(),
    lastPassedTests: run.passedTests,
    lastTotalTests: run.totalTests,
    lastRun: run.result ? {
      mode: run.mode ?? "submit",
      status: run.result.status,
      tests: run.result.tests,
      console: run.result.console,
      durationMs: run.result.durationMs,
      error: run.result.error,
      completedAt: new Date().toISOString(),
    } : previous?.lastRun,
    masteredAt: previous?.masteredAt ?? (run.passed ? new Date().toISOString() : undefined),
  };
  return progress.code[caseId];
}

export function getMissionStatus(progress: ArenaProgress, caseId: string): MissionStatus {
  if (progress.code[caseId]?.masteredAt && progress.results[caseId]) return "mastered";
  if (progress.code[caseId]?.lastRunAt && progress.results[caseId]) return "coding-in-progress";
  if (progress.results[caseId]) return "theory-cleared";
  const session = progress.sessions[caseId];
  if (session && session.stage !== "briefing" && session.stage !== "results") return "theory-in-progress";
  return "not-started";
}
