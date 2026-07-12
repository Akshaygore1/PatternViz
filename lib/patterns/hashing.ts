import type { Pattern, Step } from "./index";

// Helper to create array state for numbers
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

// ============================================================================
// 1. COMPLEMENT LOOKUP - Two Sum
// Pattern: For each element, look for its complement in the hash map
// Time: O(n), Space: O(n)
// ============================================================================
const twoSumSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find two numbers that add to target (9). Use hash map to store {number: index} for O(1) complement lookup.",
    codeHighlightRange: { start: 1, end: 2 },
    state: {
      array: arr([2, 7, 11, 15]),
      hashMap: new Map(),
    },
  },
  {
    id: 1,
    title: "Process index 0",
    description:
      "Current: 2. Complement needed: 9 - 2 = 7. Check map for 7 → Not found. Store {2: 0} in map.",
    codeHighlightRange: { start: 4, end: 8 },
    state: {
      array: arr([2, 7, 11, 15], [0]),
      hashMap: new Map([[2, 0]]),
    },
  },
  {
    id: 2,
    title: "Process index 1 - Found!",
    description:
      "Current: 7. Complement needed: 9 - 7 = 2. Check map for 2 → Found at index 0! Return [0, 1].",
    codeHighlightRange: { start: 5, end: 7 },
    state: {
      array: arr([2, 7, 11, 15], [], [0, 1]),
      hashMap: new Map([[2, 0]]),
      result: [0, 1],
    },
  },
];

// ============================================================================
// 2. SEEN / EXISTENCE CHECK - Contains Duplicate
// Pattern: Use hash set to track seen elements for O(1) duplicate detection
// Time: O(n), Space: O(n)
// ============================================================================
const containsDuplicateSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Check if any value appears at least twice. Use hash set for O(1) existence checks.",
    codeHighlightRange: { start: 1, end: 2 },
    state: {
      array: arr([1, 2, 3, 1]),
      hashMap: new Map(),
    },
  },
  {
    id: 1,
    title: "Check 1",
    description: "Is 1 in set? No → Add 1 to set. Continue.",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      array: arr([1, 2, 3, 1], [0]),
      hashMap: new Map([[1, "✓"]]),
    },
  },
  {
    id: 2,
    title: "Check 2",
    description: "Is 2 in set? No → Add 2 to set. Continue.",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      array: arr([1, 2, 3, 1], [1]),
      hashMap: new Map([
        [1, "✓"],
        [2, "✓"],
      ]),
    },
  },
  {
    id: 3,
    title: "Check 3",
    description: "Is 3 in set? No → Add 3 to set. Continue.",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      array: arr([1, 2, 3, 1], [2]),
      hashMap: new Map([
        [1, "✓"],
        [2, "✓"],
        [3, "✓"],
      ]),
    },
  },
  {
    id: 4,
    title: "Found Duplicate!",
    description:
      "Is 1 in set? Yes! Duplicate found at indices 0 and 3. Return true.",
    codeHighlightRange: { start: 4, end: 5 },
    state: {
      array: arr([1, 2, 3, 1], [], [0, 3]),
      hashMap: new Map([
        [1, "✓"],
        [2, "✓"],
        [3, "✓"],
      ]),
      result: true,
    },
  },
];

