import type { Pattern, Step, StackElement } from "./index";

const arr = (
  values: (number | string)[],
  highlights: number[] = [],
  foundIndices: number[] = []
) =>
  values.map((value, i) => ({
    value,
    state: foundIndices.includes(i)
      ? ("found" as const)
      : highlights.includes(i)
      ? ("current" as const)
      : ("default" as const),
  }));

const stack = (
  values: (number | string)[],
  highlights: number[] = [],
  foundIndices: number[] = []
): StackElement[] =>
  values.map((value, i) => ({
    value,
    state: foundIndices.includes(i)
      ? ("found" as const)
      : highlights.includes(i)
      ? ("current" as const)
      : ("default" as const),
  }));

// ============================================================================
// 1. MATCHING BRACKETS - Valid Parentheses
// Pattern: Push opening brackets, pop when matching closing is found
// Time: O(n), Space: O(n)
// ============================================================================
const validParenthesesSteps: Step[] = [
  {
    id: 0,
    title: "Initialize with hashmap",
    description:
      "Goal: Check if '()[]{}' is valid. Create a hashmap: closing → opening. Use stack to match pairs. Opening brackets push, closing check map and pop.",
    codeHighlightRange: { start: 1, end: 3 },
    state: {
      stack: [{ name: "Stack", elements: [] }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
    },
  },
  {
    id: 1,
    title: "Process '(' - Push to stack",
    description:
      "Character: '('. Check hashmap: ')' → '(' found. Not in hashmap, so it's OPENING. Push '(' to stack. Stack: ['(']",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      stack: [{ name: "Stack", elements: stack(["("], [0]) }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
    },
  },
  {
    id: 2,
    title: "Process ')' - Check and pop",
    description:
      "Character: ')'. In hashmap! Look up: ')' → '(' expected. Check stack top: '(' matches! Pop '(' from stack.",
    codeHighlightRange: { start: 7, end: 11 },
    state: {
      stack: [{ name: "Stack", elements: stack(["("], [], [0]) }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
    },
  },
  {
    id: 3,
    title: "Process '[' - Push to stack",
    description:
      "Character: '['. Not in hashmap, so it's OPENING. Push '[' to stack. Stack: ['[']",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      stack: [{ name: "Stack", elements: stack(["["], [0]) }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
    },
  },
  {
    id: 4,
    title: "Process ']' - Check and pop",
    description:
      "Character: ']'. In hashmap! Look up: ']' → '[' expected. Check stack top: '[' matches! Pop '[' from stack.",
    codeHighlightRange: { start: 7, end: 11 },
    state: {
      stack: [{ name: "Stack", elements: stack(["["], [], [0]) }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
    },
  },
  {
    id: 5,
    title: "Process '{' - Push to stack",
    description:
      "Character: '{'. Not in hashmap, so it's OPENING. Push '{' to stack. Stack: ['{']",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      stack: [{ name: "Stack", elements: stack(["{"], [0]) }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
    },
  },
  {
    id: 6,
    title: "Process '}' - Check and pop",
    description:
      "Character: '}'. In hashmap! Look up: '}' → '{' expected. Check stack top: '{' matches! Pop '{' from stack.",
    codeHighlightRange: { start: 7, end: 11 },
    state: {
      stack: [{ name: "Stack", elements: stack(["{"], [], [0]) }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
    },
  },
  {
    id: 7,
    title: "Valid - Stack is empty!",
    description:
      "All characters processed. Stack is empty (all pairs matched). The hashmap guided matching, the stack ensured correct order. Return true!",
    codeHighlightRange: { start: 12, end: 12 },
    state: {
      stack: [{ name: "Stack", elements: [] }],
      hashMap: new Map<string | number, string | number>([
        [")", "("],
        ["]", "["],
        ["}", "{"],
      ]),
      result: true,
    },
  },
];

// ============================================================================
// 2. DUAL STACK TRACKING - Min Stack
// Pattern: Main stack + auxiliary min stack that tracks minimums
// Time: O(1) per operation, Space: O(n)
// ============================================================================
const minStackSteps: Step[] = [
  {
    id: 0,
    title: "Initialize both stacks",
    description:
      "Goal: Support push, pop, top, and getMin in O(1). Use TWO stacks: mainStack stores all values, minStack stores minimums at each level.",
    codeHighlightRange: { start: 1, end: 4 },
    state: {
      stack: [
        { name: "Main", elements: [] },
        { name: "Min", elements: [] },
      ],
    },
  },
  {
    id: 1,
    title: "Push 3",
    description:
      "Push 3 to mainStack. minStack is empty, push 3 as current minimum.",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      stack: [
        { name: "Main", elements: stack([3], [0]) },
        { name: "Min", elements: stack([3], [0]) },
      ],
    },
  },
  {
    id: 2,
    title: "Push 2",
    description:
      "Push 2 to mainStack. 2 < current min(3), so push 2 to minStack as new minimum.",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      stack: [
        { name: "Main", elements: stack([3, 2], [1]) },
        { name: "Min", elements: stack([3, 2], [1]) },
      ],
    },
  },
  {
    id: 3,
    title: "Push 1",
    description:
      "Push 1 to mainStack. 1 < current min(2), so push 1 to minStack as new minimum.",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      stack: [
        { name: "Main", elements: stack([3, 2, 1], [2]) },
        { name: "Min", elements: stack([3, 2, 1], [2]) },
      ],
    },
  },
  {
    id: 4,
    title: "Pop - Top is 1",
    description:
      "Pop from mainStack. Top is 1. Since 1 is also at top of minStack, pop it too. Current min is now 2!",
    codeHighlightRange: { start: 11, end: 14 },
    state: {
      stack: [
        { name: "Main", elements: stack([3, 2], [], [2]) },
        { name: "Min", elements: stack([3, 2], [], [2]) },
      ],
    },
  },
  {
    id: 5,
    title: "GetMin - Returns 2",
    description:
      "getMin() returns top of minStack: 2. This is correct because 2 is the smallest value in mainStack.",
    codeHighlightRange: { start: 15, end: 15 },
    state: {
      stack: [
        { name: "Main", elements: stack([3, 2]) },
        { name: "Min", elements: stack([3, 2]) },
      ],
      result: 2,
    },
  },
];

// ============================================================================
// 3. POSTFIX EVALUATION - Evaluate Reverse Polish Notation
// Pattern: Push operands, pop two for each operator, push result
// Time: O(n), Space: O(n)
// ============================================================================
const evalRPNSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Evaluate '2 1 + 3 *' = 9. Process tokens left-to-right: push numbers, apply operators to top 2 numbers.",
    codeHighlightRange: { start: 1, end: 3 },
    state: {
      stack: [{ name: "Stack", elements: [] }],
    },
  },
  {
    id: 1,
    title: "Push 2",
    description: "Token '2' is a number. Push to stack. Stack: [2]",
    codeHighlightRange: { start: 5, end: 7 },
    state: {
      stack: [{ name: "Stack", elements: stack([2], [0]) }],
    },
  },
  {
    id: 2,
    title: "Push 1",
    description: "Token '1' is a number. Push to stack. Stack: [2, 1]",
    codeHighlightRange: { start: 5, end: 7 },
    state: {
      stack: [{ name: "Stack", elements: stack([2, 1], [1]) }],
    },
  },
  {
    id: 3,
    title: "Apply +",
    description:
      "Token '+' is an operator. Pop 1 and 2. Compute 2 + 1 = 3. Push result. Stack: [3]",
    codeHighlightRange: { start: 8, end: 12 },
    state: {
      stack: [{ name: "Stack", elements: stack([3], [0]) }],
    },
  },
  {
    id: 4,
    title: "Push 3",
    description: "Token '3' is a number. Push to stack. Stack: [3, 3]",
    codeHighlightRange: { start: 5, end: 7 },
    state: {
      stack: [{ name: "Stack", elements: stack([3, 3], [1]) }],
    },
  },
  {
    id: 5,
    title: "Apply *",
    description:
      "Token '*' is an operator. Pop 3 and 3. Compute 3 * 3 = 9. Push result. Stack: [9]",
    codeHighlightRange: { start: 8, end: 12 },
    state: {
      stack: [{ name: "Stack", elements: stack([9], [0]) }],
    },
  },
  {
    id: 6,
    title: "Result is 9",
    description:
      "All tokens processed. Stack has one element: 9. Return 9. (2 + 1) * 3 = 9 ✓",
    codeHighlightRange: { start: 14, end: 14 },
    state: {
      stack: [{ name: "Stack", elements: stack([9], [], [0]) }],
      result: 9,
    },
  },
];

