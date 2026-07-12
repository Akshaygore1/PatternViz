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

// ============================================================================
// 1. OPPOSITE ENDS - Valid Palindrome
// Pattern: Start pointers at both ends, compare and move inward
// Key Insight: Palindrome has mirror symmetry, so we verify from outside-in
// Time: O(n), Space: O(1)
// ============================================================================
const validPalindromeSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Check if 'racecar' is a palindrome. Key insight: Palindromes are symmetric - chars at equal distance from center must match. Use two pointers at opposite ends.",
    codeHighlightRange: { start: 1, end: 3 },
    highlights: { pointers: { left: 0, right: 6 } },
    state: {
      array: arr(["r", "a", "c", "e", "c", "a", "r"]),
    },
  },
  {
    id: 1,
    title: "Compare s[0] and s[6]",
    description:
      "left=0 ('r'), right=6 ('r'). Characters match! This confirms the outermost pair is symmetric. Move both pointers inward.",
    codeHighlightRange: { start: 5, end: 8 },
    highlights: { pointers: { left: 0, right: 6 } },
    state: {
      array: arr(["r", "a", "c", "e", "c", "a", "r"], [0, 6]),
    },
  },
  {
    id: 2,
    title: "Compare s[1] and s[5]",
    description:
      "left=1 ('a'), right=5 ('a'). Characters match! Continue checking inner pairs.",
    codeHighlightRange: { start: 5, end: 8 },
    highlights: { pointers: { left: 1, right: 5 } },
    state: {
      array: arr(["r", "a", "c", "e", "c", "a", "r"], [1, 5], [0, 6]),
    },
  },
  {
    id: 3,
    title: "Compare s[2] and s[4]",
    description:
      "left=2 ('c'), right=4 ('c'). Characters match! One more pair to check.",
    codeHighlightRange: { start: 5, end: 8 },
    highlights: { pointers: { left: 2, right: 4 } },
    state: {
      array: arr(["r", "a", "c", "e", "c", "a", "r"], [2, 4], [0, 1, 5, 6]),
    },
  },
  {
    id: 4,
    title: "Pointers cross - Palindrome confirmed!",
    description:
      "left=3, right=3. Pointers have met/crossed (left >= right). All pairs matched successfully. 'racecar' IS a palindrome!",
    codeHighlightRange: { start: 4, end: 4 },
    highlights: { pointers: { left: 3, right: 3 } },
    state: {
      array: arr(["r", "a", "c", "e", "c", "a", "r"], [], [0, 1, 2, 3, 4, 5, 6]),
      result: true,
    },
  },
];

// ============================================================================
// 2. SORTED ARRAY TWO SUM - Two Sum II
// Pattern: Use sorted property - if sum > target, decrease right; if < target, increase left
// Key Insight: Sorted order guarantees we won't miss solutions when moving pointers
// Time: O(n), Space: O(1)
// ============================================================================
const twoSumIISteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find two numbers that sum to target=9 in sorted array [2,7,11,15]. Key insight: In a sorted array, we can use two pointers because if sum is too big, we MUST decrease (move right left), if too small, we MUST increase (move left right).",
    codeHighlightRange: { start: 1, end: 3 },
    highlights: { pointers: { left: 0, right: 3 } },
    state: {
      array: arr([2, 7, 11, 15]),
    },
  },
  {
    id: 1,
    title: "Sum = 2 + 15 = 17",
    description:
      "sum=17 > target=9. The sum is too large! Since array is sorted, moving left pointer right would only increase sum. We MUST move right pointer left to decrease the sum.",
    codeHighlightRange: { start: 5, end: 8 },
    highlights: { pointers: { left: 0, right: 3 } },
    state: {
      array: arr([2, 7, 11, 15], [0, 3]),
      hashMap: new Map<string | number, string | number>([
        ["sum", "2 + 15 = 17"],
        ["target", 9],
        ["action", "sum > target, move right"],
      ]),
    },
  },
  {
    id: 2,
    title: "Sum = 2 + 11 = 13",
    description:
      "sum=13 > target=9. Still too large. Continue moving right pointer left.",
    codeHighlightRange: { start: 5, end: 8 },
    highlights: { pointers: { left: 0, right: 2 } },
    state: {
      array: arr([2, 7, 11, 15], [0, 2]),
      hashMap: new Map<string | number, string | number>([
        ["sum", "2 + 11 = 13"],
        ["target", 9],
        ["action", "sum > target, move right"],
      ]),
    },
  },
  {
    id: 3,
    title: "Sum = 2 + 7 = 9 - Found!",
    description:
      "sum=9 === target=9. Perfect match! Return indices [0, 1]. The sorted property guaranteed we found the solution in O(n) time without hash map.",
    codeHighlightRange: { start: 6, end: 7 },
    highlights: { pointers: { left: 0, right: 1 } },
    state: {
      array: arr([2, 7, 11, 15], [], [0, 1]),
      hashMap: new Map<string | number, string | number>([
        ["sum", "2 + 7 = 9"],
        ["target", 9],
        ["match", "Found!"],
      ]),
      result: [0, 1],
    },
  },
];

