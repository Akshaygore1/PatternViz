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

// Helper to create matrix state
const mat = (
  values: (number | string)[][],
  current: { row: number; col: number }[] = [],
  found: { row: number; col: number }[] = []
) =>
  values.map((row, r) =>
    row.map((value, c) => ({
      value,
      state: found.some((p) => p.row === r && p.col === c)
        ? ("found" as const)
        : current.some((p) => p.row === r && p.col === c)
        ? ("current" as const)
        : ("default" as const),
    }))
  );

// ============================================================================
// 1. STANDARD BINARY SEARCH
// Pattern: Divide search space in half each time
// Time: O(log n), Space: O(1)
// ============================================================================
const binarySearchSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find target=44 in sorted array. Set left=0, right=n-1 (9).",
    codeHighlightRange: { start: 1, end: 1 },
    highlights: { pointers: { left: 0, right: 9 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100]),
      hashMap: new Map<string | number, string | number>([
        ["target", 44],
        ["range", "[0, 9]"],
      ]),
    },
  },
  {
    id: 1,
    title: "Calculate Midpoint",
    description:
      "mid = floor((0 + 9) / 2) = 4. Value at mid is 9.",
    codeHighlightRange: { start: 3, end: 3 },
    highlights: { pointers: { left: 0, right: 9, mid: 4 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100], [4]),
      hashMap: new Map<string | number, string | number>([
        ["mid_index", 4],
        ["mid_val", 9],
        ["target", 44],
      ]),
    },
  },
  {
    id: 2,
    title: "Compare Mid vs Target",
    description:
      "9 < 44. Target is in the right half. Move left to mid + 1 = 5.",
    codeHighlightRange: { start: 6, end: 7 },
    highlights: { pointers: { left: 5, right: 9 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100]),
      hashMap: new Map<string | number, string | number>([
        ["action", "mid < target, go right"],
        ["new_range", "[5, 9]"],
      ]),
    },
  },
  {
    id: 3,
    title: "Calculate New Midpoint",
    description:
      "mid = floor((5 + 9) / 2) = 7. Value at mid is 55.",
    codeHighlightRange: { start: 3, end: 3 },
    highlights: { pointers: { left: 5, right: 9, mid: 7 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100], [7]),
      hashMap: new Map<string | number, string | number>([
        ["mid_index", 7],
        ["mid_val", 55],
        ["target", 44],
      ]),
    },
  },
  {
    id: 4,
    title: "Compare Mid vs Target",
    description:
      "55 > 44. Target is in the left half. Move right to mid - 1 = 6.",
    codeHighlightRange: { start: 8, end: 9 },
    highlights: { pointers: { left: 5, right: 6 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100]),
      hashMap: new Map<string | number, string | number>([
        ["action", "mid > target, go left"],
        ["new_range", "[5, 6]"],
      ]),
    },
  },
  {
    id: 5,
    title: "Calculate New Midpoint",
    description:
      "mid = floor((5 + 6) / 2) = 5. Value at mid is 12.",
    codeHighlightRange: { start: 3, end: 3 },
    highlights: { pointers: { left: 5, right: 6, mid: 5 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100], [5]),
      hashMap: new Map<string | number, string | number>([
        ["mid_index", 5],
        ["mid_val", 12],
        ["target", 44],
      ]),
    },
  },
  {
    id: 6,
    title: "Compare Mid vs Target",
    description:
      "12 < 44. Target is in the right half. Move left to mid + 1 = 6.",
    codeHighlightRange: { start: 6, end: 7 },
    highlights: { pointers: { left: 6, right: 6 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100]),
      hashMap: new Map<string | number, string | number>([
        ["action", "mid < target, go right"],
        ["new_range", "[6, 6]"],
      ]),
    },
  },
  {
    id: 7,
    title: "Calculate Final Midpoint",
    description:
      "mid = floor((6 + 6) / 2) = 6. Value at mid is 44.",
    codeHighlightRange: { start: 3, end: 3 },
    highlights: { pointers: { left: 6, right: 6, mid: 6 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100], [6]),
      hashMap: new Map<string | number, string | number>([
        ["mid_index", 6],
        ["mid_val", 44],
        ["target", 44],
      ]),
    },
  },
  {
    id: 8,
    title: "Target Found!",
    description:
      "44 === 44. Target found at index 6. Return 6.",
    codeHighlightRange: { start: 4, end: 5 },
    highlights: { pointers: { left: 6, right: 6, mid: 6 } },
    state: {
      array: arr([-1, 0, 3, 5, 9, 12, 44, 55, 60, 100], [], [6]),
      result: 6,
    },
  },
];