// ============================================================================
// 4. MONOTONIC STACK - Daily Temperatures
// Pattern: Decreasing stack stores indices, find next greater element distance
// Time: O(n), Space: O(n)
// ============================================================================
const dailyTemperaturesSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: For each day, find days until warmer weather. temperatures = [73, 74, 75, 71, 69, 72, 76, 73]. Use a DECREASING stack (indices of decreasing temps).",
    codeHighlightRange: { start: 1, end: 3 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73]),
      stack: [{ name: "Stack", elements: [] }],
    },
  },
  {
    id: 1,
    title: "Day 0: 73",
    description:
      "73 > stack empty. Push day 0 to stack. Stack: [0 (73)]",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [0]),
      stack: [{ name: "Stack", elements: stack([0], [0]) }],
    },
  },
  {
    id: 2,
    title: "Day 1: 74",
    description:
      "74 > stack.top (73). Found warmer for day 0! Pop 0. Day 1 - Day 0 = 1 day. Stack: [1 (74)]",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [0, 1]),
      stack: [{ name: "Stack", elements: stack([1], [0]) }],
      result: [1],
    },
  },
  {
    id: 3,
    title: "Day 2: 75",
    description:
      "75 > stack.top (74). Found warmer for day 1! Pop 1. Day 2 - Day 1 = 1 day. Stack: [2 (75)]",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [1, 2]),
      stack: [{ name: "Stack", elements: stack([2], [0]) }],
      result: [1, 1],
    },
  },
  {
    id: 4,
    title: "Day 3: 71",
    description:
      "71 < stack.top (75). Push day 3. Stack: [2 (75), 3 (71)]",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [2, 3]),
      stack: [{ name: "Stack", elements: stack([2, 3], [1]) }],
    },
  },
  {
    id: 5,
    title: "Day 4: 69",
    description:
      "69 < stack.top (71). Push day 4. Stack: [2 (75), 3 (71), 4 (69)]",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [3, 4]),
      stack: [{ name: "Stack", elements: stack([2, 3, 4], [2]) }],
    },
  },
  {
    id: 6,
    title: "Day 5: 72",
    description:
      "72 > stack.top (69). Pop 4, result[4] = 5-4 = 1. 72 > 71, pop 3, result[3] = 5-3 = 2. Push 5. Stack: [2 (75), 5 (72)]",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [4, 5]),
      stack: [{ name: "Stack", elements: stack([2, 5], [1]) }],
      result: [1, 1, 0, 2, 1],
    },
  },
  {
    id: 7,
    title: "Day 6: 76",
    description:
      "76 > stack.top (72). Pop 5, result[5] = 6-5 = 1. 76 > stack.top (75). Pop 2, result[2] = 6-2 = 4. Push 6. Stack: [6 (76)]",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [5, 6]),
      stack: [{ name: "Stack", elements: stack([6], [0]) }],
      result: [1, 1, 4, 2, 1, 1],
    },
  },
  {
    id: 8,
    title: "Day 7: 73",
    description:
      "73 < stack.top (76). Push 7. Stack: [6 (76), 7 (73)]. End of array!",
    codeHighlightRange: { start: 5, end: 10 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [6, 7]),
      stack: [{ name: "Stack", elements: stack([6, 7], [1]) }],
    },
  },
  {
    id: 9,
    title: "Complete - Fill remaining",
    description:
      "Remaining indices in stack have no warmer day. Fill with 0. Result: [1, 1, 4, 2, 1, 1, 0, 0]",
    codeHighlightRange: { start: 12, end: 12 },
    state: {
      array: arr([73, 74, 75, 71, 69, 72, 76, 73], [], [0, 1, 2, 3, 4, 5, 6, 7]),
      stack: [{ name: "Stack", elements: stack([6, 7], [], [0, 1]) }],
      result: [1, 1, 4, 2, 1, 1, 0, 0],
    },
  },
];

