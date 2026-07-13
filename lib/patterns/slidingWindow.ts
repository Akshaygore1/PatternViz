import type { Pattern, Step } from "./index";

// Helper to create array state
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

// ============================================================================
// 1. DYNAMIC SIZE - Best Time to Buy and Sell Stock
// Pattern: Single pass, tracking min price and max profit
// Key Insight: Profit = Current Price - Min Price So Far
// Time: O(n), Space: O(1)
// ============================================================================
const bestTimeStockSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Maximize profit by buying low and selling high. We need to find the largest difference between two numbers (buy first, sell later).",
    codeHighlightRange: { start: 1, end: 2 },
    highlights: { window: { left: 0, right: 0 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4]),
      windowSize: 1,
      hashMap: new Map<string | number, string | number>([
        ["minPrice", "Infinity"],
        ["maxProfit", 0],
      ]),
    },
  },
  {
    id: 1,
    title: "Day 0: Price 7",
    description:
      "Current price: 7. It's lower than minPrice (Infinity). Update minPrice = 7. Profit = 0.",
    codeHighlightRange: { start: 5, end: 6 },
    highlights: { window: { left: 0, right: 0 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4], [0]),
      windowSize: 1,
      hashMap: new Map<string | number, string | number>([
        ["minPrice", 7],
        ["maxProfit", 0],
      ]),
    },
  },
  {
    id: 2,
    title: "Day 1: Price 1",
    description:
      "Current price: 1. It's lower than minPrice (7). Update minPrice = 1. This is a new potential buying day.",
    codeHighlightRange: { start: 5, end: 6 },
    highlights: { window: { left: 1, right: 1 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4], [1]),
      windowSize: 1,
      hashMap: new Map<string | number, string | number>([
        ["minPrice", 1],
        ["maxProfit", 0],
      ]),
    },
  },
  {
    id: 3,
    title: "Day 2: Price 5",
    description:
      "Current price: 5. Higher than minPrice (1). Calculate profit: 5 - 1 = 4. 4 > maxProfit (0), so update maxProfit.",
    codeHighlightRange: { start: 7, end: 8 },
    highlights: { window: { left: 1, right: 2 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4], [2]),
      windowSize: 2,
      hashMap: new Map<string | number, string | number>([
        ["minPrice", 1],
        ["currentProfit", "5 - 1 = 4"],
        ["maxProfit", 4],
      ]),
    },
  },
  {
    id: 4,
    title: "Day 3: Price 3",
    description:
      "Current price: 3. Higher than minPrice (1). Profit: 3 - 1 = 2. 2 < maxProfit (4), ignore.",
    codeHighlightRange: { start: 7, end: 8 },
    highlights: { window: { left: 1, right: 3 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4], [3]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["minPrice", 1],
        ["currentProfit", "3 - 1 = 2"],
        ["maxProfit", 4],
      ]),
    },
  },
  {
    id: 5,
    title: "Day 4: Price 6",
    description:
      "Current price: 6. Higher than minPrice (1). Profit: 6 - 1 = 5. 5 > maxProfit (4), update maxProfit!",
    codeHighlightRange: { start: 7, end: 8 },
    highlights: { window: { left: 1, right: 4 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4], [4]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([
        ["minPrice", 1],
        ["currentProfit", "6 - 1 = 5"],
        ["maxProfit", 5],
      ]),
    },
  },
  {
    id: 6,
    title: "Day 5: Price 4",
    description:
      "Current price: 4. Higher than minPrice (1). Profit: 4 - 1 = 3. 3 < maxProfit (5), ignore.",
    codeHighlightRange: { start: 7, end: 8 },
    highlights: { window: { left: 1, right: 5 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4], [5]),
      windowSize: 5,
      hashMap: new Map<string | number, string | number>([
        ["minPrice", 1],
        ["currentProfit", "4 - 1 = 3"],
        ["maxProfit", 5],
      ]),
    },
  },
  {
    id: 7,
    title: "Result",
    description: "Finished scanning. Max profit found is 5 (Buy at 1, Sell at 6).",
    codeHighlightRange: { start: 10, end: 10 },
    highlights: { window: { left: 1, right: 4 } },
    state: {
      array: arr([7, 1, 5, 3, 6, 4], [], [1, 4]),
      windowSize: 5,
      result: 5,
    },
  },
];

