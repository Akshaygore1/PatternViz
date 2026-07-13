import type { PatternId } from "./patterns";

export type CaseStage = "briefing" | "strategy" | "simulation" | "bug-hunt" | "debrief" | "coding" | "results";
export type MissionStatus = "not-started" | "theory-in-progress" | "theory-cleared" | "coding-in-progress" | "mastered";
export type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };
export type TestVisibility = "sample" | "locked";
export type TestComparison = "exact" | "unordered" | "numeric";
export interface CodingOperation { method: string; args: JsonValue[]; }
export interface CodingTest {
  id: string;
  label: string;
  visibility: TestVisibility;
  args?: JsonValue[];
  constructorArgs?: JsonValue[];
  operations?: CodingOperation[];
  expected: JsonValue;
  comparison?: TestComparison;
}
export interface CodingChallenge {
  language: "javascript";
  runnerKind: "function" | "class";
  entryPoint: string;
  starterCode: string;
  tests: CodingTest[];
}
export interface CodeRunRequest {
  runId: string;
  source: string;
  challenge: CodingChallenge;
  mode: "run" | "submit";
}
export interface CodeTestResult {
  id: string;
  label: string;
  visibility: TestVisibility;
  status: "passed" | "failed" | "error";
  actual?: JsonValue;
  expected?: JsonValue;
  error?: string;
}
export interface CodeRunResult {
  runId: string;
  status: "complete" | "error" | "timeout";
  tests: CodeTestResult[];
  console: string[];
  durationMs: number;
  error?: string;
}
export interface Clue { id: string; text: string; cost: number; }
export interface CaseOption { id: string; label: string; feedback: string; supportingClue?: string; conflictingClue?: string; }
export interface EvidencePin { prompt: string; options: { id: string; label: string }[]; correctOptionId: string; success: string; }
export interface Checkpoint { id: string; stepId: number; prompt: string; options: CaseOption[]; correctOptionId: string; clues: Clue[]; evidencePin: EvidencePin; }
export interface Misconception { id: string; scenario: string; prompt: string; options: CaseOption[]; correctOptionId: string; clues: Clue[]; }
export interface ExplanationSlot { id: "pattern" | "invariant" | "complexity"; label: string; prompt: string; options: CaseOption[]; correctOptionId: string; points: number; }
export interface Case {
  id: string; caseNumber: string; patternId: PatternId; exampleId: string; title: string; brief: string; objective: string;
  evidence: { label: string; value: string }[]; observations: string[]; suspects: CaseOption[]; correctSuspectId: string;
  suspectClues: Clue[]; checkpoints: Checkpoint[]; misconception: Misconception; explanation: ExplanationSlot[];
  codingChallenge?: CodingChallenge;
}
export type ArenaCase = Case & { codingChallenge: CodingChallenge };
export interface CaseResult {
  caseId: string; completedAt: string; recognition: number; predictions: number; debugging: number; explanation: number; clueCount: number; total: number;
}