// ============================================================================
// 5. FLEET FORMATION - Car Fleet
// Pattern: Process from closest to target, stack tracks fleet leaders
// Time: O(n log n), Space: O(n)
// ============================================================================
const carFleetSteps: Step[] = [
  {
    id: 0,
    title: "Calculate arrival times",
    description:
      "Goal: target=10, positions=[6,2,8,1,7,4], speeds=[3,2,4,3,2,1]. First, calculate arrival time = (target - pos) / speed for each car. Sort by position descending.",
    codeHighlightRange: { start: 1, end: 4 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1]),
      stack: [{ name: "Fleets", elements: [] }],
    },
  },
  {
    id: 1,
    title: "Process car at pos=8",
    description:
      "Car at position 8, speed 4. Time = (10-8)/4 = 0.5. No fleet ahead, this becomes a new fleet. Stack: [0.5]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1], [0]),
      stack: [{ name: "Fleets", elements: stack([0.5], [0]) }],
    },
  },
  {
    id: 2,
    title: "Process car at pos=7",
    description:
      "Car at position 7, speed 2. Time = (10-7)/2 = 1.5. 1.5 > 0.5 (fleet ahead), this car is SLOWER. New fleet forms! Stack: [0.5, 1.5]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1], [1]),
      stack: [{ name: "Fleets", elements: stack([0.5, 1.5], [1]) }],
    },
  },
  {
    id: 3,
    title: "Process car at pos=6",
    description:
      "Car at position 6, speed 3. Time = (10-6)/3 ≈ 1.33. 1.33 < 1.5 (fleet ahead), this car is FASTER. It will catch up to the fleet ahead and become part of it!",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1], [2]),
      stack: [{ name: "Fleets", elements: stack([0.5, 1.5], [1]) }],
    },
  },
  {
    id: 4,
    title: "Process car at pos=4",
    description:
      "Car at position 4, speed 3. Time = (10-4)/3 = 2.0. 2.0 > 1.5 (fleet ahead), this car is SLOWER. New fleet forms! Stack: [0.5, 1.5, 2.0]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1], [3]),
      stack: [{ name: "Fleets", elements: stack([0.5, 1.5, 2.0], [2]) }],
    },
  },
  {
    id: 5,
    title: "Process car at pos=2",
    description:
      "Car at position 2, speed 2. Time = (10-2)/2 = 4.0. 4.0 > 2.0 (fleet ahead), this car is SLOWER. New fleet forms! Stack: [0.5, 1.5, 2.0, 4.0]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1], [4]),
      stack: [{ name: "Fleets", elements: stack([0.5, 1.5, 2.0, 4.0], [3]) }],
    },
  },
  {
    id: 6,
    title: "Process car at pos=1",
    description:
      "Car at position 1, speed 1. Time = (10-1)/1 = 9.0. 9.0 > 4.0 (fleet ahead), this car is SLOWER. New fleet forms! Stack: [0.5, 1.5, 2.0, 4.0, 9.0]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1], [5]),
      stack: [{ name: "Fleets", elements: stack([0.5, 1.5, 2.0, 4.0, 9.0], [4]) }],
    },
  },
  {
    id: 7,
    title: "Complete - 5 fleets formed",
    description:
      "All cars processed. Stack size = 5. There are 5 car fleets that will arrive at the target. Cars 6+7 merge into 1 fleet, others stay separate.",
    codeHighlightRange: { start: 12, end: 12 },
    state: {
      array: arr([8, 7, 6, 4, 2, 1], [], [0, 1, 2, 3, 4, 5]),
      stack: [{ name: "Fleets", elements: stack([0.5, 1.5, 2.0, 4.0, 9.0], [], [0, 1, 2, 3, 4]) }],
      result: 5,
    },
  },
];

