import type { Example, Step } from "./index";

export interface WorkedStep {
  why: string;
  do: string;
  result: string;
  next: string;
}

function formatValue(value: unknown): string {
  if (value === undefined) return "Not available";

  return JSON.stringify(value, null, 2);
}

function getStateSummary(step: Step): string {
  if (step.state.result !== undefined) {
    return `The answer is now ${formatValue(step.state.result)}.`;
  }

  const details: string[] = [];

  if (step.highlights?.pointers) {
    const pointers = Object.entries(step.highlights.pointers)
      .filter(([, value]) => value !== undefined)
      .map(([name, value]) => `${name} = ${value}`)
      .join(", ");
    if (pointers) details.push(`Pointers: ${pointers}.`);
  }

  if (step.highlights?.window) {
    details.push(`The active window is [${step.highlights.window.left}, ${step.highlights.window.right}].`);
  }

  if (step.state.hashMap?.size) {
    const entries = [...step.state.hashMap.entries()]
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");
    details.push(`Working memory: { ${entries} }.`);
  }

  if (step.state.stack?.length) {
    const stacks = step.state.stack
      .map(({ name, elements }) => `${name} = [${elements.map(({ value }) => value).join(", ")}]`)
      .join("; ");
    details.push(`Stack state: ${stacks}.`);
  }

  return details[0] ?? "The visualization reflects the updated state for this decision.";
}

export function getWorkedStep(
  step: Step,
  stepIndex: number,
  steps: Step[],
  approach: string
): WorkedStep {
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  return {
    why: isFirst
      ? `Start by fixing the rule that guides every later decision: ${approach}`
      : isLast
        ? "All required decisions have been made, so we can read the answer from the final state."
        : `Use the same rule for this concrete state: ${approach}`,
    do: step.description,
    result: getStateSummary(step),
    next: isLast
      ? "This completes the worked example for the displayed input."
      : `Next, ${steps[stepIndex + 1].title.toLowerCase()}.`,
  };
}

export function getWorkedExampleOutput(example: Example): string {
  return formatValue(example.output);
}