// ============================================================================
// 2. DYNAMIC SIZE - Longest Substring Without Repeating Characters
// Pattern: Expand right, shrink left if duplicate found
// Key Insight: Use a Set/Map to track characters in current window
// Time: O(n), Space: O(min(m, n))
// ============================================================================
const longestSubstringSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description: "Start with empty window. Use a Set to track characters.",
    codeHighlightRange: { start: 1, end: 3 },
    highlights: { window: { left: 0, right: -1 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"]),
      windowSize: 0,
      hashMap: new Map<string | number, string | number>([["maxLen", 0]]),
    },
  },
  {
    id: 1,
    title: "Expand to 'a'",
    description: "Add 'a'. Not in set. Update maxLen = 1.",
    codeHighlightRange: { start: 6, end: 9 },
    highlights: { window: { left: 0, right: 0 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [0]),
      windowSize: 1,
      hashMap: new Map<string | number, string | number>([
        ["set", "{a}"],
        ["maxLen", 1],
      ]),
    },
  },
  {
    id: 2,
    title: "Expand to 'b'",
    description: "Add 'b'. Not in set. Update maxLen = 2.",
    codeHighlightRange: { start: 6, end: 9 },
    highlights: { window: { left: 0, right: 1 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [1]),
      windowSize: 2,
      hashMap: new Map<string | number, string | number>([
        ["set", "{a, b}"],
        ["maxLen", 2],
      ]),
    },
  },
  {
    id: 3,
    title: "Expand to 'c'",
    description: "Add 'c'. Not in set. Update maxLen = 3.",
    codeHighlightRange: { start: 6, end: 9 },
    highlights: { window: { left: 0, right: 2 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [2]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["set", "{a, b, c}"],
        ["maxLen", 3],
      ]),
    },
  },
  {
    id: 4,
    title: "Expand to 'a' - Duplicate!",
    description:
      "'a' is already in set! Window [a,b,c] + a. Invalid. Shrink from left until 'a' is removed.",
    codeHighlightRange: { start: 10, end: 13 },
    highlights: { window: { left: 0, right: 3 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [3]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([
        ["set", "{a, b, c}"],
        ["duplicate", "a"],
      ]),
    },
  },
  {
    id: 5,
    title: "Shrink Left",
    description:
      "Remove 'a' (index 0) from set. Move left pointer. Now window is [b,c,a]. Valid again.",
    codeHighlightRange: { start: 11, end: 12 },
    highlights: { window: { left: 1, right: 3 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [1, 2, 3]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["set", "{b, c, a}"],
        ["maxLen", 3],
      ]),
    },
  },
  {
    id: 6,
    title: "Expand to 'b' - Duplicate!",
    description:
      "'b' is in set. Window [b,c,a] + b. Invalid. Shrink from left.",
    codeHighlightRange: { start: 10, end: 13 },
    highlights: { window: { left: 1, right: 4 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [4]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([
        ["set", "{b, c, a}"],
        ["duplicate", "b"],
      ]),
    },
  },
  {
    id: 7,
    title: "Shrink Left",
    description:
      "Remove 'b' (index 1). Move left. Window [c,a,b]. Valid.",
    codeHighlightRange: { start: 11, end: 12 },
    highlights: { window: { left: 2, right: 4 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [2, 3, 4]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["set", "{c, a, b}"],
        ["maxLen", 3],
      ]),
    },
  },
  {
    id: 8,
    title: "Expand to 'c' - Duplicate!",
    description: "Add 'c'. Duplicate! Shrink left (remove 'c' at index 2).",
    codeHighlightRange: { start: 10, end: 13 },
    highlights: { window: { left: 2, right: 5 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [5]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([
        ["set", "{c, a, b}"],
        ["duplicate", "c"],
      ]),
    },
  },
  {
    id: 9,
    title: "Shrink & Valid",
    description: "After shrinking: Window [a,b,c]. Valid.",
    codeHighlightRange: { start: 11, end: 12 },
    highlights: { window: { left: 3, right: 5 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [3, 4, 5]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["set", "{a, b, c}"],
        ["maxLen", 3],
      ]),
    },
  },
  {
    id: 10,
    title: "Final Result",
    description: "Process remaining. Max length never exceeded 3.",
    codeHighlightRange: { start: 16, end: 16 },
    highlights: { window: { left: 3, right: 5 } },
    state: {
      array: arr(["a", "b", "c", "a", "b", "c", "b", "b"], [], [0, 1, 2]),
      windowSize: 3,
      result: 3,
    },
  },
];