// ============================================================================
// 2. SEARCH A 2D MATRIX
// Pattern: Treat 2D matrix as a sorted 1D array or row/col elimination
// Time: O(log(m*n)), Space: O(1)
// ============================================================================
const search2DMatrixSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find target=3 in 3x4 matrix. Treat it as a sorted array of size 12. left=0, right=11.",
    codeHighlightRange: { start: 2, end: 3 },
    state: {
      matrix: {
        data: mat([
          [1, 3, 5, 7],
          [10, 11, 16, 20],
          [23, 30, 34, 60],
        ]),
      },
      hashMap: new Map<string | number, string | number>([
        ["m", 3],
        ["n", 4],
        ["range", "[0, 11]"],
      ]),
    },
  },
  {
    id: 1,
    title: "Check mid=5",
    description:
      "mid = floor((0+11)/2) = 5. Map to 2D: row=5/4=1, col=5%4=1. Value matrix[1][1]=11.",
    codeHighlightRange: { start: 6, end: 9 },
    state: {
      matrix: {
        data: mat(
          [
            [1, 3, 5, 7],
            [10, 11, 16, 20],
            [23, 30, 34, 60],
          ],
          [{ row: 1, col: 1 }]
        ),
      },
      hashMap: new Map<string | number, string | number>([
        ["mid_1d", 5],
        ["mid_2d", "[1, 1]"],
        ["value", 11],
      ]),
    },
  },
  {
    id: 2,
    title: "11 > 3: Go Left",
    description:
      "11 > 3. Target is smaller. Move right to mid-1 = 4. New range [0, 4].",
    codeHighlightRange: { start: 13, end: 14 },
    state: {
      matrix: {
        data: mat([
          [1, 3, 5, 7],
          [10, 11, 16, 20],
          [23, 30, 34, 60],
        ]),
      },
      hashMap: new Map<string | number, string | number>([
        ["action", "11 > 3, go left"],
        ["range", "[0, 4]"],
      ]),
    },
  },
  {
    id: 3,
    title: "Check mid=2",
    description:
      "mid = floor((0+4)/2) = 2. Map to 2D: row=2/4=0, col=2%4=2. Value matrix[0][2]=5.",
    codeHighlightRange: { start: 6, end: 9 },
    state: {
      matrix: {
        data: mat(
          [
            [1, 3, 5, 7],
            [10, 11, 16, 20],
            [23, 30, 34, 60],
          ],
          [{ row: 0, col: 2 }]
        ),
      },
      hashMap: new Map<string | number, string | number>([
        ["mid_1d", 2],
        ["mid_2d", "[0, 2]"],
        ["value", 5],
      ]),
    },
  },
  {
    id: 4,
    title: "5 > 3: Go Left",
    description:
      "5 > 3. Target is smaller. Move right to mid-1 = 1. New range [0, 1].",
    codeHighlightRange: { start: 13, end: 14 },
    state: {
      matrix: {
        data: mat([
          [1, 3, 5, 7],
          [10, 11, 16, 20],
          [23, 30, 34, 60],
        ]),
      },
      hashMap: new Map<string | number, string | number>([
        ["action", "5 > 3, go left"],
        ["range", "[0, 1]"],
      ]),
    },
  },
  {
    id: 5,
    title: "Check mid=0",
    description:
      "mid = floor((0+1)/2) = 0. Map to 2D: row=0/4=0, col=0%4=0. Value matrix[0][0]=1.",
    codeHighlightRange: { start: 6, end: 9 },
    state: {
      matrix: {
        data: mat(
          [
            [1, 3, 5, 7],
            [10, 11, 16, 20],
            [23, 30, 34, 60],
          ],
          [{ row: 0, col: 0 }]
        ),
      },
      hashMap: new Map<string | number, string | number>([
        ["mid_1d", 0],
        ["mid_2d", "[0, 0]"],
        ["value", 1],
      ]),
    },
  },
  {
    id: 6,
    title: "1 < 3: Go Right",
    description:
      "1 < 3. Target is bigger. Move left to mid+1 = 1. New range [1, 1].",
    codeHighlightRange: { start: 15, end: 16 },
    state: {
      matrix: {
        data: mat([
          [1, 3, 5, 7],
          [10, 11, 16, 20],
          [23, 30, 34, 60],
        ]),
      },
      hashMap: new Map<string | number, string | number>([
        ["action", "1 < 3, go right"],
        ["range", "[1, 1]"],
      ]),
    },
  },
  {
    id: 7,
    title: "Check mid=1 - Found!",
    description:
      "mid = 1. Map to 2D: row=0, col=1. Value matrix[0][1]=3. Match!",
    codeHighlightRange: { start: 11, end: 12 },
    state: {
      matrix: {
        data: mat(
          [
            [1, 3, 5, 7],
            [10, 11, 16, 20],
            [23, 30, 34, 60],
          ],
          [],
          [{ row: 0, col: 1 }]
        ),
      },
      hashMap: new Map<string | number, string | number>([
        ["mid_1d", 1],
        ["mid_2d", "[0, 1]"],
        ["value", 3],
      ]),
      result: true,
    },
  },
];