// ============================================================================
// 3. FREQUENCY COUNTING - Top K Frequent Elements
// Pattern: Count occurrences using hash map, then sort/heap to find top k
// Time: O(n log n), Space: O(n)
// ============================================================================
const topKFrequentSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find the k=2 most frequent elements. First, count frequencies using a hash map.",
    codeHighlightRange: { start: 1, end: 2 },
    state: {
      array: arr([1, 1, 1, 2, 2, 3]),
      hashMap: new Map(),
    },
  },
  {
    id: 1,
    title: "Count frequencies (1/3)",
    description: "Process 1s: Count three occurrences → {1: 3}",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      array: arr([1, 1, 1, 2, 2, 3], [0, 1, 2]),
      hashMap: new Map([[1, 3]]),
    },
  },
  {
    id: 2,
    title: "Count frequencies (2/3)",
    description: "Process 2s: Count two occurrences → {1: 3, 2: 2}",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      array: arr([1, 1, 1, 2, 2, 3], [3, 4]),
      hashMap: new Map([
        [1, 3],
        [2, 2],
      ]),
    },
  },
  {
    id: 3,
    title: "Count frequencies (3/3)",
    description: "Process 3: Count one occurrence → {1: 3, 2: 2, 3: 1}",
    codeHighlightRange: { start: 4, end: 6 },
    state: {
      array: arr([1, 1, 1, 2, 2, 3], [5]),
      hashMap: new Map([
        [1, 3],
        [2, 2],
        [3, 1],
      ]),
    },
  },
  {
    id: 4,
    title: "Sort by frequency",
    description:
      "Sort entries by frequency descending: [(1,3), (2,2), (3,1)]. Top k=2 are 1 and 2.",
    codeHighlightRange: { start: 8, end: 10 },
    state: {
      array: arr([1, 1, 1, 2, 2, 3], [], [0, 1, 2, 3, 4]),
      hashMap: new Map([
        [1, 3],
        [2, 2],
      ]),
      result: [1, 2],
    },
  },
];

// ============================================================================
// 4. CANONICAL REPRESENTATION - Group Anagrams
// Pattern: Use sorted string as key to group words with same characters
// Time: O(n * k log k) where k is max word length, Space: O(n)
// ============================================================================
const groupAnagramsSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      'Goal: Group words that are anagrams. Key insight: Anagrams have the same sorted characters. "eat" → "aet"',
    state: {
      array: arr(["eat", "tea", "tan", "ate", "nat", "bat"]),
      hashMap: new Map(),
    },
  },
  {
    id: 1,
    title: 'Process "eat"',
    description: 'Sort "eat" → "aet". Create group with key "aet" → ["eat"]',
    state: {
      array: arr(["eat", "tea", "tan", "ate", "nat", "bat"], [0]),
      hashMap: new Map([["aet", "eat"]]),
    },
  },
  {
    id: 2,
    title: 'Process "tea"',
    description:
      'Sort "tea" → "aet". Key exists! Add to group "aet" → ["eat", "tea"]',
    state: {
      array: arr(["eat", "tea", "tan", "ate", "nat", "bat"], [1]),
      hashMap: new Map([["aet", "eat,tea"]]),
    },
  },
  {
    id: 3,
    title: 'Process "tan"',
    description: 'Sort "tan" → "ant". New key! Create group "ant" → ["tan"]',
    state: {
      array: arr(["eat", "tea", "tan", "ate", "nat", "bat"], [2]),
      hashMap: new Map([
        ["aet", "eat,tea"],
        ["ant", "tan"],
      ]),
    },
  },
  {
    id: 4,
    title: 'Process "ate"',
    description:
      'Sort "ate" → "aet". Key exists! Add → "aet" → ["eat", "tea", "ate"]',
    state: {
      array: arr(["eat", "tea", "tan", "ate", "nat", "bat"], [3]),
      hashMap: new Map([
        ["aet", "eat,tea,ate"],
        ["ant", "tan"],
      ]),
    },
  },
  {
    id: 5,
    title: 'Process "nat"',
    description: 'Sort "nat" → "ant". Key exists! Add → "ant" → ["tan", "nat"]',
    state: {
      array: arr(["eat", "tea", "tan", "ate", "nat", "bat"], [4]),
      hashMap: new Map([
        ["aet", "eat,tea,ate"],
        ["ant", "tan,nat"],
      ]),
    },
  },
  {
    id: 6,
    title: 'Process "bat"',
    description: 'Sort "bat" → "abt". New key! Create group "abt" → ["bat"]',
    state: {
      array: arr(["eat", "tea", "tan", "ate", "nat", "bat"], [5]),
      hashMap: new Map([
        ["aet", "eat,tea,ate"],
        ["ant", "tan,nat"],
        ["abt", "bat"],
      ]),
    },
  },
  {
    id: 7,
    title: "Return grouped anagrams",
    description:
      'Extract all groups: [["eat","tea","ate"], ["tan","nat"], ["bat"]]',
    state: {
      array: arr(
        ["eat", "tea", "tan", "ate", "nat", "bat"],
        [],
        [0, 1, 2, 3, 4, 5]
      ),
      hashMap: new Map([
        ["aet", "eat,tea,ate"],
        ["ant", "tan,nat"],
        ["abt", "bat"],
      ]),
      result: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
    },
  },
];

