// Pattern definitions for DSA visualizations

export type StackState = "default" | "current" | "found" | "comparing" | "done";

export interface StackElement {
  value: number | string;
  state: StackState;
  index?: number; // For referencing array indices in array+stack problems
}

export interface Step {
  id: number;
  title: string;
  description: string;
  code?: string;
  codeHighlightRange?: { start: number; end: number };
  highlights?: {
    array?: number[];
    hashMap?: string[];
    pointers?: { left?: number; right?: number };
    stack?: number[]; // indices in stack to highlight
  };
  state: {
    array?: {
      value: number | string;
      state: StackState;
    }[];
    hashMap?: Map<number | string, number | string>;
    stack?: {
      name: string;
      elements: StackElement[];
    }[];
    result?: unknown;
  };
}

export interface Example {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  input: unknown;
  code?: string;
  steps: Step[];
}

export interface Pattern {
  id: string;
  title: string;
  description: string;
  icon: string;
  examples: Example[];
}

export type PatternId = "hashing" | "two-pointers" | "stack";
