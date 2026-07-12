import type { PatternId } from "./patterns";
import type { CaseResult, CaseStage } from "./case-types";

export const CASE_STORAGE_KEY = "patternviz.detective.v1";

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

export interface DetectiveProgress {
  sessions: Record<string, CaseSession>;
  results: Record<string, CaseResult>;
  weakPatterns: PatternId[];
}

export const emptyProgress: DetectiveProgress = { sessions: {}, results: {}, weakPatterns: [] };

export function newSession(): CaseSession {
  return { stage: "evidence", checkpointIndex: 0, recognition: 0, predictions: 0, debugging: 0, explanation: 0, usedClues: [], answers: {}, pins: {} };
}

export function readProgress(): DetectiveProgress {
  if (typeof window === "undefined") return emptyProgress;
  try {
    const value = JSON.parse(window.localStorage.getItem(CASE_STORAGE_KEY) ?? "null");
    return value && value.sessions && value.results ? { ...value, weakPatterns: value.weakPatterns ?? [] } : emptyProgress;
  } catch { return emptyProgress; }
}

export function writeProgress(progress: DetectiveProgress) {
  window.localStorage.setItem(CASE_STORAGE_KEY, JSON.stringify(progress));
}

export function recordCaseResult(progress: DetectiveProgress, result: CaseResult, patternId: PatternId, patternCaseIds: string[]) {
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