// ============================================================================
// 3. THREE SUM - Reduce to Two Sum II
// Pattern: Fix one element, use two pointers for remaining two. Sort first to skip duplicates.
// Key Insight: Sorting enables both duplicate skipping AND efficient two-pointer search
// Time: O(n²), Space: O(1) excluding output
// ============================================================================
const threeSumSteps: Step[] = [
  {
    id: 0,
    title: "Sort the array",
    description:
      "Goal: Find all unique triplets that sum to 0. First, SORT the array. This enables: 1) Two-pointer technique for pairs, 2) Easy duplicate skipping by comparing adjacent elements.",
    codeHighlightRange: { start: 1, end: 2 },
    state: {
      array: arr([-1, 0, 1, 2, -1, -4]),
      hashMap: new Map<string | number, string | number>([
        ["original", "[-1, 0, 1, 2, -1, -4]"],
        ["sorted", "[-4, -1, -1, 0, 1, 2]"],
      ]),
    },
  },
  {
    id: 1,
    title: "Fix i=0, search for pair summing to 4",
    description:
      "Fix nums[0]=-4. Need two numbers summing to -(-4)=4. Set left=1, right=5. This reduces 3Sum to Two Sum II!",
    codeHighlightRange: { start: 4, end: 6 },
    highlights: { pointers: { left: 1, right: 5 } },
    state: {
      array: arr([-4, -1, -1, 0, 1, 2], [0, 1, 5]),
      hashMap: new Map<string | number, string | number>([
        ["fixed", "-4"],
        ["need", "4"],
        ["sum", "-1 + 2 = 1"],
      ]),
    },
  },
  {
    id: 2,
    title: "No pair sums to 4",
    description:
      "Tried all pairs with i=0: max possible sum is -1+2=1 < 4. No valid triplet with -4. Move to next i.",
    codeHighlightRange: { start: 7, end: 9 },
    state: {
      array: arr([-4, -1, -1, 0, 1, 2], [0]),
      hashMap: new Map<string | number, string | number>([
        ["fixed", "-4"],
        ["maxSum", "-1 + 2 = 1"],
        ["need", "4"],
        ["result", "No pair found"],
      ]),
    },
  },
  {
    id: 3,
    title: "Fix i=1, search for pair summing to 1",
    description:
      "Fix nums[1]=-1. Need two numbers summing to -(-1)=1. Set left=2, right=5. Search begins.",
    codeHighlightRange: { start: 4, end: 6 },
    highlights: { pointers: { left: 2, right: 5 } },
    state: {
      array: arr([-4, -1, -1, 0, 1, 2], [1, 2, 5]),
      hashMap: new Map<string | number, string | number>([
        ["fixed", "-1"],
        ["need", "1"],
        ["sum", "-1 + 2 = 1"],
      ]),
    },
  },
  {
    id: 4,
    title: "Found triplet [-1, -1, 2]!",
    description:
      "sum = -1 + 2 = 1 = target! Found triplet [-1, -1, 2]. Add to result. Now skip duplicates and continue searching.",
    codeHighlightRange: { start: 10, end: 14 },
    highlights: { pointers: { left: 2, right: 5 } },
    state: {
      array: arr([-4, -1, -1, 0, 1, 2], [], [1, 2, 5]),
      hashMap: new Map<string | number, string | number>([
        ["triplet", "[-1, -1, 2]"],
        ["sum", "-1 + (-1) + 2 = 0"],
      ]),
      result: [[-1, -1, 2]],
    },
  },
  {
    id: 5,
    title: "Continue search, find [-1, 0, 1]",
    description:
      "After moving pointers: left=3, right=4. sum = 0 + 1 = 1 = target! Found another triplet [-1, 0, 1].",
    codeHighlightRange: { start: 10, end: 14 },
    highlights: { pointers: { left: 3, right: 4 } },
    state: {
      array: arr([-4, -1, -1, 0, 1, 2], [1, 3, 4]),
      hashMap: new Map<string | number, string | number>([
        ["triplet", "[-1, 0, 1]"],
        ["sum", "-1 + 0 + 1 = 0"],
      ]),
      result: [[-1, -1, 2], [-1, 0, 1]],
    },
  },
  {
    id: 6,
    title: "Skip duplicate i=2",
    description:
      "nums[2]=-1 === nums[1]=-1. Skip duplicate to avoid duplicate triplets! This is why we sorted.",
    codeHighlightRange: { start: 5, end: 5 },
    state: {
      array: arr([-4, -1, -1, 0, 1, 2], [1, 2]),
      hashMap: new Map<string | number, string | number>([
        ["nums[1]", "-1"],
        ["nums[2]", "-1"],
        ["action", "Skip duplicate!"],
      ]),
    },
  },
  {
    id: 7,
    title: "Complete - All unique triplets found",
    description:
      "Checked all possible i values. Found 2 unique triplets that sum to 0: [[-1,-1,2], [-1,0,1]].",
    codeHighlightRange: { start: 17, end: 17 },
    state: {
      array: arr([-4, -1, -1, 0, 1, 2], [], [1, 2, 3, 4, 5]),
      result: [[-1, -1, 2], [-1, 0, 1]],
    },
  },
];