// ============================================================================
// 3. KOKO EATING BANANAS
// Pattern: Binary Search on Answer Space
// Time: O(n log(max_pile)), Space: O(1)
// ============================================================================
const kokoEatingBananasSteps: Step[] = [
  {
    id: 0,
    title: "Initialize Answer Space",
    description:
      "Goal: Min speed to eat all bananas in 8 hours. Search space for speed k: [1, max(piles)] = [1, 11].",
    state: {
      array: arr([3, 6, 7, 11]), // Piles
      hashMap: new Map<string | number, string | number>([
        ["piles", "[3, 6, 7, 11]"],
        ["hours", 8],
        ["speed_range", "[1, 11]"],
      ]),
    },
  },
  {
    id: 1,
    title: "Try Speed k=6",
    description:
      "Mid of [1, 11] is 6. Hours needed: ceil(3/6)+ceil(6/6)+ceil(7/6)+ceil(11/6) = 1+1+2+2 = 6 hours.",
    state: {
      array: arr([3, 6, 7, 11]),
      hashMap: new Map<string | number, string | number>([
        ["k", 6],
        ["hours_taken", 6],
        ["target_hours", 8],
        ["result", "Success"],
      ]),
    },
  },
  {
    id: 2,
    title: "Try Slower Speed",
    description:
      "6 hours < 8 hours. We can try eating slower. Store 6 as potential answer, search [1, 5].",
    state: {
      array: arr([3, 6, 7, 11]),
      hashMap: new Map<string | number, string | number>([
        ["current_best", 6],
        ["new_range", "[1, 5]"],
      ]),
    },
  },
  {
    id: 3,
    title: "Try Speed k=3",
    description:
      "Mid of [1, 5] is 3. Hours: ceil(3/3)+ceil(6/3)+ceil(7/3)+ceil(11/3) = 1+2+3+4 = 10 hours.",
    state: {
      array: arr([3, 6, 7, 11]),
      hashMap: new Map<string | number, string | number>([
        ["k", 3],
        ["hours_taken", 10],
        ["target_hours", 8],
        ["result", "Too Slow!"],
      ]),
    },
  },
  {
    id: 4,
    title: "Try Faster Speed",
    description:
      "10 hours > 8 hours. Need to eat faster. Search [4, 5].",
    state: {
      array: arr([3, 6, 7, 11]),
      hashMap: new Map<string | number, string | number>([
        ["current_best", 6],
        ["new_range", "[4, 5]"],
      ]),
    },
  },
  {
    id: 5,
    title: "Try Speed k=4",
    description:
      "Mid of [4, 5] is 4. Hours: ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8 hours.",
    state: {
      array: arr([3, 6, 7, 11]),
      hashMap: new Map<string | number, string | number>([
        ["k", 4],
        ["hours_taken", 8],
        ["target_hours", 8],
        ["result", "Success"],
      ]),
    },
  },
  {
    id: 6,
    title: "Found Minimum Speed",
    description:
      "Found valid speed 4. Try lower? Range empty. Return 4.",
    state: {
      array: arr([3, 6, 7, 11]),
      result: 4,
    },
  },
];

