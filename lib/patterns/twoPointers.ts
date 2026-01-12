import type { Pattern, Step } from "./index";

// Helper to create array state with pointers
const arr = (
  values: (number | string)[],
  current: number[] = [],
  found: number[] = []
) =>
  values.map((value, i) => ({
    value,
    state: found.includes(i)
      ? ("found" as const)
      : current.includes(i)
      ? ("current" as const)
      : ("default" as const),
  }));

// Valid Palindrome Example
const validPalindromeSteps: Step[] = [
  {
    id: 0,
    title: "Initialize pointers",
    description: "Place left pointer at start, right pointer at end.",
    highlights: { pointers: { left: 0, right: 4 } },
    state: {
      array: arr(["r", "a", "c", "a", "r"], [0, 4]),
    },
  },
  {
    id: 1,
    title: "Compare r and r",
    description: "Characters match! Move pointers inward.",
    highlights: { pointers: { left: 0, right: 4 } },
    state: {
      array: arr(["r", "a", "c", "a", "r"], [], [0, 4]),
    },
  },
  {
    id: 2,
    title: "Compare a and a",
    description: "Characters match! Move pointers inward.",
    highlights: { pointers: { left: 1, right: 3 } },
    state: {
      array: arr(["r", "a", "c", "a", "r"], [], [0, 1, 3, 4]),
    },
  },
  {
    id: 3,
    title: "Pointers meet",
    description: "Left >= Right. All characters matched. It's a palindrome!",
    highlights: { pointers: { left: 2, right: 2 } },
    state: {
      array: arr(["r", "a", "c", "a", "r"], [], [0, 1, 2, 3, 4]),
      result: true,
    },
  },
];

// Two Sum II (Sorted Array) Example
const twoSumIISteps: Step[] = [
  {
    id: 0,
    title: "Initialize pointers",
    description: "For sorted array, use two pointers at both ends. Target = 9.",
    highlights: { pointers: { left: 0, right: 3 } },
    state: {
      array: arr([2, 3, 4, 15], [0, 3]),
    },
  },
  {
    id: 1,
    title: "Sum = 2 + 15 = 17",
    description: "Sum 17 > target 9. Move right pointer left.",
    highlights: { pointers: { left: 0, right: 3 } },
    state: {
      array: arr([2, 3, 4, 15], [0, 3]),
    },
  },
  {
    id: 2,
    title: "Sum = 2 + 4 = 6",
    description: "Sum 6 < target 9. Move left pointer right.",
    highlights: { pointers: { left: 0, right: 2 } },
    state: {
      array: arr([2, 3, 4, 15], [0, 2]),
    },
  },
  {
    id: 3,
    title: "Sum = 3 + 4 = 7",
    description: "Sum 7 < target 9. Move left pointer right.",
    highlights: { pointers: { left: 1, right: 2 } },
    state: {
      array: arr([2, 3, 4, 15], [1, 2]),
    },
  },
  {
    id: 4,
    title: "Pointers meet",
    description: "Left >= Right. No pair found with sum = 9.",
    highlights: { pointers: { left: 2, right: 2 } },
    state: {
      array: arr([2, 3, 4, 15], [2]),
      result: null,
    },
  },
];

export const twoPointersPattern: Pattern = {
  id: "two-pointers",
  title: "Two Pointers",
  description: "Use two pointers to traverse from both ends",
  icon: "👆",
  examples: [
    {
      id: "valid-palindrome",
      title: "Valid Palindrome",
      description: "Check if a string is a palindrome",
      difficulty: "easy",
      input: { s: "racar" },
      steps: validPalindromeSteps,
    },
    {
      id: "two-sum-ii",
      title: "Two Sum II",
      description: "Two Sum on sorted array using two pointers",
      difficulty: "medium",
      input: { nums: [2, 3, 4, 15], target: 9 },
      steps: twoSumIISteps,
    },
  ],
};
