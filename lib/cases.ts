import type { Pattern } from "./patterns";
import type { ArenaCase, Case } from "./case-types";
import { codingChallenges } from "./coding-challenges";
import { hashingPattern } from "./patterns/hashing";
import { twoPointersPattern } from "./patterns/twoPointers";
import { slidingWindowPattern } from "./patterns/slidingWindow";
import { stackPattern } from "./patterns/stack";
import { binarySearchPattern } from "./patterns/binarySearch";
import { hashingCases } from "./cases/hashing";
import { twoPointersCases } from "./cases/two-pointers";
import { slidingWindowCases } from "./cases/sliding-window";
import { stackCases } from "./cases/stack";
import { binarySearchCases } from "./cases/binary-search";

const patternCaseCatalogs: Case[] = [
  ...hashingCases,
  ...twoPointersCases,
  ...slidingWindowCases,
  ...stackCases,
  ...binarySearchCases,
];

export const detectiveCases: ArenaCase[] = patternCaseCatalogs
  .sort((left, right) => left.caseNumber.localeCompare(right.caseNumber))
  .map((item) => {
    const codingChallenge = codingChallenges[item.id];
    if (!codingChallenge) throw new Error(`Case ${item.id} does not have a coding challenge`);
    return { ...item, codingChallenge };
  });
export const challenges = detectiveCases;

export const casePatterns: Pattern[] = [hashingPattern, twoPointersPattern, slidingWindowPattern, stackPattern, binarySearchPattern];

export const caseScore = {
  recognition: { label: "Pattern recognition", max: 25 },
  predictions: { label: "Step predictions", max: 35 },
  debugging: { label: "Bug detection", max: 20 },
  explanation: { label: "Final explanation", max: 20 },
} as const;

export function getCaseFile(id: string) { return detectiveCases.find((item) => item.id === id); }
export function getCaseExample(item: Case) {
  const pattern = casePatterns.find((entry) => entry.id === item.patternId);
  if (!pattern) throw new Error(`Case ${item.id} references missing pattern ${item.patternId}`);
  const example = pattern.examples.find((entry) => entry.id === item.exampleId);
  if (!example) throw new Error(`Case ${item.id} references missing example ${item.exampleId}`);
  return { pattern, example };
}

export function validateCaseCatalog(items: Case[]) {
  const errors: string[] = [];
  const caseIds = new Set<string>();
  const caseNumbers = new Set<string>();

  for (const [index, item] of items.entries()) {
    const expectedCaseNumber = String(index + 1).padStart(3, "0");
    if (caseIds.has(item.id)) errors.push(`Duplicate case id ${item.id}`);
    if (caseNumbers.has(item.caseNumber)) errors.push(`Duplicate case number ${item.caseNumber}`);
    if (item.caseNumber !== expectedCaseNumber) errors.push(`Expected case number ${expectedCaseNumber}, received ${item.caseNumber}`);
    caseIds.add(item.id);
    caseNumbers.add(item.caseNumber);

    const pattern = casePatterns.find((entry) => entry.id === item.patternId);
    const example = pattern?.examples.find((entry) => entry.id === item.exampleId);
    if (!pattern) errors.push(`Case ${item.id} references missing pattern ${item.patternId}`);
    if (!example) {
      errors.push(`Case ${item.id} references missing example ${item.exampleId}`);
      continue;
    }
    if (!example.code) errors.push(`Case ${item.id} does not have a verified solution`);
    if (!item.codingChallenge) errors.push(`Case ${item.id} does not have a coding challenge`);
    if (item.codingChallenge) {
      const sampleCount = item.codingChallenge.tests.filter((test) => test.visibility === "sample").length;
      const lockedCount = item.codingChallenge.tests.filter((test) => test.visibility === "locked").length;
      if (sampleCount < 2) errors.push(`Case ${item.id} needs at least two sample coding tests`);
      if (lockedCount < 3) errors.push(`Case ${item.id} needs at least three locked coding tests`);
    }
    const finalResult = example.steps.at(-1)?.state.result;
    if (finalResult !== undefined && JSON.stringify(finalResult) !== JSON.stringify(example.output)) errors.push(`Case ${item.id} has inconsistent example output and final visualization result`);
    if (!item.suspects.some((option) => option.id === item.correctSuspectId)) errors.push(`Case ${item.id} has an invalid correct suspect`);
    if (!item.misconception.options.some((option) => option.id === item.misconception.correctOptionId)) errors.push(`Case ${item.id} has an invalid misconception answer`);
    if (item.checkpoints.length === 0) errors.push(`Case ${item.id} does not have a prediction checkpoint`);
    for (const checkpoint of item.checkpoints) {
      if (!example.steps.some((step) => step.id === checkpoint.stepId)) errors.push(`Checkpoint ${checkpoint.id} references missing step ${checkpoint.stepId}`);
      if (!checkpoint.options.some((entry) => entry.id === checkpoint.correctOptionId)) errors.push(`Checkpoint ${checkpoint.id} has an invalid correct option`);
      if (!checkpoint.evidencePin.options.some((entry) => entry.id === checkpoint.evidencePin.correctOptionId)) errors.push(`Checkpoint ${checkpoint.id} has an invalid evidence pin`);
    }
    for (const slot of item.explanation) {
      if (!slot.options.some((option) => option.id === slot.correctOptionId)) errors.push(`Explanation ${item.id}/${slot.id} has an invalid correct option`);
    }
  }

  return errors;
}

const catalogErrors = validateCaseCatalog(detectiveCases);
if (catalogErrors.length > 0) throw new Error(`Invalid Detective Case catalog:\n${catalogErrors.join("\n")}`);