// ============================================================================
// 5. PREFIX & SUFFIX ACCUMULATION - Product of Array Except Self
// Pattern: Pre-compute prefix and suffix products, then combine
// Time: O(n), Space: O(n)
// ============================================================================
const productExceptSelfSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: For each index, compute product of all elements except self. Use prefix and suffix products.",
    state: {
      array: arr([1, 2, 3, 4]),
      hashMap: new Map([
        ["prefix", "[]"],
        ["suffix", "[]"],
      ]),
    },
  },
  {
    id: 1,
    title: "Build prefix products",
    description:
      "Prefix[i] = product of all elements before i. prefix[0]=1, prefix[1]=1, prefix[2]=1×2=2, prefix[3]=1×2×3=6",
    state: {
      array: arr([1, 2, 3, 4], [0, 1, 2, 3]),
      hashMap: new Map([
        ["prefix[0]", 1],
        ["prefix[1]", 1],
        ["prefix[2]", 2],
        ["prefix[3]", 6],
      ]),
    },
  },
  {
    id: 2,
    title: "Build suffix products",
    description:
      "Suffix[i] = product of all elements after i. suffix[3]=1, suffix[2]=4, suffix[1]=4×3=12, suffix[0]=4×3×2=24",
    state: {
      array: arr([1, 2, 3, 4], [0, 1, 2, 3]),
      hashMap: new Map([
        ["suffix[0]", 24],
        ["suffix[1]", 12],
        ["suffix[2]", 4],
        ["suffix[3]", 1],
      ]),
    },
  },
  {
    id: 3,
    title: "Multiply prefix × suffix",
    description:
      "result[i] = prefix[i] × suffix[i]. Result: [1×24, 1×12, 2×4, 6×1] = [24, 12, 8, 6]",
    state: {
      array: arr([1, 2, 3, 4], [], [0, 1, 2, 3]),
      hashMap: new Map([
        ["result[0]", "1×24=24"],
        ["result[1]", "1×12=12"],
        ["result[2]", "2×4=8"],
        ["result[3]", "6×1=6"],
      ]),
      result: [24, 12, 8, 6],
    },
  },
];

// ============================================================================
// 6. BUCKET MAPPING - Top K Frequent (O(n) with Bucket Sort)
// Pattern: Use frequency as index into buckets for O(n) sorting
// Time: O(n), Space: O(n)
// ============================================================================
const bucketSortFrequentSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find k=2 most frequent in O(n). Key insight: Use array indices as frequency buckets!",
    state: {
      array: arr([1, 1, 1, 2, 2, 3]),
      hashMap: new Map(),
    },
  },
  {
    id: 1,
    title: "Count frequencies",
    description:
      "Count: {1: 3, 2: 2, 3: 1}. Max frequency possible = array length = 6.",
    state: {
      array: arr([1, 1, 1, 2, 2, 3], [0, 1, 2, 3, 4, 5]),
      hashMap: new Map([
        [1, 3],
        [2, 2],
        [3, 1],
      ]),
    },
  },
  {
    id: 2,
    title: "Create frequency buckets",
    description:
      "Create buckets[1..n]. Place elements at index = their frequency. bucket[1]=[3], bucket[2]=[2], bucket[3]=[1]",
    state: {
      array: arr([1, 1, 1, 2, 2, 3]),
      hashMap: new Map([
        ["bucket[1]", "[3]"],
        ["bucket[2]", "[2]"],
        ["bucket[3]", "[1]"],
      ]),
    },
  },
  {
    id: 3,
    title: "Collect from high to low",
    description:
      "Iterate buckets from high to low frequency. Collect k=2 elements: bucket[3]→1, bucket[2]→2. Done!",
    state: {
      array: arr([1, 1, 1, 2, 2, 3], [], [0, 1, 2, 3, 4]),
      hashMap: new Map([
        ["bucket[3]", "[1] ←"],
        ["bucket[2]", "[2] ←"],
      ]),
      result: [1, 2],
    },
  },
];