// ============================================================================
// 4. FIND MINIMUM IN ROTATED SORTED ARRAY
// Pattern: Compare mid to right to determine sorted half
// Time: O(log n), Space: O(1)
// ============================================================================
const findMinRotatedSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find min in rotated array. left=0, right=4. Note: array is rotated 3 times.",
    highlights: { pointers: { left: 0, right: 4 } },
    state: {
      array: arr([3, 4, 5, 1, 2]),
    },
  },
  {
    id: 1,
    title: "Check Mid=2",
    description:
      "mid=2 (val 5). Compare with right (val 2). 5 > 2. This means minimum is to the RIGHT (unsorted side).",
    highlights: { pointers: { left: 0, right: 4, mid: 2 } },
    state: {
      array: arr([3, 4, 5, 1, 2], [2]),
      hashMap: new Map<string | number, string | number>([
        ["mid_val", 5],
        ["right_val", 2],
        ["action", "mid > right → go right"],
      ]),
    },
  },
  {
    id: 2,
    title: "Search Right Half",
    description:
      "left = mid + 1 = 3. Range now [3, 4].",
    highlights: { pointers: { left: 3, right: 4 } },
    state: {
      array: arr([3, 4, 5, 1, 2]),
    },
  },
  {
    id: 3,
    title: "Check Mid=3",
    description:
      "mid=3 (val 1). Compare with right (val 2). 1 < 2. This means minimum is at mid or to the LEFT.",
    highlights: { pointers: { left: 3, right: 4, mid: 3 } },
    state: {
      array: arr([3, 4, 5, 1, 2], [3]),
      hashMap: new Map<string | number, string | number>([
        ["mid_val", 1],
        ["right_val", 2],
        ["action", "mid < right → go left/hold"],
      ]),
    },
  },
  {
    id: 4,
    title: "Narrow Right Pointer",
    description:
      "right = mid = 3. Range now [3, 3]. Left == Right, loop ends.",
    highlights: { pointers: { left: 3, right: 3 } },
    state: {
      array: arr([3, 4, 5, 1, 2]),
      result: 1,
    },
  },
];

// ============================================================================
// 5. SEARCH IN ROTATED SORTED ARRAY
// Pattern: Determine which half is sorted, then check if target is in range
// Time: O(log n), Space: O(1)
// ============================================================================
const searchRotatedSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description: "Goal: Find target=0 in rotated array.",
    highlights: { pointers: { left: 0, right: 6 } },
    state: {
      array: arr([4, 5, 6, 7, 0, 1, 2]),
      hashMap: new Map<string | number, string | number>([
        ["target", 0],
      ]),
    },
  },
  {
    id: 1,
    title: "Check Mid=3",
    description: "mid=3 (val 7). Left half [4...7] is sorted. Target 0 is NOT in [4, 7].",
    highlights: { pointers: { left: 0, right: 6, mid: 3 } },
    state: {
      array: arr([4, 5, 6, 7, 0, 1, 2], [3]),
      hashMap: new Map<string | number, string | number>([
        ["mid_val", 7],
        ["left_sorted", "Yes"],
        ["in_range?", "No"],
      ]),
    },
  },
  {
    id: 2,
    title: "Go Right",
    description: "Since target not in left sorted half, go right. left = mid + 1 = 4.",
    highlights: { pointers: { left: 4, right: 6 } },
    state: {
      array: arr([4, 5, 6, 7, 0, 1, 2]),
    },
  },
  {
    id: 3,
    title: "Check Mid=5",
    description: "mid=5 (val 1). Left half [0...1] is sorted. Target 0 is in [0, 1].",
    highlights: { pointers: { left: 4, right: 6, mid: 5 } },
    state: {
      array: arr([4, 5, 6, 7, 0, 1, 2], [5]),
      hashMap: new Map<string | number, string | number>([
        ["mid_val", 1],
        ["left_sorted", "Yes"],
        ["in_range?", "Yes"],
      ]),
    },
  },
  {
    id: 4,
    title: "Go Left",
    description: "Target is in range. right = mid - 1 = 4.",
    highlights: { pointers: { left: 4, right: 4 } },
    state: {
      array: arr([4, 5, 6, 7, 0, 1, 2]),
    },
  },
  {
    id: 5,
    title: "Found!",
    description: "mid=4 (val 0). Match found!",
    highlights: { pointers: { left: 4, right: 4, mid: 4 } },
    state: {
      array: arr([4, 5, 6, 7, 0, 1, 2], [], [4]),
      result: 4,
    },
  },
];

