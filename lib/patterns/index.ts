// Pattern definitions for DSA visualizations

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
  };
  state: {
    array?: {
      value: number | string;
      state: "default" | "current" | "found" | "comparing" | "done";
    }[];
    hashMap?: Map<number | string, number | string>;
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

export type PatternId = "hashing" | "two-pointers";