// ============================================================================
// 4. CONTAINER WITH MOST WATER
// Pattern: Start wide, greedily move the shorter height inward
// Key Insight: Moving the taller line can ONLY decrease area (width shrinks, height capped by shorter)
// Time: O(n), Space: O(1)
// ============================================================================
const containerWithMostWaterSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Find max water container. Area = min(heights) x width. Key insight: Start with widest container. Moving the TALLER line inward can only decrease area (width shrinks, height is still capped by shorter line). So always move the SHORTER line.",
    codeHighlightRange: { start: 1, end: 4 },
    highlights: { pointers: { left: 0, right: 8 } },
    state: {
      array: arr([1, 8, 6, 2, 5, 4, 8, 3, 7]),
      hashMap: new Map<string | number, string | number>([
        ["width", 8],
        ["height", "min(1, 7) = 1"],
        ["area", "1 x 8 = 8"],
        ["maxArea", 8],
      ]),
    },
  },
  {
    id: 1,
    title: "Move left (shorter: 1 < 7)",
    description:
      "heights[0]=1 < heights[8]=7. Move left pointer right. Why? Keeping the shorter line limits our height. Only by replacing it can we potentially find a taller container.",
    codeHighlightRange: { start: 6, end: 9 },
    highlights: { pointers: { left: 0, right: 8 } },
    state: {
      array: arr([1, 8, 6, 2, 5, 4, 8, 3, 7], [0, 8]),
      hashMap: new Map<string | number, string | number>([
        ["left_height", 1],
        ["right_height", 7],
        ["action", "1 < 7, move left"],
      ]),
    },
  },
  {
    id: 2,
    title: "Calculate new area",
    description:
      "New container: left=1 (height=8), right=8 (height=7). Area = min(8,7) x 7 = 49. New max!",
    codeHighlightRange: { start: 5, end: 5 },
    highlights: { pointers: { left: 1, right: 8 } },
    state: {
      array: arr([1, 8, 6, 2, 5, 4, 8, 3, 7], [1, 8]),
      hashMap: new Map<string | number, string | number>([
        ["width", 7],
        ["height", "min(8, 7) = 7"],
        ["area", "7 x 7 = 49"],
        ["maxArea", 49],
      ]),
    },
  },
  {
    id: 3,
    title: "Move right (shorter: 7 < 8)",
    description:
      "heights[1]=8 > heights[8]=7. Move right pointer left. The right line is shorter, so we try to replace it.",
    codeHighlightRange: { start: 10, end: 11 },
    highlights: { pointers: { left: 1, right: 8 } },
    state: {
      array: arr([1, 8, 6, 2, 5, 4, 8, 3, 7], [1, 8]),
      hashMap: new Map<string | number, string | number>([
        ["left_height", 8],
        ["right_height", 7],
        ["action", "7 < 8, move right"],
      ]),
    },
  },
  {
    id: 4,
    title: "Calculate area at [1, 7]",
    description:
      "Container: left=1 (height=8), right=7 (height=3). Area = min(8,3) x 6 = 18. Less than max.",
    codeHighlightRange: { start: 5, end: 5 },
    highlights: { pointers: { left: 1, right: 7 } },
    state: {
      array: arr([1, 8, 6, 2, 5, 4, 8, 3, 7], [1, 7]),
      hashMap: new Map<string | number, string | number>([
        ["width", 6],
        ["height", "min(8, 3) = 3"],
        ["area", "3 x 6 = 18"],
        ["maxArea", 49],
      ]),
    },
  },
  {
    id: 5,
    title: "Continue until pointers meet",
    description:
      "Keep moving shorter pointer inward, calculating areas. We check [1,6]=24, [1,5]=16, [1,4]=15, [1,3]=6, [1,2]=6, then pointers cross.",
    codeHighlightRange: { start: 6, end: 11 },
    highlights: { pointers: { left: 1, right: 6 } },
    state: {
      array: arr([1, 8, 6, 2, 5, 4, 8, 3, 7], [1, 6]),
      hashMap: new Map<string | number, string | number>([
        ["checking", "remaining pairs..."],
        ["maxArea", 49],
      ]),
    },
  },
  {
    id: 6,
    title: "Maximum area found!",
    description:
      "Pointers have crossed. Maximum area was 49 (between indices 1 and 8, heights 8 and 7). The greedy approach guarantees we found the optimal solution.",
    codeHighlightRange: { start: 13, end: 13 },
    state: {
      array: arr([1, 8, 6, 2, 5, 4, 8, 3, 7], [], [1, 8]),
      hashMap: new Map<string | number, string | number>([
        ["bestLeft", "index 1 (height 8)"],
        ["bestRight", "index 8 (height 7)"],
        ["maxArea", 49],
      ]),
      result: 49,
    },
  },
];

