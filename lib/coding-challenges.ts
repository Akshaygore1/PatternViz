import type { CodingChallenge, CodingTest, JsonValue, TestComparison } from "./case-types";

type Sample = { args: JsonValue[]; expected: JsonValue; label?: string };

function functionChallenge(
  entryPoint: string,
  params: string[],
  samples: Sample[],
  comparison: TestComparison = "exact",
  starterCode?: string,
): CodingChallenge {
  const tests: CodingTest[] = samples.map((sample, index) => ({
    id: `test-${index + 1}`,
    label: sample.label ?? (index < 2 ? `Sample ${index + 1}` : `Edge protocol ${index - 1}`),
    visibility: index < 2 ? "sample" : "locked",
    args: sample.args,
    expected: sample.expected,
    comparison,
  }));
  return {
    language: "javascript",
    runnerKind: "function",
    entryPoint,
    starterCode: starterCode ?? `function ${entryPoint}(${params.join(", ")}) {\n  // Build your solution here.\n}\n`,
    tests,
  };
}

function classChallenge(
  entryPoint: string,
  starterCode: string,
  samples: Array<{ operations: { method: string; args: JsonValue[] }[]; expected: JsonValue; label?: string }>,
): CodingChallenge {
  return {
    language: "javascript",
    runnerKind: "class",
    entryPoint,
    starterCode,
    tests: samples.map((sample, index) => ({
      id: `test-${index + 1}`,
      label: sample.label ?? (index < 2 ? `Sample ${index + 1}` : `Edge protocol ${index - 1}`),
      visibility: index < 2 ? "sample" : "locked",
      operations: sample.operations,
      expected: sample.expected,
    })),
  };
}

