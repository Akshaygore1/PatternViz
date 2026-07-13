import { afterEach, describe, expect, test } from "bun:test";
import { ARENA_STORAGE_KEY, LEGACY_CASE_STORAGE_KEY, newSession, readProgress, recordCaseResult, writeProgress } from "./case-storage";
import { detectiveCases, getCaseExample, validateCaseCatalog } from "./cases";
import { buildDailyWorkout, getDivision, localDateKey } from "./league";

describe("Detective Case catalog", () => {
  test("contains 33 uniquely identified cases in consecutive order", () => {
    expect(detectiveCases).toHaveLength(33);
    expect(new Set(detectiveCases.map((caseFile) => caseFile.id)).size).toBe(33);
    expect(detectiveCases.map((caseFile) => caseFile.caseNumber)).toEqual(
      Array.from({ length: 33 }, (_, index) => String(index + 1).padStart(3, "0")),
    );
  });

  test("connects every learning interaction to valid content", () => {
    expect(validateCaseCatalog(detectiveCases)).toEqual([]);
  });

  test("keeps tricky case evidence aligned with the verified trace", () => {
    const rainWater = detectiveCases.find((caseFile) => caseFile.id === "trapping-rain-water")!;
    expect(rainWater.checkpoints[0].correctOptionId).toBe("right");

    const histogram = detectiveCases.find((caseFile) => caseFile.id === "largest-rectangle")!;
    const { example } = getCaseExample(histogram);
    expect(histogram.evidence.find((item) => item.label === "Output")?.value).toBe("10");
    expect(example.output).toBe(10);
    expect(example.steps.at(-1)?.state.result).toBe(10);
    expect(histogram.checkpoints.map((checkpoint) => checkpoint.correctOptionId)).toEqual(["pop6", "10"]);
  });

  test("ships runnable solutions for the cases with non-standard inputs", () => {
    const sudoku = getCaseExample(detectiveCases.find((caseFile) => caseFile.id === "valid-sudoku")!).example;
    const isValidSudoku = new Function(`${sudoku.code}; return isValidSudoku;`)() as (board: string[][]) => boolean;
    expect(isValidSudoku([["1", "2", "3", "4"], ["3", "4", "1", "2"], ["2", "1", "4", "3"], ["4", "3", "2", "1"]])).toBe(true);

    const timeMap = getCaseExample(detectiveCases.find((caseFile) => caseFile.id === "time-kv-store")!).example;
    const TimeMap = new Function(`${timeMap.code}; return TimeMap;`)() as new () => { set(key: string, value: string, timestamp: number): void; get(key: string, timestamp: number): string };
    const store = new TimeMap();
    store.set("foo", "bar", 1);
    store.set("foo", "bar2", 4);
    expect(store.get("foo", 3)).toBe("bar");

    const median = getCaseExample(detectiveCases.find((caseFile) => caseFile.id === "median-two-arrays")!).example;
    const findMedian = new Function(`${median.code}; return findMedian;`)() as (left: number[], right: number[]) => number;
    expect(findMedian([1, 2], [3, 4])).toBe(2.5);
  });
});

describe("Detective Case progress", () => {
  const values = new Map<string, string>();

  afterEach(() => {
    values.clear();
    Reflect.deleteProperty(globalThis, "window");
  });

  test("keeps sessions and results isolated by case id", () => {
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        localStorage: {
          getItem: (key: string) => values.get(key) ?? null,
          setItem: (key: string, value: string) => values.set(key, value),
        },
      },
    });

    const twoSum = { ...newSession(), stage: "simulation" as const, checkpointIndex: 1 };
    const palindrome = { ...newSession(), stage: "strategy" as const };
    writeProgress({
      version: 2,
      sessions: { "two-sum": twoSum, "valid-palindrome": palindrome },
      results: {},
      code: {},
      weakPatterns: [],
      trainingDays: [],
      settings: { soundEnabled: false },
    });

    const restored = readProgress();
    expect(restored.sessions["two-sum"]).toEqual(twoSum);
    expect(restored.sessions["valid-palindrome"]).toEqual(palindrome);
    expect(values.has(ARENA_STORAGE_KEY)).toBe(true);
  });

  test("keeps a weak pattern until all completed cases in that pattern are strong", () => {
    const completedAt = new Date(0).toISOString();
    const progress = {
      version: 2 as const,
      sessions: {},
      results: {
        "two-sum": { caseId: "two-sum", completedAt, recognition: 10, predictions: 20, debugging: 10, explanation: 10, clueCount: 2, total: 50 },
      },
      weakPatterns: ["hashing" as const],
      trainingDays: [],
      code: {},
      settings: { soundEnabled: false },
    };

    recordCaseResult(
      progress,
      { caseId: "contains-duplicate", completedAt, recognition: 25, predictions: 35, debugging: 20, explanation: 20, clueCount: 0, total: 100 },
      "hashing",
      ["two-sum", "contains-duplicate"],
    );
    expect(progress.weakPatterns).toContain("hashing");

    recordCaseResult(
      progress,
      { caseId: "two-sum", completedAt, recognition: 25, predictions: 35, debugging: 20, explanation: 20, clueCount: 0, total: 100 },
      "hashing",
      ["two-sum", "contains-duplicate"],
    );
    expect(progress.weakPatterns).not.toContain("hashing");
  });

  test("migrates legacy detective progress into arena storage", () => {
    Object.defineProperty(globalThis, "window", { configurable: true, value: { localStorage: { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value) } } });
    values.set(LEGACY_CASE_STORAGE_KEY, JSON.stringify({ sessions: {}, results: {}, weakPatterns: [] }));
    expect(readProgress().trainingDays).toEqual([]);
    writeProgress(readProgress());
    expect(values.has(ARENA_STORAGE_KEY)).toBe(true);
  });

  test("builds a stable, unique three-challenge daily workout", () => {
    const progress = { version: 2 as const, sessions: {}, results: {}, code: {}, weakPatterns: ["hashing" as const], trainingDays: [], settings: { soundEnabled: false } };
    const date = localDateKey(new Date("2026-07-13T12:00:00"));
    const first = buildDailyWorkout(progress, detectiveCases, date);
    expect(first.challengeIds).toHaveLength(3);
    expect(new Set(first.challengeIds).size).toBe(3);
    expect(buildDailyWorkout(progress, detectiveCases, date).challengeIds).toEqual(first.challengeIds);
    expect(getDivision(1200).current.name).toBe("Specialist");
  });
});