// ============================================================================
// 5. TRAPPING RAIN WATER
// Pattern: Two pointers with running max from both sides
// Key Insight: Water at position i = min(maxLeft, maxRight) - height[i]. Process from smaller max side.
// Time: O(n), Space: O(1)
// ============================================================================
const trappingRainWaterSteps: Step[] = [
  {
    id: 0,
    title: "Initialize",
    description:
      "Goal: Calculate trapped water. Key insight: Water at any position = min(tallest_left, tallest_right) - current_height. Use two pointers with running maxLeft and maxRight. Process from the side with SMALLER max (that side's water level is determined).",
    codeHighlightRange: { start: 1, end: 5 },
    highlights: { pointers: { left: 0, right: 11 } },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]),
      hashMap: new Map<string | number, string | number>([
        ["leftMax", 0],
        ["rightMax", 0],
        ["water", 0],
      ]),
    },
  },
  {
    id: 1,
    title: "Process left=0",
    description:
      "height[0]=0. Update leftMax=max(0,0)=0. leftMax(0) <= rightMax(0), so process left. Water = 0-0 = 0. Move left++.",
    codeHighlightRange: { start: 7, end: 12 },
    highlights: { pointers: { left: 0, right: 11 } },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], [0, 11]),
      hashMap: new Map<string | number, string | number>([
        ["leftMax", 0],
        ["rightMax", 0],
        ["water_here", 0],
        ["total", 0],
      ]),
    },
  },
  {
    id: 2,
    title: "Process left=1",
    description:
      "height[1]=1. Update leftMax=max(0,1)=1. leftMax(1) <= rightMax(0)? No, process right side instead. height[11]=1, rightMax=1. Water = 1-1 = 0.",
    codeHighlightRange: { start: 13, end: 18 },
    highlights: { pointers: { left: 1, right: 11 } },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], [1, 11]),
      hashMap: new Map<string | number, string | number>([
        ["leftMax", 1],
        ["rightMax", 1],
        ["processing", "right side"],
        ["total", 0],
      ]),
    },
  },
  {
    id: 3,
    title: "Process positions 2-3",
    description:
      "At position 2: height=0, leftMax=1, water=1-0=1. At position 3: height=2, update leftMax=2, water=0 (height >= leftMax). Total so far: 1.",
    codeHighlightRange: { start: 7, end: 12 },
    highlights: { pointers: { left: 3, right: 10 } },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], [2, 3, 10]),
      hashMap: new Map<string | number, string | number>([
        ["leftMax", 2],
        ["rightMax", 2],
        ["water_at_2", "1-0=1"],
        ["water_at_3", "2-2=0"],
        ["total", 1],
      ]),
    },
  },
  {
    id: 4,
    title: "Process positions 4-6",
    description:
      "At 4: height=1, water=2-1=1. At 5: height=0, water=2-0=2. At 6: height=1, water=2-1=1. Running total: 1+1+2+1=5.",
    codeHighlightRange: { start: 7, end: 12 },
    highlights: { pointers: { left: 6, right: 9 } },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], [4, 5, 6, 9]),
      hashMap: new Map<string | number, string | number>([
        ["leftMax", 2],
        ["rightMax", 2],
        ["water_4_5_6", "1 + 2 + 1 = 4"],
        ["total", 5],
      ]),
    },
  },
  {
    id: 5,
    title: "Process position 7 - New leftMax",
    description:
      "At 7: height=3 > leftMax=2. Update leftMax=3. No water trapped here (we're at the peak). Continue.",
    codeHighlightRange: { start: 8, end: 10 },
    highlights: { pointers: { left: 7, right: 9 } },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], [7, 9]),
      hashMap: new Map<string | number, string | number>([
        ["leftMax", 3],
        ["rightMax", 2],
        ["water_at_7", "peak, no water"],
        ["total", 5],
      ]),
    },
  },
  {
    id: 6,
    title: "Process remaining from right",
    description:
      "leftMax=3 > rightMax=2, so process from right. At 9: height=1, rightMax=2, water=2-1=1. Total: 6.",
    codeHighlightRange: { start: 13, end: 18 },
    highlights: { pointers: { left: 8, right: 9 } },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], [8, 9]),
      hashMap: new Map<string | number, string | number>([
        ["leftMax", 3],
        ["rightMax", 2],
        ["water_at_9", "2-1=1"],
        ["total", 6],
      ]),
    },
  },
  {
    id: 7,
    title: "Complete - Total water trapped",
    description:
      "Pointers crossed. Total water trapped = 6 units. The two-pointer approach let us compute this in O(n) time and O(1) space by tracking running maxes from both sides.",
    codeHighlightRange: { start: 20, end: 20 },
    state: {
      array: arr([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], [], [2, 4, 5, 6, 9]),
      hashMap: new Map<string | number, string | number>([
        ["positions", "2, 4, 5, 6, 9"],
        ["water", "1 + 1 + 2 + 1 + 1"],
        ["total", 6],
      ]),
      result: 6,
    },
  },
];