// ============================================================================
// 6. LARGEST RECTANGLE - Largest Rectangle In Histogram
// Pattern: Monotonic increasing stack stores indices, find left/right boundaries
// Time: O(n), Space: O(n)
// ============================================================================
const largestRectangleSteps: Step[] = [
  {
    id: 0,
    title: "Initialize with sentinel",
    description:
      "Goal: Find largest rectangle in [2,1,5,6,2,3]. Add 0 at end as sentinel. Use INCREASING stack storing indices. Bars heights: [2,1,5,6,2,3,0]",
    codeHighlightRange: { start: 1, end: 4 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0]),
      stack: [{ name: "Stack", elements: [] }],
    },
  },
  {
    id: 1,
    title: "Push index 0 (height=2)",
    description:
      "Stack empty. Push index 0 (height=2). Stack: [0 (2)]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [0]),
      stack: [{ name: "Stack", elements: stack([0], [0]) }],
    },
  },
  {
    id: 2,
    title: "Push index 1 (height=1)",
    description:
      "1 < stack.top (2). Push index 1 (height=1). Stack: [0 (2), 1 (1)]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [1]),
      stack: [{ name: "Stack", elements: stack([0, 1], [1]) }],
    },
  },
  {
    id: 3,
    title: "Push index 2 (height=5)",
    description:
      "5 > stack.top (1). Push index 2 (height=5). Stack: [0 (2), 1 (1), 2 (5)]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [2]),
      stack: [{ name: "Stack", elements: stack([0, 1, 2], [2]) }],
    },
  },
  {
    id: 4,
    title: "Push index 3 (height=6)",
    description:
      "6 > stack.top (5). Push index 3 (height=6). Stack: [0 (2), 1 (1), 2 (5), 3 (6)]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [3]),
      stack: [{ name: "Stack", elements: stack([0, 1, 2, 3], [3]) }],
    },
  },
  {
    id: 5,
    title: "Pop index 3, height=6",
    description:
      "2 < stack.top (6). Pop 3. height=6, width = current(4) - newTop(2) = 4-2 = 2. Area = 6 * 2 = 12. Max = 12",
    codeHighlightRange: { start: 11, end: 15 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [3]),
      stack: [{ name: "Stack", elements: stack([0, 1, 2], [2]) }],
      result: 12,
    },
  },
  {
    id: 6,
    title: "Pop index 2, height=5",
    description:
      "2 < stack.top (5). Pop 2. height=5, width = current(4) - newTop(1) = 4-1 = 3. Area = 5 * 3 = 15. Max = 15",
    codeHighlightRange: { start: 11, end: 15 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [2]),
      stack: [{ name: "Stack", elements: stack([0, 1], [1]) }],
      result: 15,
    },
  },
  {
    id: 7,
    title: "Push index 4 (height=2)",
    description:
      "2 >= stack.top (1). Push index 4 (height=2). Stack: [0 (2), 1 (1), 4 (2)]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [4]),
      stack: [{ name: "Stack", elements: stack([0, 1, 4], [2]) }],
    },
  },
  {
    id: 8,
    title: "Push index 5 (height=3)",
    description:
      "3 > stack.top (2). Push index 5 (height=3). Stack: [0 (2), 1 (1), 4 (2), 5 (3)]",
    codeHighlightRange: { start: 6, end: 10 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [5]),
      stack: [{ name: "Stack", elements: stack([0, 1, 4, 5], [3]) }],
    },
  },
  {
    id: 9,
    title: "Pop index 5, height=3",
    description:
      "0 < stack.top (3). Pop 5. height=3, width = current(6) - newTop(4) = 6-4 = 2. Area = 3 * 2 = 6. Max = 15",
    codeHighlightRange: { start: 11, end: 15 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [5]),
      stack: [{ name: "Stack", elements: stack([0, 1, 4], [2]) }],
      result: 15,
    },
  },
  {
    id: 10,
    title: "Pop index 4, height=2",
    description:
      "0 < stack.top (2). Pop 4. height=2, width = current(6) - newTop(1) = 6-1 = 5. Area = 2 * 5 = 10. Max = 15",
    codeHighlightRange: { start: 11, end: 15 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [4]),
      stack: [{ name: "Stack", elements: stack([0, 1], [1]) }],
      result: 15,
    },
  },
  {
    id: 11,
    title: "Pop index 1, height=1",
    description:
      "0 < stack.top (1). Pop 1. height=1, width = current(6) - newTop(0) = 6-0 = 6. Area = 1 * 6 = 6. Max = 15",
    codeHighlightRange: { start: 11, end: 15 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [1]),
      stack: [{ name: "Stack", elements: stack([0], [0]) }],
      result: 15,
    },
  },
  {
    id: 12,
    title: "Pop index 0, height=2",
    description:
      "0 < stack.top (2). Pop 0. height=2, width = current(6) - 0 = 6. Area = 2 * 6 = 12. Max = 15",
    codeHighlightRange: { start: 11, end: 15 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [0]),
      stack: [{ name: "Stack", elements: stack([], []) }],
      result: 15,
    },
  },
  {
    id: 13,
    title: "Complete - Largest rectangle",
    description:
      "Sentinel 0 triggered all pops. Max rectangle area = 15. This comes from height=5 (indices 2-4, width=3) or height=6 (indices 2-3, width=2).",
    codeHighlightRange: { start: 17, end: 17 },
    state: {
      array: arr([2, 1, 5, 6, 2, 3, 0], [], [2, 3]),
      stack: [{ name: "Stack", elements: stack([], []) }],
      result: 15,
    },
  },
];