// ============================================================================
// 6. TIME BASED KEY VALUE STORE
// Pattern: Hash Map + Binary Search on Timestamps
// Time: O(log n), Space: O(n)
// ============================================================================
const timeMapSteps: Step[] = [
  {
    id: 0,
    title: "Set Operations",
    description:
      "Set(foo, bar, 1) -> Store [1, bar]. Set(foo, bar2, 4) -> Store [4, bar2].",
    state: {
      arrays: [
        {
          title: "Key: 'foo'",
          data: arr(["[1,bar]", "[4,bar2]"]),
        },
      ],
      hashMap: new Map<string | number, string | number>([
        ["foo", "[[1,bar], [4,bar2]]"],
      ]),
    },
  },
  {
    id: 1,
    title: "Get(foo, 3)",
    description:
      "Goal: Find largest timestamp <= 3. Binary Search in [1, 4].",
    state: {
      arrays: [
        {
          title: "Key: 'foo'",
          data: arr(["[1,bar]", "[4,bar2]"]),
          pointers: { left: 0, right: 1 },
        },
      ],
      hashMap: new Map<string | number, string | number>([
        ["target_time", 3],
      ]),
    },
  },
  {
    id: 2,
    title: "Check Mid",
    description:
      "mid=0 (time 1). 1 <= 3. Store candidate 'bar' and move right to find larger time.",
    state: {
      arrays: [
        {
          title: "Key: 'foo'",
          data: arr(["[1,bar]", "[4,bar2]"], [0]),
          pointers: { left: 0, right: 1, mid: 0 },
        },
      ],
      hashMap: new Map<string | number, string | number>([
        ["candidate", "bar"],
        ["1 <= 3", "True"],
      ]),
    },
  },
  {
    id: 3,
    title: "Check Next",
    description:
      "mid=1 (time 4). 4 > 3. Too large. Go left.",
    state: {
      arrays: [
        {
          title: "Key: 'foo'",
          data: arr(["[1,bar]", "[4,bar2]"], [1]),
          pointers: { left: 1, right: 1, mid: 1 },
        },
      ],
    },
  },
  {
    id: 4,
    title: "Return Result",
    description: "Search complete. Return last valid candidate: 'bar'.",
    state: {
      arrays: [
        {
          title: "Key: 'foo'",
          data: arr(["[1,bar]", "[4,bar2]"], [], [0]),
        },
      ],
      result: "bar",
    },
  },
];

