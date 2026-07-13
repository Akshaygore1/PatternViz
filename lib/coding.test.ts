import { describe, expect, test } from "bun:test";
import { codingChallenges } from "./coding-challenges";
import { runCode } from "./code-runner-core";
import { detectiveCases, getCaseExample } from "./cases";

describe("Coding challenge catalog", () => {
  test("ships a complete JavaScript battle for every mission", () => {
    expect(Object.keys(codingChallenges)).toHaveLength(33);
    for (const mission of detectiveCases) {
      const challenge = codingChallenges[mission.id];
      expect(challenge).toBeDefined();
      expect(challenge.tests.filter((entry) => entry.visibility === "sample").length).toBeGreaterThanOrEqual(2);
      expect(challenge.tests.filter((entry) => entry.visibility === "locked").length).toBeGreaterThanOrEqual(3);
    }
  });

  test("passes every battle with the verified catalog solution", async () => {
    for (const mission of detectiveCases) {
      const challenge = codingChallenges[mission.id];
      const solution = getCaseExample(mission).example.code!;
      const result = await runCode({ runId: mission.id, source: solution, challenge, mode: "submit" });
      expect(result.status).toBe("complete");
      expect(result.tests.every((entry) => entry.status === "passed")).toBe(true);
    }
  });

  test("does not accidentally ship a pre-solved starter", async () => {
    for (const mission of detectiveCases) {
      const challenge = codingChallenges[mission.id];
      const result = await runCode({ runId: mission.id, source: challenge.starterCode, challenge, mode: "submit" });
      expect(result.tests.some((entry) => entry.status !== "passed") || result.status === "error").toBe(true);
    }
  });

  test("reports wrong answers, syntax errors, and console output through the runner protocol", async () => {
    const challenge = codingChallenges["two-sum"];
    const wrong = await runCode({
      runId: "wrong",
      source: "function twoSum() { console.log('attempt'); return []; }",
      challenge,
      mode: "run",
    });
    expect(wrong.tests.some((entry) => entry.status === "failed")).toBe(true);
    expect(wrong.console).toContain("attempt");

    const broken = await runCode({ runId: "broken", source: "function {", challenge, mode: "run" });
    expect(broken.status).toBe("error");
    expect(broken.error).toBeTruthy();

    const throwing = await runCode({
      runId: "throwing",
      source: "function twoSum() { throw new Error('boom'); }",
      challenge,
      mode: "run",
    });
    expect(throwing.status).toBe("complete");
    expect(throwing.tests.every((entry) => entry.status === "error" && entry.error === "boom")).toBe(true);
  });
});