// ============================================================================
// 3. SHRINKABLE - Longest Repeating Character Replacement
// Pattern: Expand right, shrink left only when (length - maxFreq) > k
// Key Insight: We don't need to shrink fully, just enough to satisfy condition
// Time: O(n), Space: O(26)
// ============================================================================
const characterReplacementSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Longest substring with same chars after replacing at most k=1 chars. Condition: windowSize - maxFreq <= k",
    codeHighlightRange: { start: 1, end: 3 },
    highlights: { window: { left: 0, right: -1 } },
    state: {
      array: arr(["A", "A", "B", "A", "B", "B", "A"]),
      windowSize: 0,
      hashMap: new Map<string | number, string | number>([
        ["k", 1],
        ["maxFreq", 0],
      ]),
    },
  },
  {
    id: 1,
    title: "Expand 'A', 'A'",
    description:
      "Expand to window [A,A]. Freq: {A:2}. maxFreq=2. Valid? 2 - 2 = 0 <= 1. Yes.",
    codeHighlightRange: { start: 5, end: 7 },
    highlights: { window: { left: 0, right: 1 } },
    state: {
      array: arr(["A", "A", "B", "A", "B", "B", "A"], [0, 1]),
      windowSize: 2,
      hashMap: new Map<string | number, string | number>([
        ["counts", "{A:2}"],
        ["maxFreq", 2],
        ["replace", 0],
      ]),
    },
  },
  {
    id: 2,
    title: "Expand 'B'",
    description:
      "Window [A,A,B]. Freq: {A:2, B:1}. maxFreq=2. Valid? 3 - 2 = 1 <= 1. Yes. Max length = 3.",
    codeHighlightRange: { start: 5, end: 7 },
    highlights: { window: { left: 0, right: 2 } },
    state: {
      array: arr(["A", "A", "B", "A", "B", "B", "A"], [2]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["counts", "{A:2, B:1}"],
        ["maxFreq", 2],
        ["replace", 1],
      ]),
    },
  },
  {
    id: 3,
    title: "Expand 'A'",
    description:
      "Window [A,A,B,A]. Freq: {A:3, B:1}. maxFreq=3. Valid? 4 - 3 = 1 <= 1. Yes. Max length = 4.",
    codeHighlightRange: { start: 5, end: 7 },
    highlights: { window: { left: 0, right: 3 } },
    state: {
      array: arr(["A", "A", "B", "A", "B", "B", "A"], [3]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([
        ["counts", "{A:3, B:1}"],
        ["maxFreq", 3],
        ["replace", 1],
      ]),
    },
  },
  {
    id: 4,
    title: "Expand 'B' - Invalid!",
    description:
      "Window [A,A,B,A,B]. Freq: {A:3, B:2}. maxFreq=3. Valid? 5 - 3 = 2 > 1. Invalid! Shrink from left.",
    codeHighlightRange: { start: 10, end: 13 },
    highlights: { window: { left: 0, right: 4 } },
    state: {
      array: arr(["A", "A", "B", "A", "B", "B", "A"], [4]),
      windowSize: 5,
      hashMap: new Map<string | number, string | number>([
        ["counts", "{A:3, B:2}"],
        ["maxFreq", 3],
        ["replace", 2],
      ]),
    },
  },
  {
    id: 5,
    title: "Shrink Left",
    description:
      "Remove 'A' (index 0). Window [A,B,A,B]. Freq: {A:2, B:2}. maxFreq=2. Valid? 4 - 2 = 2 > 1. Still invalid? Note: In optimized solution we shift window, not shrink fully, but conceptually we need to reduce window size.",
    codeHighlightRange: { start: 11, end: 12 },
    highlights: { window: { left: 1, right: 4 } },
    state: {
      array: arr(["A", "A", "B", "A", "B", "B", "A"], [1, 2, 3, 4]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([
        ["counts", "{A:2, B:2}"],
        ["maxFreq", 2], // Note: maxFreq technically doesn't decrease in optimized O(n)
        ["replace", 2],
      ]),
    },
  },
  {
    id: 6,
    title: "Result",
    description: "Max valid window size found was 4.",
    codeHighlightRange: { start: 15, end: 15 },
    state: {
      array: arr(["A", "A", "B", "A", "B", "B", "A"], [], [0, 1, 2, 3]),
      windowSize: 4,
      result: 4,
    },
  },
];

// ============================================================================
// 4. FIXED SIZE - Permutation in String
// Pattern: Fixed window size = pattern.length
// Key Insight: Compare character counts of window vs pattern
// Time: O(n), Space: O(1)
// ============================================================================
const permutationSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Check if s2 contains permutation of s1='abc'. Window size must be 3. Compare char counts.",
    codeHighlightRange: { start: 1, end: 4 },
    highlights: { window: { left: 0, right: 2 } },
    state: {
      array: arr(["b", "a", "n", "c", "b", "a"]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["target", "{a:1, b:1, c:1}"],
        ["window", "{b:1, a:1, n:1}"],
      ]),
    },
  },
  {
    id: 1,
    title: "Window [b,a,n]",
    description:
      "Counts: {b:1, a:1, n:1}. Matches target {a:1, b:1, c:1}? No ('n' extra, 'c' missing).",
    codeHighlightRange: { start: 6, end: 10 },
    highlights: { window: { left: 0, right: 2 } },
    state: {
      array: arr(["b", "a", "n", "c", "b", "a"], [0, 1, 2]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["match", "No"],
        ["diff", "-c, +n"],
      ]),
    },
  },
  {
    id: 2,
    title: "Slide Right -> [a,n,c]",
    description:
      "Remove 'b', add 'c'. Window [a,n,c]. Counts: {a:1, n:1, c:1}. Matches target? No ('n' extra, 'b' missing).",
    codeHighlightRange: { start: 11, end: 13 },
    highlights: { window: { left: 1, right: 3 } },
    state: {
      array: arr(["b", "a", "n", "c", "b", "a"], [1, 2, 3]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["match", "No"],
        ["diff", "-b, +n"],
      ]),
    },
  },
  {
    id: 3,
    title: "Slide Right -> [n,c,b]",
    description:
      "Remove 'a', add 'b'. Window [n,c,b]. Counts: {n:1, c:1, b:1}. Matches target? No.",
    codeHighlightRange: { start: 11, end: 13 },
    highlights: { window: { left: 2, right: 4 } },
    state: {
      array: arr(["b", "a", "n", "c", "b", "a"], [2, 3, 4]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["match", "No"],
        ["diff", "-a, +n"],
      ]),
    },
  },
  {
    id: 4,
    title: "Slide Right -> [c,b,a] - Match!",
    description:
      "Remove 'n', add 'a'. Window [c,b,a]. Counts: {c:1, b:1, a:1}. Matches target {a:1, b:1, c:1}? YES!",
    codeHighlightRange: { start: 9, end: 9 },
    highlights: { window: { left: 3, right: 5 } },
    state: {
      array: arr(["b", "a", "n", "c", "b", "a"], [], [3, 4, 5]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["match", "YES!"],
        ["window", "{c:1, b:1, a:1}"],
      ]),
      result: true,
    },
  },
];

