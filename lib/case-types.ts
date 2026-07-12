import type { PatternId } from "./patterns";

export type CaseStage = "evidence" | "suspect" | "investigation" | "bug-hunt" | "explanation" | "result";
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
}
export interface CaseResult {
  caseId: string; completedAt: string; recognition: number; predictions: number; debugging: number; explanation: number; clueCount: number; total: number;
}