// ============================================================================
// 7. CONSTRAINT VALIDATION - Valid Sudoku (Simplified 4x4)
// Pattern: Use sets to track constraints (no duplicates in row/col/box)
// Time: O(1) for 9x9, Space: O(1)
// ============================================================================
const validSudokuSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Check if 4x4 Sudoku is valid. Use sets for each row, column, and 2x2 box to detect duplicates.",
    state: {
      array: arr([
        "1",
        "2",
        "3",
        "4",
        "3",
        "4",
        "1",
        "2",
        "2",
        "1",
        "4",
        "3",
        "4",
        "3",
        "2",
        "1",
      ]),
      hashMap: new Map([
        ["rows", "4 sets"],
        ["cols", "4 sets"],
        ["boxes", "4 sets"],
      ]),
    },
  },
  {
    id: 1,
    title: "Validate Row 0",
    description:
      "Row 0: [1,2,3,4]. Add each to row0_set. No duplicates! row0_set = {1,2,3,4}",
    state: {
      array: arr(
        [
          "1",
          "2",
          "3",
          "4",
          "3",
          "4",
          "1",
          "2",
          "2",
          "1",
          "4",
          "3",
          "4",
          "3",
          "2",
          "1",
        ],
        [0, 1, 2, 3]
      ),
      hashMap: new Map([["row0", "{1,2,3,4}"]]),
    },
  },
  {
    id: 2,
    title: "Validate Column 0",
    description:
      "Col 0: [1,3,2,4]. Add each to col0_set. No duplicates! col0_set = {1,3,2,4}",
    state: {
      array: arr(
        [
          "1",
          "2",
          "3",
          "4",
          "3",
          "4",
          "1",
          "2",
          "2",
          "1",
          "4",
          "3",
          "4",
          "3",
          "2",
          "1",
        ],
        [0, 4, 8, 12]
      ),
      hashMap: new Map([
        ["row0", "{1,2,3,4}"],
        ["col0", "{1,3,2,4}"],
      ]),
    },
  },
  {
    id: 3,
    title: "Validate Box 0 (top-left)",
    description:
      "Box 0 (2x2 top-left): [1,2,3,4]. Add each to box0_set. No duplicates! box0_set = {1,2,3,4}",
    state: {
      array: arr(
        [
          "1",
          "2",
          "3",
          "4",
          "3",
          "4",
          "1",
          "2",
          "2",
          "1",
          "4",
          "3",
          "4",
          "3",
          "2",
          "1",
        ],
        [0, 1, 4, 5]
      ),
      hashMap: new Map([
        ["row0", "{1,2,3,4}"],
        ["col0", "{1,3,2,4}"],
        ["box0", "{1,2,3,4}"],
      ]),
    },
  },
  {
    id: 4,
    title: "All constraints valid!",
    description:
      "All rows, columns, and boxes checked. No duplicates found in any constraint. Return true.",
    state: {
      array: arr(
        [
          "1",
          "2",
          "3",
          "4",
          "3",
          "4",
          "1",
          "2",
          "2",
          "1",
          "4",
          "3",
          "4",
          "3",
          "2",
          "1",
        ],
        [],
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
      ),
      hashMap: new Map([
        ["rows", "all valid ✓"],
        ["cols", "all valid ✓"],
        ["boxes", "all valid ✓"],
      ]),
      result: true,
    },
  },
];

