import { afterEach, describe, expect, test } from "bun:test";
import {
  ARENA_STORAGE_KEY,
  CASE_STORAGE_KEY,
  LEGACY_CASE_STORAGE_KEY,
  getMissionStatus,
  readProgress,
  recordCodeRun,
  setCodeDraft,
  writeProgress,
} from "./case-storage";

describe("Arena progress", () => {
  const values = new Map<string, string>();

  afterEach(() => {
    values.clear();
    Reflect.deleteProperty(globalThis, "window");
  });

  function installStorage() {
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        localStorage: {
          getItem: (key: string) => values.get(key) ?? null,
          setItem: (key: string, value: string) => values.set(key, value),
        },
      },
    });
  }

  test("migrates league and detective saves into the versioned arena model", () => {
    installStorage();
    values.set(CASE_STORAGE_KEY, JSON.stringify({
      sessions: {},
      results: {},
      weakPatterns: [],
      trainingDays: ["2026-07-13"],
    }));

    const progress = readProgress();
    expect(progress.version).toBe(2);
    expect(progress.trainingDays).toEqual(["2026-07-13"]);
    expect(progress.code).toEqual({});
    expect(progress.settings.soundEnabled).toBe(false);

    writeProgress(progress);
    expect(values.has(ARENA_STORAGE_KEY)).toBe(true);

    values.clear();
    values.set(LEGACY_CASE_STORAGE_KEY, JSON.stringify({ sessions: {}, results: {}, weakPatterns: [] }));
    expect(readProgress().version).toBe(2);
  });

  test("awards a mastery bonus once and reports explicit mission states", () => {
    installStorage();
    const progress = readProgress();
    expect(getMissionStatus(progress, "two-sum")).toBe("not-started");

    progress.sessions["two-sum"] = {
      stage: "strategy",
      checkpointIndex: 0,
      recognition: 0,
      predictions: 0,
      debugging: 0,
      explanation: 0,
      usedClues: [],
      answers: {},
      pins: {},
    };
    expect(getMissionStatus(progress, "two-sum")).toBe("theory-in-progress");

    progress.results["two-sum"] = {
      caseId: "two-sum",
      completedAt: new Date(0).toISOString(),
      recognition: 25,
      predictions: 35,
      debugging: 20,
      explanation: 20,
      clueCount: 0,
      total: 100,
    };
    expect(getMissionStatus(progress, "two-sum")).toBe("theory-cleared");

    setCodeDraft(progress, "two-sum", "function twoSum() {}\n");
    recordCodeRun(progress, "two-sum", { passed: true, passedTests: 5, totalTests: 5 });
    recordCodeRun(progress, "two-sum", { passed: true, passedTests: 5, totalTests: 5 });
    expect(getMissionStatus(progress, "two-sum")).toBe("mastered");
    expect(progress.code["two-sum"].masteryBonus).toBe(25);
  });

  test("keeps drafts isolated and restores the complete last-run telemetry", () => {
    installStorage();
    const progress = readProgress();
    setCodeDraft(progress, "two-sum", "function twoSum() {}\n");
    setCodeDraft(progress, "valid-palindrome", "function isPalindrome() {}\n");
    recordCodeRun(progress, "two-sum", {
      passed: false,
      passedTests: 0,
      totalTests: 5,
      mode: "submit",
      result: {
        runId: "run-1",
        status: "timeout",
        tests: [],
        console: ["working"],
        durationMs: 2_001,
        error: "Execution exceeded the two-second arena limit.",
      },
    });
    writeProgress(progress);

    const restored = readProgress();
    expect(restored.code["two-sum"].draft).toContain("twoSum");
    expect(restored.code["valid-palindrome"].draft).toContain("isPalindrome");
    expect(restored.code["two-sum"].lastRun).toMatchObject({
      mode: "submit",
      status: "timeout",
      console: ["working"],
      error: "Execution exceeded the two-second arena limit.",
    });
  });
});
