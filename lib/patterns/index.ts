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
    pointers?: { left?: number; right?: number; mid?: number };
    window?: { left: number; right: number }; // [left, right] inclusive
    stack?: number[]; // indices in stack to highlight
    matrix?: { row: number; col: number }[];
  };
  state: {
    array?: {
      value: number | string;
      state: StackState;
    }[];
    arrays?: {
      title?: string;
      data: {
        value: number | string;
        state: StackState;
      }[];
      pointers?: { left?: number; right?: number; mid?: number };
    }[];
    matrix?: {
      data: {
        value: number | string;
        state: StackState;
      }[][];
    };
    windowSize?: number;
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
  output: unknown;
  approach: string;
  complexity?: {
    time: string;
    space: string;
  };
  takeaway?: string;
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

export type PatternId = "hashing" | "two-pointers" | "stack" | "sliding-window" | "binary-search";

export interface LearningMeta {
  complexity: {
    time: string;
    space: string;
  };
  takeaway: string;
}