// ============================================================================
// 8. CUSTOM ENCODING / DECODING - Encode and Decode Strings
// Pattern: Use length prefix + delimiter to encode variable-length strings
// Time: O(n), Space: O(n)
// ============================================================================
const encodeDecodeSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      'Goal: Encode ["hello","world"] into a single string and decode it back. Use format: length + "#" + string.',
    state: {
      array: arr(["hello", "world"]),
      hashMap: new Map([["format", "len#str"]]),
    },
  },
  {
    id: 1,
    title: 'Encode "hello"',
    description:
      '"hello" has length 5. Encode as "5#hello". Building: "5#hello"',
    state: {
      array: arr(["hello", "world"], [0]),
      hashMap: new Map([["encoded", "5#hello"]]),
    },
  },
  {
    id: 2,
    title: 'Encode "world"',
    description:
      '"world" has length 5. Append "5#world". Final encoded: "5#hello5#world"',
    state: {
      array: arr(["hello", "world"], [1]),
      hashMap: new Map([["encoded", "5#hello5#world"]]),
    },
  },
  {
    id: 3,
    title: "Decode - Parse first string",
    description:
      'Read until "#" → length=5. Extract next 5 chars: "hello". Pointer moves to position 8.',
    state: {
      array: arr(
        ["5", "#", "h", "e", "l", "l", "o", "5", "#", "w", "o", "r", "l", "d"],
        [0, 1, 2, 3, 4, 5, 6]
      ),
      hashMap: new Map([["decoded", '["hello"]']]),
    },
  },
  {
    id: 4,
    title: "Decode - Parse second string",
    description:
      'Read until "#" → length=5. Extract next 5 chars: "world". Done!',
    state: {
      array: arr(
        ["5", "#", "h", "e", "l", "l", "o", "5", "#", "w", "o", "r", "l", "d"],
        [7, 8, 9, 10, 11, 12, 13]
      ),
      hashMap: new Map([["decoded", '["hello","world"]']]),
    },
  },
  {
    id: 5,
    title: "Encoding complete!",
    description:
      'Successfully encoded and decoded! This works even with strings containing "#" because we read exact length.',
    state: {
      array: arr(["hello", "world"], [], [0, 1]),
      hashMap: new Map([
        ["encoded", "5#hello5#world"],
        ["decoded", '["hello","world"]'],
      ]),
      result: ["hello", "world"],
    },
  },
];

// ============================================================================
// 9. SEQUENCE EXPANSION - Longest Consecutive Sequence
// Pattern: Use set for O(1) lookup, only start counting from sequence start
// Time: O(n), Space: O(n)
// ============================================================================
const longestConsecutiveSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find longest consecutive sequence. Key: Only start counting from sequence beginnings (num-1 not in set).",
    state: {
      array: arr([100, 4, 200, 1, 3, 2]),
      hashMap: new Map([["set", "{100,4,200,1,3,2}"]]),
    },
  },
  {
    id: 1,
    title: "Check 100",
    description:
      "Is 99 in set? No → 100 is a sequence start! Count: 100. Is 101 in set? No. Length = 1.",
    state: {
      array: arr([100, 4, 200, 1, 3, 2], [0]),
      hashMap: new Map([
        ["checking", "100"],
        ["99 in set?", "No"],
        ["length", "1"],
      ]),
    },
  },
  {
    id: 2,
    title: "Check 4",
    description:
      "Is 3 in set? Yes → 4 is NOT a sequence start. Skip! (We'll count it when we start from 1)",
    state: {
      array: arr([100, 4, 200, 1, 3, 2], [1]),
      hashMap: new Map([
        ["checking", "4"],
        ["3 in set?", "Yes"],
        ["action", "Skip"],
      ]),
    },
  },
  {
    id: 3,
    title: "Check 200",
    description:
      "Is 199 in set? No → 200 is a sequence start! Is 201 in set? No. Length = 1.",
    state: {
      array: arr([100, 4, 200, 1, 3, 2], [2]),
      hashMap: new Map([
        ["checking", "200"],
        ["199 in set?", "No"],
        ["length", "1"],
      ]),
    },
  },
  {
    id: 4,
    title: "Check 1 - Found long sequence!",
    description:
      "Is 0 in set? No → 1 is a sequence start! Expand: 1→2→3→4. Is 5 in set? No. Length = 4!",
    state: {
      array: arr([100, 4, 200, 1, 3, 2], [3]),
      hashMap: new Map([
        ["checking", "1"],
        ["0 in set?", "No"],
        ["sequence", "1→2→3→4"],
        ["length", "4"],
      ]),
    },
  },
  {
    id: 5,
    title: "Skip 3 and 2",
    description:
      "3: Is 2 in set? Yes → Skip. 2: Is 1 in set? Yes → Skip. (Already counted from 1)",
    state: {
      array: arr([100, 4, 200, 1, 3, 2], [4, 5]),
      hashMap: new Map([
        ["3", "Skip (2 exists)"],
        ["2", "Skip (1 exists)"],
      ]),
    },
  },
  {
    id: 6,
    title: "Return longest sequence",
    description:
      "Maximum sequence length found: 4 (sequence: 1,2,3,4). Return 4.",
    state: {
      array: arr([100, 4, 200, 1, 3, 2], [], [3, 5, 4, 1]),
      hashMap: new Map([
        ["sequence", "1→2→3→4"],
        ["maxLength", "4"],
      ]),
      result: 4,
    },
  },
];