// ============================================================================
// EXPORT ALL PATTERNS
// ============================================================================
export const stackPattern: Pattern = {
  id: "stack",
  title: "Stack",
  description: "Use LIFO stack data structure for matching and tracking",
  icon: "📚",
  examples: [
    // 1. Valid Parentheses
    {
      id: "valid-parentheses",
      title: "Valid Parentheses",
      description: "Matching: Push opening, pop when matching closing found",
      difficulty: "easy",
      input: { s: "()[]{}" },
      output: true,
      approach: "Push every opening bracket. When a closing bracket appears, it must match the most recent unmatched opener at the top of the stack.",
      code: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };

  for (const char of s) {
    if (char in map) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }
  return stack.length === 0;
}`,
      steps: validParenthesesSteps,
    },
    // 2. Min Stack
    {
      id: "min-stack",
      title: "Min Stack",
      description: "Dual Stack: Main stack + min stack tracking minimums",
      difficulty: "medium",
      input: { operations: ["push(3)", "push(2)", "push(1)", "pop()", "getMin()"] },
      output: 2,
      approach: "Keep a second stack of minimums. When the top value is removed, remove it from the minimum stack too if it was the current minimum.",
      code: `class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(val) {
    this.stack.push(val);
    if (!this.minStack.length || val <= this.minStack[this.minStack.length - 1]) {
      this.minStack.push(val);
    }
  }

  pop() {
    if (this.stack.pop() === this.minStack[this.minStack.length - 1]) {
      this.minStack.pop();
    }
  }

  top() { return this.stack[this.stack.length - 1]; }

  getMin() { return this.minStack[this.minStack.length - 1]; }
}`,
      steps: minStackSteps,
    },
    // 3. Evaluate RPN
    {
      id: "eval-rpn",
      title: "Evaluate Reverse Polish Notation",
      description: "Postfix: Push operands, apply operators to top two",
      difficulty: "medium",
      input: { tokens: ["2", "1", "+", "3", "*"] },
      output: 9,
      approach: "Push operands until an operator appears, then pop the most recent two operands in order, calculate, and push the result back.",
      code: `function evalRPN(tokens) {
  const stack = [];
  const ops = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => Math.trunc(a / b) };

  for (const token of tokens) {
    if (token in ops) {
      const b = stack.pop();
      const a = stack.pop();
      stack.push(ops[token](a, b));
    } else {
      stack.push(parseInt(token));
    }
  }
  return stack[0];
}`,
      steps: evalRPNSteps,
    },
    // 4. Daily Temperatures
    {
      id: "daily-temperatures",
      title: "Daily Temperatures",
      description: "Monotonic Stack: Decreasing stack for next greater element",
      difficulty: "medium",
      input: { temperatures: [73, 74, 75, 71, 69, 72, 76, 73] },
      output: [1, 1, 4, 2, 1, 1, 0, 0],
      approach: "Keep indices with unresolved temperatures in decreasing order. A warmer day resolves every smaller temperature at the stack top.",
      code: `function dailyTemperatures(temps) {
  const n = temps.length;
  const result = new Array(n).fill(0);
  const stack = [];

  for (let i = 0; i < n; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop();
      result[prev] = i - prev;
    }
    stack.push(i);
  }
  return result;
}`,
      steps: dailyTemperaturesSteps,
    },
    // 5. Car Fleet
    {
      id: "car-fleet",
      title: "Car Fleet",
      description: "Fleet Formation: Sort by position, count fleets with decreasing times",
      difficulty: "medium",
      input: { target: 10, positions: [6, 2, 8, 1, 7, 4], speeds: [3, 2, 4, 3, 2, 1] },
      output: 5,
      approach: "Process cars nearest the target first. A car that would arrive no later than the fleet ahead catches it; otherwise it starts a new fleet.",
      code: `function carFleet(target, positions, speeds) {
  const cars = positions.map((p, i) => ({
    pos: p,
    time: (target - p) / speeds[i]
  })).sort((a, b) => b.pos - a.pos);

  let fleets = 0;
  let maxTime = 0;

  for (const car of cars) {
    if (car.time > maxTime) {
      fleets++;
      maxTime = car.time;
    }
  }
  return fleets;
}`,
      steps: carFleetSteps,
    },
    // 6. Largest Rectangle
    {
      id: "largest-rectangle",
      title: "Largest Rectangle In Histogram",
      description: "Monotonic Stack: Increasing stack with sentinel for boundaries",
      difficulty: "hard",
      input: { heights: [2, 1, 5, 6, 2, 3] },
      output: 15,
      approach: "Maintain an increasing stack of bar indices. When a shorter bar appears, it fixes the right boundary for taller bars, so calculate their areas then.",
      code: `function largestRectangle(heights) {
  const h = [...heights, 0];
  const stack = [];
  let maxArea = 0;

  for (let i = 0; i < h.length; i++) {
    while (stack.length && h[i] < h[stack[stack.length - 1]]) {
      const height = h[stack.pop()];
      const width = stack.length ? i - stack[stack.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}`,
      steps: largestRectangleSteps,
    },
  ],
};