// ============================================================================
// 5. DYNAMIC - Minimum Window Substring
// Pattern: Expand until valid, then shrink to minimize
// Key Insight: Track 'matches' count to know when valid
// Time: O(n), Space: O(1)
// ============================================================================
const minWindowSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description: "Goal: Find smallest substring containing 'ABC'. Target map: {A:1, B:1, C:1}.",
    codeHighlightRange: { start: 1, end: 3 },
    highlights: { window: { left: 0, right: -1 } },
    state: {
      array: arr(["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"]),
      windowSize: 0,
      hashMap: new Map<string | number, string | number>([["needed", 3]]),
    },
  },
  {
    id: 1,
    title: "Expand to include A",
    description: "Found 'A'. Matches needed: 2. Window: [A]",
    codeHighlightRange: { start: 8, end: 12 },
    highlights: { window: { left: 0, right: 0 } },
    state: {
      array: arr(["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"], [0]),
      windowSize: 1,
      hashMap: new Map<string | number, string | number>([["needed", 2], ["found", "A"]]),
    },
  },
  {
    id: 2,
    title: "Expand to include B",
    description: "Skipped D,O. Found 'B'. Matches needed: 1. Window: [A,D,O,B]",
    codeHighlightRange: { start: 8, end: 12 },
    highlights: { window: { left: 0, right: 3 } },
    state: {
      array: arr(["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"], [3]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([["needed", 1], ["found", "A,B"]]),
    },
  },
  {
    id: 3,
    title: "Expand to include C - Valid!",
    description: "Found 'C'. Matches needed: 0. Window valid! [A,D,O,B,E,C]. Now try to shrink.",
    codeHighlightRange: { start: 13, end: 13 },
    highlights: { window: { left: 0, right: 5 } },
    state: {
      array: arr(["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"], [5]),
      windowSize: 6,
      hashMap: new Map<string | number, string | number>([["needed", 0], ["valid", "Yes"]]),
    },
  },
  {
    id: 4,
    title: "Shrink Left",
    description: "Try to remove 'A'. 'A' is needed. Window becomes invalid if removed. Min window so far: [A...C] len 6. Move left to find next valid.",
    codeHighlightRange: { start: 14, end: 18 },
    highlights: { window: { left: 1, right: 5 } },
    state: {
      array: arr(["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"], [0], [0,1,2,3,4,5]),
      windowSize: 5,
      hashMap: new Map<string | number, string | number>([["needed", 1], ["removed", "A"]]),
    },
  },
  {
    id: 5,
    title: "Expand to next 'A'",
    description: "Continue expanding to find 'A'. Found 'B', 'A'. New valid window ending at 10.",
    codeHighlightRange: { start: 8, end: 12 },
    highlights: { window: { left: 1, right: 10 } },
    state: {
      array: arr(["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"], [10]),
      windowSize: 10,
      hashMap: new Map<string | number, string | number>([["needed", 0], ["valid", "Yes"]]),
    },
  },
  {
    id: 6,
    title: "Shrink to Minimize",
    description: "Shrink from left. Remove D,O,B,E,C,O,D,E... until strictly needed. Found smaller window [B,A,N,C] len 4. Wait, B and C and A are all there. 'BANC' contains A,B,C.",
    codeHighlightRange: { start: 14, end: 18 },
    highlights: { window: { left: 9, right: 12 } },
    state: {
      array: arr(["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"], [], [9, 10, 11, 12]),
      windowSize: 4,
      hashMap: new Map<string | number, string | number>([["minWindow", "BANC"], ["len", 4]]),
      result: "BANC"
    },
  },
];