// ============================================================================
// EXPORT ALL PATTERNS
// ============================================================================
export const hashingPattern: Pattern = {
  id: "hashing",
  title: "Hashing",
  description: "Use hash maps/sets for O(1) lookups",
  icon: "🔑",
  examples: [
    // 1. Complement Lookup
    {
      id: "two-sum",
      title: "Two Sum",
      description: "Complement Lookup: Find two numbers that add up to target",
      difficulty: "easy",
      input: { nums: [2, 7, 11, 15], target: 9 },
      output: [0, 1],
      approach: "Scan once. For each number, ask whether its complement has already appeared; if it has, the stored index and current index form the answer.",
      code: `function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      steps: twoSumSteps,
    },
    // 2. Seen / Existence Check
    {
      id: "contains-duplicate",
      title: "Contains Duplicate",
      description: "Existence Check: Detect if array has duplicates using set",
      difficulty: "easy",
      input: { nums: [1, 2, 3, 1] },
      output: true,
      approach: "Keep a set of values already seen. The first value already in that set proves that a duplicate exists.",
      code: `function containsDuplicate(nums) {
  const seen = new Set();

  for (const num of nums) {
    if (seen.has(num)) {
      return true;
    }
    seen.add(num);
  }
  return false;
}`,
      steps: containsDuplicateSteps,
    },
    // 3. Frequency Counting
    {
      id: "top-k-frequent",
      title: "Top K Frequent Elements",
      description: "Frequency Counting: Find k most frequent elements",
      difficulty: "medium",
      input: { nums: [1, 1, 1, 2, 2, 3], k: 2 },
      output: [1, 2],
      approach: "Count each value first, then rank the distinct values by those counts and return the first k.",
      code: `function topKFrequent(nums, k) {
  const freq = new Map();

  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1);
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num);
}`,
      steps: topKFrequentSteps,
    },
    // 4. Canonical Representation
    {
      id: "group-anagrams",
      title: "Group Anagrams",
      description: "Key Normalization: Group words by sorted characters",
      difficulty: "medium",
      input: { strs: ["eat", "tea", "tan", "ate", "nat", "bat"] },
      output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
      approach: "Sort each word to create a canonical key. Words with the same key contain the same letters and belong in the same group.",
      code: `function groupAnagrams(strs) {
  const map = new Map();

  for (const str of strs) {
    const key = str.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }
  return [...map.values()];
}`,
      steps: groupAnagramsSteps,
    },
    // 5. Prefix & Suffix Accumulation
    {
      id: "product-except-self",
      title: "Product of Array Except Self",
      description: "Prefix/Suffix: Pre-compute products for O(n) solution",
      difficulty: "medium",
      input: { nums: [1, 2, 3, 4] },
      output: [24, 12, 8, 6],
      approach: "Build the product to the left of each index, then multiply it by the product accumulated from the right—without dividing by the current value.",
      code: `function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }
  return result;
}`,
      steps: productExceptSelfSteps,
    },
    // 6. Bucket Mapping
    {
      id: "bucket-sort-frequent",
      title: "Top K Frequent (Bucket Sort)",
      description: "Bucket Mapping: O(n) solution using frequency as index",
      difficulty: "medium",
      input: { nums: [1, 1, 1, 2, 2, 3], k: 2 },
      output: [1, 2],
      approach: "Count occurrences, place each value in the bucket matching its frequency, then read buckets from highest frequency downward until k values are collected.",
      code: `function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) {
    freq.set(n, (freq.get(n) || 0) + 1);
  }

  const buckets = Array(nums.length + 1).fill(null)
    .map(() => []);
  for (const [num, count] of freq) {
    buckets[count].push(num);
  }

  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    result.push(...buckets[i]);
  }
  return result.slice(0, k);
}`,
      steps: bucketSortFrequentSteps,
    },
    // 7. Constraint Validation
    {
      id: "valid-sudoku",
      title: "Valid Sudoku",
      description: "Constraint Validation: Use sets to check row/col/box rules",
      difficulty: "medium",
      input: { board: "4x4 Sudoku" },
      output: true,
      approach: "For every filled cell, record its digit in a row set, column set, and box set. Seeing the same digit twice in any one set would invalidate the board.",
      code: `function isValidSudoku(board) {
  const size = board.length;
  const boxSize = Math.sqrt(size);
  const rows = Array.from({ length: size }, () => new Set());
  const cols = Array.from({ length: size }, () => new Set());
  const boxes = Array.from({ length: size }, () => new Set());

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const val = board[r][c];
      if (val === '.') continue;

      const boxIdx = Math.floor(r / boxSize) * boxSize + Math.floor(c / boxSize);
      if (rows[r].has(val) || cols[c].has(val) || boxes[boxIdx].has(val)) {
        return false;
      }
      rows[r].add(val);
      cols[c].add(val);
      boxes[boxIdx].add(val);
    }
  }
  return true;
}`,
      steps: validSudokuSteps,
    },
    // 8. Custom Encoding / Decoding
    {
      id: "encode-decode-strings",
      title: "Encode and Decode Strings",
      description:
        "Custom Encoding: Use length prefix for variable-length data",
      difficulty: "medium",
      input: { strs: ["hello", "world"] },
      output: ["hello", "world"],
      approach: "Write each string as its length, a delimiter, and its content. The decoder reads the length first, so embedded punctuation cannot make the boundary ambiguous.",
      code: `function encode(strs) {
  return strs.map(s => s.length + '#' + s).join('');
}

function decode(str) {
  const result = [];
  let i = 0;
  while (i < str.length) {
    let j = i;
    while (str[j] !== '#') j++;
    const len = parseInt(str.slice(i, j));
    result.push(str.slice(j + 1, j + 1 + len));
    i = j + 1 + len;
  }
  return result;
}`,
      steps: encodeDecodeSteps,
    },
    // 9. Sequence Expansion
    {
      id: "longest-consecutive",
      title: "Longest Consecutive Sequence",
      description:
        "Sequence Expansion: O(n) using set and smart start detection",
      difficulty: "medium",
      input: { nums: [100, 4, 200, 1, 3, 2] },
      output: 4,
      approach: "Put all numbers in a set, then grow sequences only from values whose predecessor is absent. This avoids recounting the same run from its middle.",
      code: `function longestConsecutive(nums) {
  const set = new Set(nums);
  let maxLen = 0;

  for (const num of set) {
    if (set.has(num - 1)) continue;

    let len = 1;
    while (set.has(num + len)) len++;
    maxLen = Math.max(maxLen, len);
  }
  return maxLen;
}`,
      steps: longestConsecutiveSteps,
    },
  ],
};