const valid4 = [["1", "2", "3", "4"], ["3", "4", "1", "2"], ["2", "1", "4", "3"], ["4", "3", "2", "1"]];
const dots4 = [[".", ".", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."]];

export const codingChallenges: Record<string, CodingChallenge> = {
  "two-sum": functionChallenge("twoSum", ["nums", "target"], [
    { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
    { args: [[3, 2, 4], 6], expected: [1, 2] },
    { args: [[3, 3], 6], expected: [0, 1] },
    { args: [[-3, 4, 3, 90], 0], expected: [0, 2] },
    { args: [[1, 5, 8, 10], 15], expected: [1, 3] },
  ]),
  "valid-palindrome": functionChallenge("isPalindrome", ["s"], [
    { args: ["racecar"], expected: true },
    { args: ["A man, a plan, a canal: Panama"], expected: true },
    { args: ["race a car"], expected: false },
    { args: ["0P"], expected: false },
    { args: [".,"], expected: true },
  ]),
  "longest-substring": functionChallenge("lengthOfLongestSubstring", ["s"], [
    { args: ["abcabcbb"], expected: 3 }, { args: ["bbbbb"], expected: 1 },
    { args: [""], expected: 0 }, { args: ["pwwkew"], expected: 3 }, { args: ["dvdf"], expected: 3 },
  ]),
  "valid-parentheses": functionChallenge("isValid", ["s"], [
    { args: ["()[]{}"], expected: true }, { args: ["([{}])"], expected: true },
    { args: ["(]"], expected: false }, { args: ["([)]"], expected: false }, { args: [""], expected: true },
  ]),
  "binary-search-basic": functionChallenge("binarySearch", ["nums", "target"], [
    { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 }, { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
    { args: [[5], 5], expected: 0 }, { args: [[5], -5], expected: -1 }, { args: [[1, 2, 3, 4], 1], expected: 0 },
  ]),
  "contains-duplicate": functionChallenge("containsDuplicate", ["nums"], [
    { args: [[1, 2, 3, 1]], expected: true }, { args: [[1, 2, 3, 4]], expected: false },
    { args: [[]], expected: false }, { args: [[1, 1]], expected: true }, { args: [[-1, -2, -1]], expected: true },
  ]),
  "top-k-frequent": functionChallenge("topKFrequent", ["nums", "k"], [
    { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] }, { args: [[1], 1], expected: [1] },
    { args: [[4, 4, 4, 3, 3, 2], 1], expected: [4] }, { args: [[-1, -1, 2, 2, 2, 3], 2], expected: [-1, 2] }, { args: [[5, 5, 6], 2], expected: [5, 6] },
  ], "unordered"),
  "group-anagrams": functionChallenge("groupAnagrams", ["strs"], [
    { args: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]] },
    { args: [[""]], expected: [[""]] }, { args: [["a"]], expected: [["a"]] },
    { args: [["ab", "ba", "abc", "cab"]], expected: [["ab", "ba"], ["abc", "cab"]] }, { args: [["x", "x"]], expected: [["x", "x"]] },
  ], "unordered"),
  "product-except-self": functionChallenge("productExceptSelf", ["nums"], [
    { args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] }, { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
    { args: [[2, 3]], expected: [3, 2] }, { args: [[0, 0]], expected: [0, 0] }, { args: [[1, -1, 1, -1]], expected: [1, -1, 1, -1] },
  ]),
  "bucket-sort-frequent": functionChallenge("topKFrequent", ["nums", "k"], [
    { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] }, { args: [[7, 7, 8], 1], expected: [7] },
    { args: [[4], 1], expected: [4] }, { args: [[2, 2, 3, 3, 3, 4], 2], expected: [2, 3] }, { args: [[-2, -2, -2, 9, 9, 1], 2], expected: [-2, 9] },
  ], "unordered"),
  "valid-sudoku": functionChallenge("isValidSudoku", ["board"], [
    { args: [valid4], expected: true }, { args: [[["1", "1", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."]]], expected: false },
    { args: [dots4], expected: true }, { args: [[["1", ".", ".", "."], ["1", ".", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."]]], expected: false }, { args: [[["1", ".", ".", "."], [".", "1", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."]]], expected: false },
  ]),
  "encode-decode-strings": functionChallenge("encode", ["strs"], [
    { args: [["hello", "world"]], expected: "5#hello5#world" }, { args: [[""]], expected: "0#" },
    { args: [[]], expected: "" }, { args: [["a#b", "c"]], expected: "3#a#b1#c" }, { args: [["12", "", "xyz"]], expected: "2#120#3#xyz" },
  ], "exact", "function encode(strs) {\n  // Return one unambiguous encoded string.\n}\n\nfunction decode(str) {\n  // Restore the original strings.\n}\n"),
  "longest-consecutive": functionChallenge("longestConsecutive", ["nums"], [
    { args: [[100, 4, 200, 1, 3, 2]], expected: 4 }, { args: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9 },
    { args: [[]], expected: 0 }, { args: [[1, 2, 0, 1]], expected: 3 }, { args: [[10]], expected: 1 },
  ]),
  "two-sum-ii": functionChallenge("twoSum", ["nums", "target"], [
    { args: [[2, 7, 11, 15], 9], expected: [0, 1] }, { args: [[2, 3, 4], 6], expected: [0, 2] },
    { args: [[-1, 0], -1], expected: [0, 1] }, { args: [[1, 2, 3, 4, 5], 9], expected: [3, 4] }, { args: [[1, 5, 8, 12], 13], expected: [0, 3] },
  ]),
  "three-sum": functionChallenge("threeSum", ["nums"], [
    { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] }, { args: [[0, 1, 1]], expected: [] },
    { args: [[0, 0, 0]], expected: [[0, 0, 0]] }, { args: [[-2, 0, 1, 1, 2]], expected: [[-2, 0, 2], [-2, 1, 1]] }, { args: [[]], expected: [] },
  ], "unordered"),
  "container-with-most-water": functionChallenge("maxArea", ["height"], [
    { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 }, { args: [[1, 1]], expected: 1 },
    { args: [[4, 3, 2, 1, 4]], expected: 16 }, { args: [[1, 2, 1]], expected: 2 }, { args: [[2, 3, 4, 5, 18, 17, 6]], expected: 17 },
  ]),
  "trapping-rain-water": functionChallenge("trap", ["height"], [
    { args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6 }, { args: [[4, 2, 0, 3, 2, 5]], expected: 9 },
    { args: [[]], expected: 0 }, { args: [[1, 2, 3]], expected: 0 }, { args: [[3, 0, 3]], expected: 3 },
  ]),
  "best-time-stock": functionChallenge("maxProfit", ["prices"], [
    { args: [[7, 1, 5, 3, 6, 4]], expected: 5 }, { args: [[7, 6, 4, 3, 1]], expected: 0 },
    { args: [[1]], expected: 0 }, { args: [[2, 4, 1]], expected: 2 }, { args: [[3, 2, 6, 5, 0, 3]], expected: 4 },
  ]),
  "longest-repeating-char-replacement": functionChallenge("characterReplacement", ["s", "k"], [
    { args: ["ABAB", 2], expected: 4 }, { args: ["AABABBA", 1], expected: 4 },
    { args: ["AAAA", 0], expected: 4 }, { args: ["ABCDE", 1], expected: 2 }, { args: ["", 3], expected: 0 },
  ]),
  "permutation-in-string": functionChallenge("checkInclusion", ["s1", "s2"], [
    { args: ["ab", "eidbaooo"], expected: true }, { args: ["ab", "eidboaoo"], expected: false },
    { args: ["adc", "dcda"], expected: true }, { args: ["hello", "ooolleoooleh"], expected: false }, { args: ["a", "a"], expected: true },
  ]),
  "minimum-window-substring": functionChallenge("minWindow", ["s", "t"], [
    { args: ["ADOBECODEBANC", "ABC"], expected: "BANC" }, { args: ["a", "a"], expected: "a" },
    { args: ["a", "aa"], expected: "" }, { args: ["aa", "aa"], expected: "aa" }, { args: ["ab", "b"], expected: "b" },
  ]),
  "sliding-window-maximum": functionChallenge("maxSlidingWindow", ["nums", "k"], [
    { args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7] }, { args: [[1], 1], expected: [1] },
    { args: [[9, 8, 7], 2], expected: [9, 8] }, { args: [[1, -1], 1], expected: [1, -1] }, { args: [[4, 2, 12, 3], 4], expected: [12] },
  ]),
  "min-stack": classChallenge("MinStack", "class MinStack {\n  constructor() {\n    // Initialize your storage.\n  }\n\n  push(val) {}\n  pop() {}\n  top() {}\n  getMin() {}\n}\n", [
    { operations: [{ method: "push", args: [3] }, { method: "push", args: [2] }, { method: "push", args: [1] }, { method: "pop", args: [] }, { method: "getMin", args: [] }], expected: [null, null, null, null, 2] },
    { operations: [{ method: "push", args: [-2] }, { method: "push", args: [0] }, { method: "push", args: [-3] }, { method: "getMin", args: [] }, { method: "pop", args: [] }, { method: "top", args: [] }, { method: "getMin", args: [] }], expected: [null, null, null, -3, null, 0, -2] },
    { operations: [{ method: "push", args: [1] }, { method: "push", args: [1] }, { method: "pop", args: [] }, { method: "getMin", args: [] }], expected: [null, null, null, 1] },
    { operations: [{ method: "push", args: [5] }, { method: "top", args: [] }, { method: "getMin", args: [] }], expected: [null, 5, 5] },
    { operations: [{ method: "push", args: [2] }, { method: "push", args: [-1] }, { method: "push", args: [3] }, { method: "getMin", args: [] }], expected: [null, null, null, -1] },
  ]),
  "eval-rpn": functionChallenge("evalRPN", ["tokens"], [
    { args: [["2", "1", "+", "3", "*"]], expected: 9 }, { args: [["4", "13", "5", "/", "+"]], expected: 6 },
    { args: [["3"]], expected: 3 }, { args: [["7", "-3", "/"]], expected: -2 }, { args: [["5", "2", "-"]], expected: 3 },
  ]),
  "daily-temperatures": functionChallenge("dailyTemperatures", ["temperatures"], [
    { args: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0] }, { args: [[30, 40, 50, 60]], expected: [1, 1, 1, 0] },
    { args: [[30, 60, 90]], expected: [1, 1, 0] }, { args: [[90, 80, 70]], expected: [0, 0, 0] }, { args: [[70]], expected: [0] },
  ]),
  "car-fleet": functionChallenge("carFleet", ["target", "positions", "speeds"], [
    { args: [12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]], expected: 3 }, { args: [10, [3], [3]], expected: 1 },
    { args: [100, [0, 2, 4], [4, 2, 1]], expected: 1 }, { args: [10, [6, 2, 8, 1, 7, 4], [3, 2, 4, 1, 2, 3]], expected: 5 }, { args: [20, [5, 10], [1, 1]], expected: 2 },
  ]),
  "largest-rectangle": functionChallenge("largestRectangle", ["heights"], [
    { args: [[2, 1, 5, 6, 2, 3]], expected: 10 }, { args: [[2, 4]], expected: 4 },
    { args: [[]], expected: 0 }, { args: [[1]], expected: 1 }, { args: [[2, 2, 2]], expected: 6 },
  ]),
  "search-2d-matrix": functionChallenge("searchMatrix", ["matrix", "target"], [
    { args: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3], expected: true }, { args: [[[1, 3, 5, 7], [10, 11, 16, 20]], 13], expected: false },
    { args: [[[1]], 1], expected: true }, { args: [[[1]], 2], expected: false }, { args: [[[1, 2], [3, 4]], 4], expected: true },
  ]),
  "koko-eating-bananas": functionChallenge("minEatingSpeed", ["piles", "h"], [
    { args: [[3, 6, 7, 11], 8], expected: 4 }, { args: [[30, 11, 23, 4, 20], 5], expected: 30 },
    { args: [[30, 11, 23, 4, 20], 6], expected: 23 }, { args: [[1, 1, 1], 3], expected: 1 }, { args: [[312884470], 968709470], expected: 1 },
  ]),
  "find-min-rotated": functionChallenge("findMin", ["nums"], [
    { args: [[3, 4, 5, 1, 2]], expected: 1 }, { args: [[4, 5, 6, 7, 0, 1, 2]], expected: 0 },
    { args: [[11, 13, 15, 17]], expected: 11 }, { args: [[2, 1]], expected: 1 }, { args: [[1]], expected: 1 },
  ]),
  "search-rotated": functionChallenge("search", ["nums", "target"], [
    { args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 }, { args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 },
    { args: [[1], 0], expected: -1 }, { args: [[1], 1], expected: 0 }, { args: [[5, 1, 3], 3], expected: 2 },
  ]),
  "time-kv-store": classChallenge("TimeMap", "class TimeMap {\n  constructor() {\n    // Initialize key storage.\n  }\n\n  set(key, value, timestamp) {}\n  get(key, timestamp) {}\n}\n", [
    { operations: [{ method: "set", args: ["foo", "bar", 1] }, { method: "get", args: ["foo", 1] }, { method: "get", args: ["foo", 3] }], expected: [null, "bar", "bar"] },
    { operations: [{ method: "set", args: ["foo", "bar", 1] }, { method: "set", args: ["foo", "bar2", 4] }, { method: "get", args: ["foo", 4] }, { method: "get", args: ["foo", 5] }], expected: [null, null, "bar2", "bar2"] },
    { operations: [{ method: "get", args: ["missing", 10] }], expected: [""] },
    { operations: [{ method: "set", args: ["a", "x", 2] }, { method: "get", args: ["a", 1] }], expected: [null, ""] },
    { operations: [{ method: "set", args: ["a", "x", 1] }, { method: "set", args: ["b", "y", 1] }, { method: "get", args: ["a", 1] }, { method: "get", args: ["b", 1] }], expected: [null, null, "x", "y"] },
  ]),
  "median-two-arrays": functionChallenge("findMedian", ["nums1", "nums2"], [
    { args: [[1, 3], [2]], expected: 2 }, { args: [[1, 2], [3, 4]], expected: 2.5 },
    { args: [[0, 0], [0, 0]], expected: 0 }, { args: [[], [1]], expected: 1 }, { args: [[2], []], expected: 2 },
  ], "numeric"),
};