// ============================================================================
// 6. DEQUE - Sliding Window Maximum
// Pattern: Monotonic Decreasing Queue
// Key Insight: Keep indices of decreasing elements. Front is always max.
// Time: O(n), Space: O(k)
// ============================================================================
const slidingWindowMaxSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description: "Goal: Find max in every window of size k=3. Use Deque to store indices of potential max values.",
    codeHighlightRange: { start: 1, end: 3 },
    highlights: { window: { left: 0, right: 2 } },
    state: {
      array: arr([1, 3, -1, -3, 5, 3, 6, 7]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([["deque", "[]"]]),
    },
  },
  {
    id: 1,
    title: "Process 1, 3",
    description: "Add 1. Then 3 > 1, so pop 1. Deque: [3(idx 1)].",
    codeHighlightRange: { start: 6, end: 8 },
    highlights: { window: { left: 0, right: 1 } },
    state: {
      array: arr([1, 3, -1, -3, 5, 3, 6, 7], [1]),
      windowSize: 2,
      hashMap: new Map<string | number, string | number>([["deque", "[1 (val 3)]"]]),
    },
  },
  {
    id: 2,
    title: "Process -1 -> First Window Max",
    description: "Add -1. < 3, so keep. Deque: [1, 2]. Window [0,2] complete. Max is nums[deque[0]] = 3.",
    codeHighlightRange: { start: 12, end: 13 },
    highlights: { window: { left: 0, right: 2 } },
    state: {
      array: arr([1, 3, -1, -3, 5, 3, 6, 7], [2]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["deque", "[1, 2] -> values [3, -1]"],
        ["max", 3],
      ]),
      result: [3],
    },
  },
  {
    id: 3,
    title: "Slide -> Process -3",
    description: "Window [3, -1, -3]. Add -3. Deque: [1, 2, 3]. Max is 3.",
    codeHighlightRange: { start: 12, end: 13 },
    highlights: { window: { left: 1, right: 3 } },
    state: {
      array: arr([1, 3, -1, -3, 5, 3, 6, 7], [3]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["deque", "[1, 2, 3]"],
        ["max", 3],
      ]),
      result: [3, 3],
    },
  },
  {
    id: 4,
    title: "Slide -> Process 5",
    description: "Window [-1, -3, 5]. 5 > -3 (pop), 5 > -1 (pop), 5 > 3 (pop). Deque: [4]. Max is 5.",
    codeHighlightRange: { start: 6, end: 8 },
    highlights: { window: { left: 2, right: 4 } },
    state: {
      array: arr([1, 3, -1, -3, 5, 3, 6, 7], [4]),
      windowSize: 3,
      hashMap: new Map<string | number, string | number>([
        ["deque", "[4] (val 5)"],
        ["max", 5],
      ]),
      result: [3, 3, 5],
    },
  },
  {
    id: 5,
    title: "Result",
    description: "Continue process. Final Max Sliding Window: [3, 3, 5, 5, 6, 7]",
    codeHighlightRange: { start: 15, end: 15 },
    state: {
      array: arr([1, 3, -1, -3, 5, 3, 6, 7], [], [0, 1, 4, 6, 7]),
      windowSize: 3,
      result: [3, 3, 5, 5, 6, 7],
    },
  },
];

