import type { CodeRunRequest, CodeRunResult } from "./case-types";

export function runCodeInWorker(request: CodeRunRequest, timeoutMs = 2_000): Promise<CodeRunResult> {
  return new Promise((resolve) => {
    const startedAt = performance.now();
    const worker = new Worker(new URL("./code-runner.worker.ts", import.meta.url), { type: "module" });
    const timeout = window.setTimeout(() => {
      worker.terminate();
      resolve({
        runId: request.runId,
        status: "timeout",
        tests: [],
        console: [],
        durationMs: performance.now() - startedAt,
        error: "Execution exceeded the two-second arena limit.",
      });
    }, timeoutMs);

    worker.onmessage = (event: MessageEvent<CodeRunResult>) => {
      window.clearTimeout(timeout);
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = (event) => {
      window.clearTimeout(timeout);
      worker.terminate();
      resolve({
        runId: request.runId,
        status: "error",
        tests: [],
        console: [],
        durationMs: performance.now() - startedAt,
        error: event.message || "The code worker stopped unexpectedly.",
      });
    };
    worker.postMessage(request);
  });
}