// ============================================================================
// 7. MEDIAN OF TWO SORTED ARRAYS
// Pattern: Binary Search on Partition (The most complex standard BS problem)
// Time: O(log(min(m,n))), Space: O(1)
// ============================================================================
const medianSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find median. Partition X and Y such that left halves size == right halves size. BS on smaller array X.",
    state: {
      arrays: [
        {
          title: "Array X",
          data: arr([1, 3, 8, 9, 15]),
          pointers: { left: 0, right: 5 },
        },
        {
          title: "Array Y",
          data: arr([7, 11, 18, 19, 21, 25]),
        },
      ],
      hashMap: new Map<string | number, string | number>([
        ["total_len", 11],
        ["half_len", 6],
      ]),
    },
  },
  {
    id: 1,
    title: "Partition 1",
    description:
      "Try cutting X at mid=2. Left X: [1,3]. Remaining needed from Y: 6-2=4. Left Y: [7,11,18,19].",
    state: {
      arrays: [
        {
          title: "Array X",
          data: arr([1, 3, 8, 9, 15], [1, 2]), // 3 is left max, 8 is right min
          pointers: { left: 0, right: 5, mid: 2 },
        },
        {
          title: "Array Y",
          data: arr([7, 11, 18, 19, 21, 25], [3, 4]), // 19 is left max, 21 is right min
        },
      ],
      hashMap: new Map<string | number, string | number>([
        ["X_left", 3], ["X_right", 8],
        ["Y_left", 19], ["Y_right", 21],
        ["Check", "3<=21? Yes. 19<=8? NO!"],
      ]),
    },
  },
  {
    id: 2,
    title: "Adjust Partition",
    description:
      "19 > 8. We have too many large elements on left side of Y. Need to take more from X. Move X right.",
    state: {
      arrays: [
        {
          title: "Array X",
          data: arr([1, 3, 8, 9, 15]),
          pointers: { left: 3, right: 5 },
        },
        {
          title: "Array Y",
          data: arr([7, 11, 18, 19, 21, 25]),
        },
      ],
    },
  },
  {
    id: 3,
    title: "Partition 2 (Correct)",
    description:
      "Cut X at 4. Left X: [1,3,8,9]. Need from Y: 6-4=2. Left Y: [7,11].",
    state: {
      arrays: [
        {
          title: "Array X",
          data: arr([1, 3, 8, 9, 15], [3, 4]), // 9 and 15
          pointers: { left: 3, right: 5, mid: 4 },
        },
        {
          title: "Array Y",
          data: arr([7, 11, 18, 19, 21, 25], [1, 2]), // 11 and 18
        },
      ],
      hashMap: new Map<string | number, string | number>([
        ["X_left", 9], ["X_right", 15],
        ["Y_left", 11], ["Y_right", 18],
        ["Check", "9<=18? Yes. 11<=15? Yes!"],
      ]),
    },
  },
  {
    id: 4,
    title: "Calculate Median",
    description:
      "Valid partition! Median = max(left_elements) = max(9, 11) = 11.",
    state: {
      arrays: [
        {
          title: "Array X",
          data: arr([1, 3, 8, 9, 15], [], [3]),
        },
        {
          title: "Array Y",
          data: arr([7, 11, 18, 19, 21, 25], [], [1]),
        },
      ],
      result: 11,
    },
  },
];