export const slidingWindowPattern: Pattern = {
  id: "sliding-window",
  title: "Sliding Window",
  description: "Maintain a window of elements to satisfy constraints",
  icon: "🪟",
  examples: [
    {
      id: "best-time-stock",
      title: "Best Time to Buy and Sell Stock",
      description: "One Pass: Find max difference between current and min price",
      difficulty: "easy",
      input: { prices: [7, 1, 5, 3, 6, 4] },
      output: 5,
      approach: "Scan once while remembering the cheapest earlier price. Each new price is a possible selling day, so compare its profit with the best profit so far.",
      code: `function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else if (prices[i] - minPrice > maxProfit) {
      maxProfit = prices[i] - minPrice;
    }
  }
  return maxProfit;
}`,
      steps: bestTimeStockSteps,
    },
    {
      id: "longest-substring",
      title: "Longest Substring Without Repeating",
      description: "Dynamic Window: Expand right, shrink left on duplicate",
      difficulty: "medium",
      input: { s: "abcabcbb" },
      output: 3,
      approach: "Expand the window to include each character. If a duplicate makes it invalid, move the left edge until every character is unique again.",
      code: `function lengthOfLongestSubstring(s) {
  const set = new Set();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      steps: longestSubstringSteps,
    },
    {
      id: "longest-repeating-char-replacement",
      title: "Longest Repeating Character Replacement",
      description: "Valid Window: len - maxFreq <= k",
      difficulty: "medium",
      input: { s: "AABABBA", k: 1 },
      output: 4,
      approach: "Keep character counts in the current window. It is valid whenever the non-majority characters are no more than k replacements, otherwise shrink it.",
      code: `function characterReplacement(s, k) {
  const count = new Map();
  let left = 0, maxFreq = 0, maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    count.set(s[right], (count.get(s[right]) || 0) + 1);
    maxFreq = Math.max(maxFreq, count.get(s[right]));

    if ((right - left + 1) - maxFreq > k) {
      count.set(s[left], count.get(s[left]) - 1);
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      steps: characterReplacementSteps,
    },
    {
      id: "permutation-in-string",
      title: "Permutation in String",
      description: "Fixed Window: Check if window matches char counts",
      difficulty: "medium",
      input: { s1: "abc", s2: "bancba" },
      output: true,
      approach: "A permutation must have the same character counts and length. Slide a fixed-size window across s2 and compare its counts with s1.",
      code: `function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const needed = new Map();
  const window = new Map();
  for (const char of s1) needed.set(char, (needed.get(char) || 0) + 1);

  let left = 0;
  for (let right = 0; right < s2.length; right++) {
    const added = s2[right];
    window.set(added, (window.get(added) || 0) + 1);
    if (right - left + 1 > s1.length) {
      const removed = s2[left++];
      window.set(removed, window.get(removed) - 1);
      if (window.get(removed) === 0) window.delete(removed);
    }
    if (right - left + 1 === s1.length &&
        [...needed].every(([char, count]) => window.get(char) === count)) {
      return true;
    }
  }
  return false;
}`,
      steps: permutationSteps,
    },
    {
      id: "minimum-window-substring",
      title: "Minimum Window Substring",
      description: "Dynamic: Expand until valid, then shrink",
      difficulty: "hard",
      input: { s: "ADOBECODEBANC", t: "ABC" },
      output: "BANC",
      approach: "Expand until the window covers every required character, then shrink from the left while it remains valid to keep the smallest candidate.",
      code: `function minWindow(s, t) {
  if (!t || t.length > s.length) return "";
  const tMap = new Map();
  const window = new Map();
  for (const char of t) tMap.set(char, (tMap.get(char) || 0) + 1);
  let left = 0, minLen = Infinity, start = 0;
  let required = tMap.size, formed = 0;

  for (let right = 0; right < s.length; right++) {
    const added = s[right];
    window.set(added, (window.get(added) || 0) + 1);
    if (tMap.has(added) && window.get(added) === tMap.get(added)) formed++;
    while (formed === required && left <= right) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        start = left;
      }
      const removed = s[left];
      window.set(removed, window.get(removed) - 1);
      if (tMap.has(removed) && window.get(removed) < tMap.get(removed)) formed--;
      left++;
    }
  }
  return minLen === Infinity ? "" : s.substring(start, start + minLen);
}`,
      steps: minWindowSteps,
    },
    {
      id: "sliding-window-maximum",
      title: "Sliding Window Maximum",
      description: "Deque: Monotonic decreasing queue for max tracking",
      difficulty: "hard",
      input: { nums: [1,3,-1,-3,5,3,6,7], k: 3 },
      output: [3, 3, 5, 5, 6, 7],
      approach: "Maintain a decreasing deque of useful indices. Remove expired indices and smaller values, leaving the maximum for each window at the front.",
      code: `function maxSlidingWindow(nums, k) {
  const q = []; // stores indices
  const res = [];

  for (let i = 0; i < nums.length; i++) {
    while (q.length && nums[q[q.length-1]] <= nums[i]) {
      q.pop();
    }
    q.push(i);
    if (q[0] === i - k) q.shift();
    if (i >= k - 1) res.push(nums[q[0]]);
  }
  return res;
}`,
      steps: slidingWindowMaxSteps,
    },
  ],
};
