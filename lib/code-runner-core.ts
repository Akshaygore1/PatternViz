import type {
  CodeRunRequest,
  CodeRunResult,
  CodeTestResult,
  CodingTest,
  JsonValue,
  TestComparison,
} from "./case-types";

function clone<T>(value: T): T {
  return typeof structuredClone === "function"
    ? structuredClone(value)
    : JSON.parse(JSON.stringify(value)) as T;
}

function normalize(value: unknown): JsonValue {
  if (value === undefined || value === null) return null;
  if (typeof value === "number" || typeof value === "string" || typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.map(normalize);
  if (value instanceof Map) return Object.fromEntries([...value.entries()].map(([key, entry]) => [String(key), normalize(entry)]));
  if (typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, normalize(entry)]));
  }
  return String(value);
}

function stable(value: JsonValue, unordered = false): string {
  if (Array.isArray(value)) {
    const entries = value.map((entry) => stable(entry, unordered));
    return `[${(unordered ? entries.sort() : entries).join(",")}]`;
  }
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stable(value[key], unordered)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

export function compareValues(actual: JsonValue, expected: JsonValue, comparison: TestComparison = "exact") {
  if (comparison === "numeric") {
    return typeof actual === "number" && typeof expected === "number" && Math.abs(actual - expected) <= 1e-8;
  }
  return stable(actual, comparison === "unordered") === stable(expected, comparison === "unordered");
}

function executeTest(
  exported: unknown,
  runnerKind: "function" | "class",
  test: CodingTest,
): JsonValue {
  if (runnerKind === "function") {
    if (typeof exported !== "function") throw new Error("Entry point is not a function.");
    return normalize(exported(...clone(test.args ?? [])));
  }

  if (typeof exported !== "function") throw new Error("Entry point is not a class.");
  const Instance = exported as new (...args: JsonValue[]) => Record<string, (...args: JsonValue[]) => unknown>;
  const instance = new Instance(...clone(test.constructorArgs ?? []));
  const results = (test.operations ?? []).map((operation) => {
    const method = instance[operation.method];
    if (typeof method !== "function") throw new Error(`Missing method ${operation.method}.`);
    return normalize(method.apply(instance, clone(operation.args)));
  });
  return normalize(results);
}

export async function runCode(request: CodeRunRequest): Promise<CodeRunResult> {
  const startedAt = performance.now();
  const messages: string[] = [];
  const captureConsole = {
    log: (...values: unknown[]) => messages.push(values.map((value) => typeof value === "string" ? value : stable(normalize(value))).join(" ")),
    warn: (...values: unknown[]) => messages.push(values.map(String).join(" ")),
    error: (...values: unknown[]) => messages.push(values.map(String).join(" ")),
  };

  let exported: unknown;
  try {
    exported = new Function(
      "console",
      `${request.source}\n; return typeof ${request.challenge.entryPoint} !== "undefined" ? ${request.challenge.entryPoint} : undefined;`,
    )(captureConsole);
    if (exported === undefined) throw new Error(`Define ${request.challenge.entryPoint} before running tests.`);
  } catch (error) {
    return {
      runId: request.runId,
      status: "error",
      tests: [],
      console: messages,
      durationMs: performance.now() - startedAt,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  const selected = request.mode === "run"
    ? request.challenge.tests.filter((test) => test.visibility === "sample")
    : request.challenge.tests;
  const tests: CodeTestResult[] = selected.map((test) => {
    try {
      const actual = executeTest(exported, request.challenge.runnerKind, test);
      const passed = compareValues(actual, test.expected, test.comparison);
      return {
        id: test.id,
        label: test.label,
        visibility: test.visibility,
        status: passed ? "passed" : "failed",
        actual,
        expected: test.expected,
      };
    } catch (error) {
      return {
        id: test.id,
        label: test.label,
        visibility: test.visibility,
        status: "error",
        error: error instanceof Error ? error.message : String(error),
      };
    }
  });

  return {
    runId: request.runId,
    status: "complete",
    tests,
    console: messages,
    durationMs: performance.now() - startedAt,
  };
}