// ============================================================================
// EXPORT ALL PATTERNS
// ============================================================================
export const twoPointersPattern: Pattern = {
  id: "two-pointers",
  title: "Two Pointers",
  description: "Use two pointers to traverse from both ends or at different speeds",
  icon: "👆",
  examples: [
    // 1. Opposite Ends - Valid Palindrome
    {
      id: "valid-palindrome",
      title: "Valid Palindrome",
      description: "Opposite Ends: Compare characters from both ends moving inward",
      difficulty: "easy",
      input: { s: "racecar" },
      output: true,
      approach: "Compare matching positions from the outside inward. A mismatch disproves a palindrome; if the pointers cross without one, the string is valid.",
      code: `function isPalindrome(s) {
  // Remove non-alphanumeric and lowercase
  s = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}`,
      steps: validPalindromeSteps,
    },
    // 2. Sorted Array Two Sum
    {
      id: "two-sum-ii",
      title: "Two Sum II - Sorted Array",
      description: "Sorted Property: Sum too big -> decrease right, too small -> increase left",
      difficulty: "medium",
      input: { nums: [2, 7, 11, 15], target: 9 },
      output: [0, 1],
      approach: "Because the array is sorted, a sum that is too small can only improve by moving left forward, while a sum that is too large can only improve by moving right backward.",
      code: `function twoSum(nums, target) {
  let left = 0, right = nums.length - 1;
  
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) {
      return [left, right];
    } else if (sum < target) {
      left++;  // Need bigger sum
    } else {
      right--; // Need smaller sum
    }
  }
  return []; // No solution
}`,
      steps: twoSumIISteps,
    },
    // 3. Three Sum - Reduce to Two Sum II
    {
      id: "three-sum",
      title: "3Sum",
      description: "Fix + Two Pointers: Fix one element, reduce to Two Sum II",
      difficulty: "medium",
      input: { nums: [-1, 0, 1, 2, -1, -4], target: 0 },
      output: [[-1, -1, 2], [-1, 0, 1]],
      approach: "Sort the values, fix one number, and use opposing pointers to find the remaining pair. Skip repeated fixed values so each triplet is unique.",
      code: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i-1]) continue; // Skip duplicates
    
    let left = i + 1, right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left+1]) left++;
        while (left < right && nums[right] === nums[right-1]) right--;
        left++; right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return result;
}`,
      steps: threeSumSteps,
    },
    // 4. Container With Most Water
    {
      id: "container-with-most-water",
      title: "Container With Most Water",
      description: "Greedy: Always move the shorter height pointer inward",
      difficulty: "medium",
      input: { height: [1, 8, 6, 2, 5, 4, 8, 3, 7] },
      output: 49,
      approach: "The shorter wall limits the area. Move only that pointer because moving the taller wall cannot raise the current limiting height.",
      code: `function maxArea(height) {
  let left = 0, right = height.length - 1;
  let maxArea = 0;
  
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    maxArea = Math.max(maxArea, area);
    
    // Move the shorter line - moving taller can only decrease area
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }
  return maxArea;
}`,
      steps: containerWithMostWaterSteps,
    },
    // 5. Trapping Rain Water
    {
      id: "trapping-rain-water",
      title: "Trapping Rain Water",
      description: "Running Max: Water level = min(maxLeft, maxRight) - height",
      difficulty: "hard",
      input: { height: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] },
      output: 6,
      approach: "Track the best wall seen from each side. Process the side with the lower boundary because that boundary fixes how much water can be counted safely.",
      code: `function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0;
  let water = 0;
  
  while (left < right) {
    if (height[left] < height[right]) {
      // Process left side
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        water += leftMax - height[left];
      }
      left++;
    } else {
      // Process right side
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        water += rightMax - height[right];
      }
      right--;
    }
  }
  return water;
}`,
      steps: trappingRainWaterSteps,
    },
  ],
};