// ============================================================================
// EXPORT ALL PATTERNS
// ============================================================================
export const binarySearchPattern: Pattern = {
  id: "binary-search",
  title: "Binary Search",
  description: "Divide search space in half to find target in logarithmic time",
  icon: "🔍",
  examples: [
    {
      id: "binary-search-basic",
      title: "Binary Search",
      description: "Standard Implementation: Find target in sorted array",
      difficulty: "easy",
      input: { nums: [-1, 0, 3, 5, 9, 12, 44, 55, 60, 100], target: 44 },
      output: 6,
      approach: "Compare the middle value with the target and discard the half that cannot contain it. Sorted order guarantees that discarded half is irrelevant.",
      code: `function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
      steps: binarySearchSteps,
    },
    {
      id: "search-2d-matrix",
      title: "Search a 2D Matrix",
      description: "Matrix flattened to 1D array logic",
      difficulty: "medium",
      input: { matrix: "3x4 grid", target: 3 },
      output: true,
      approach: "Treat the row-major sorted matrix as one sorted array. Convert each virtual middle index back into its row and column before comparing.",
      code: `function searchMatrix(matrix, target) {
  let m = matrix.length, n = matrix[0].length;
  let left = 0, right = m * n - 1;
  
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    let row = Math.floor(mid / n);
    let col = mid % n;
    let val = matrix[row][col];
    
    if (val === target) return true;
    else if (val < target) left = mid + 1;
    else right = mid - 1;
  }
  return false;
}`,
      steps: search2DMatrixSteps,
    },
    {
      id: "koko-eating-bananas",
      title: "Koko Eating Bananas",
      description: "BS on Answer: Find minimum eating speed",
      difficulty: "medium",
      input: { piles: [3, 6, 7, 11], h: 8 },
      output: 4,
      approach: "A faster eating speed never requires more hours, so feasibility is monotonic. Binary-search the smallest speed that finishes within h hours.",
      code: `function minEatingSpeed(piles, h) {
  let left = 1, right = Math.max(...piles);
  
  while (left < right) {
    let mid = Math.floor((left + right) / 2);
    let hours = 0;
    for (let p of piles) hours += Math.ceil(p / mid);
    
    if (hours <= h) right = mid;
    else left = mid + 1;
  }
  return left;
}`,
      steps: kokoEatingBananasSteps,
    },
    {
      id: "find-min-rotated",
      title: "Find Min in Rotated Array",
      description: "Compare mid with right neighbor to find pivot",
      difficulty: "medium",
      input: { nums: [3, 4, 5, 1, 2] },
      output: 1,
      approach: "Compare the middle value with the right edge. If the middle is larger, the rotation point lies to its right; otherwise the minimum remains at or left of middle.",
      code: `function findMin(nums) {
  let left = 0, right = nums.length - 1;
  
  while (left < right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return nums[left];
}`,
      steps: findMinRotatedSteps,
    },
    {
      id: "search-rotated",
      title: "Search in Rotated Array",
      description: "Identify sorted half and check range",
      difficulty: "medium",
      input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 },
      output: 4,
      approach: "One half around the midpoint is always sorted. Identify that half, check whether the target lies inside its range, and discard the other half.",
      code: `function search(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    
    // Left sorted
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid])
        right = mid - 1;
      else
        left = mid + 1;
    } 
    // Right sorted
    else {
      if (nums[mid] < target && target <= nums[right])
        left = mid + 1;
      else
        right = mid - 1;
    }
  }
  return -1;
}`,
      steps: searchRotatedSteps,
    },
    {
      id: "time-kv-store",
      title: "Time Based KV Store",
      description: "Map of lists + Binary Search on list",
      difficulty: "medium",
      input: { op: "get(foo, 3)" },
      output: "bar",
      approach: "Store each key’s timestamped values in sorted order. Binary-search for the rightmost timestamp that does not exceed the requested time.",
      code: `class TimeMap {
  constructor() {
    this.map = new Map();
  }

  set(key, value, timestamp) {
    if (!this.map.has(key)) this.map.set(key, []);
    this.map.get(key).push({ val: value, time: timestamp });
  }

  get(key, timestamp) {
    const list = this.map.get(key) || [];
    let l = 0, r = list.length - 1;
    let res = "";
    
    while (l <= r) {
      let mid = Math.floor((l + r) / 2);
      if (list[mid].time <= timestamp) {
        res = list[mid].val;
        l = mid + 1;
      } else {
        r = mid - 1;
      }
    }
    return res;
  }
}`,
      steps: timeMapSteps,
    },
    {
      id: "median-two-arrays",
      title: "Median of Two Sorted Arrays",
      description: "Partitioning two arrays to find median",
      difficulty: "hard",
      input: { nums1: [1, 3, 8, 9, 15], nums2: [7, 11, 18, 19, 21, 25] },
      output: 11,
      approach: "Binary-search a partition of the smaller array until every value on the left of both arrays is no greater than every value on the right.",
      code: `function findMedian(nums1, nums2) {
  let A = nums1, B = nums2;
  if (A.length > B.length) [A, B] = [B, A];
  
  let total = A.length + B.length;
  let half = Math.floor(total / 2);
  let l = 0, r = A.length - 1;
  
  while (true) {
    let i = Math.floor((l + r) / 2); // A pointer
    let j = half - i - 2; // B pointer
    
    let Aleft = i >= 0 ? A[i] : -Infinity;
    let Aright = i + 1 < A.length ? A[i+1] : Infinity;
    let Bleft = j >= 0 ? B[j] : -Infinity;
    let Bright = j + 1 < B.length ? B[j+1] : Infinity;
    
    if (Aleft <= Bright && Bleft <= Aright) {
      // Correct partition
      if (total % 2) return Math.min(Aright, Bright);
      return (Math.max(Aleft, Bleft) + Math.min(Aright, Bright)) / 2;
    } else if (Aleft > Bright) {
      r = i - 1;
    } else {
      l = i + 1;
    }
  }
}`,
      steps: medianSteps,
    },
  ],
};
