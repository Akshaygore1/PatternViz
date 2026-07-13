/// <reference lib="webworker" />
import { runCode } from "./code-runner-core";
import type { CodeRunRequest } from "./case-types";

self.onmessage = async (event: MessageEvent<CodeRunRequest>) => {
  const result = await runCode(event.data);
  self.postMessage(result);
};

export {};
