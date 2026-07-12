import type { Example, LearningMeta, Pattern } from "./index";

const metadata: Record<string, LearningMeta> = {
  "two-sum": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "Store what you have seen so the complement becomes a constant-time lookup." },
  "contains-duplicate": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "A set turns repeated scanning into a single pass." },
  "top-k-frequent": { complexity: { time: "O(n log n)", space: "O(n)" }, takeaway: "Count first, then rank the distinct values instead of the full input." },
  "group-anagrams": { complexity: { time: "O(n · k log k)", space: "O(nk)" }, takeaway: "Convert equivalent values into the same canonical key." },
  "product-except-self": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "Combine information accumulated from the left and the right." },
  "bucket-sort-frequent": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "When frequency is bounded by n, use it as a bucket index." },
  "valid-sudoku": { complexity: { time: "O(n²)", space: "O(n²)" }, takeaway: "Track independent constraints with row, column, and box keys." },
  "encode-decode-strings": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "Prefix variable-length data with its length to remove delimiter ambiguity." },
  "longest-consecutive": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "Only expand from numbers that start a sequence." },
  "valid-palindrome": { complexity: { time: "O(n)", space: "O(1)" }, takeaway: "Move inward from both ends while skipping irrelevant characters." },
  "two-sum-ii": { complexity: { time: "O(n)", space: "O(1)" }, takeaway: "Sorted order tells you which pointer must move after each comparison." },
  "three-sum": { complexity: { time: "O(n²)", space: "O(1)" }, takeaway: "Sort once, fix one value, then solve the remaining two-sum with pointers." },
  "container-with-most-water": { complexity: { time: "O(n)", space: "O(1)" }, takeaway: "Move the shorter wall because it is the only move that can improve area." },
  "trapping-rain-water": { complexity: { time: "O(n)", space: "O(1)" }, takeaway: "The smaller boundary determines the water level you can safely calculate." },
  "best-time-stock": { complexity: { time: "O(n)", space: "O(1)" }, takeaway: "Keep the cheapest buy seen so far and score every possible sell." },
  "longest-substring": { complexity: { time: "O(n)", space: "O(k)" }, takeaway: "Grow while valid; move the left edge only when the window breaks a rule." },
  "longest-repeating-char-replacement": { complexity: { time: "O(n)", space: "O(k)" }, takeaway: "A window is valid when its non-majority characters fit within k replacements." },
  "permutation-in-string": { complexity: { time: "O(n)", space: "O(k)" }, takeaway: "Compare fixed-size character-frequency windows instead of generating permutations." },
  "minimum-window-substring": { complexity: { time: "O(n)", space: "O(k)" }, takeaway: "Expand until valid, then shrink aggressively while preserving validity." },
  "sliding-window-maximum": { complexity: { time: "O(n)", space: "O(k)" }, takeaway: "A monotonic deque keeps only values that can still become the maximum." },
  "valid-parentheses": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "The most recent unmatched opener must match the next closer." },
  "min-stack": { complexity: { time: "O(1) per operation", space: "O(n)" }, takeaway: "Store the minimum-so-far with each pushed value." },
  "eval-rpn": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "Operands wait on the stack until an operator can consume them." },
  "daily-temperatures": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "Keep unresolved indices in decreasing temperature order." },
  "car-fleet": { complexity: { time: "O(n log n)", space: "O(n)" }, takeaway: "Process cars from nearest to target; slower arrival times create new fleets." },
  "largest-rectangle": { complexity: { time: "O(n)", space: "O(n)" }, takeaway: "A rising stack delays area calculation until a shorter bar fixes the right boundary." },
  "binary-search-basic": { complexity: { time: "O(log n)", space: "O(1)" }, takeaway: "Each comparison must discard half of a sorted search space." },
  "search-2d-matrix": { complexity: { time: "O(log(mn))", space: "O(1)" }, takeaway: "Map a sorted matrix onto one virtual sorted array." },
  "koko-eating-bananas": { complexity: { time: "O(n log m)", space: "O(1)" }, takeaway: "Binary-search the answer when feasibility changes monotonically." },
  "find-min-rotated": { complexity: { time: "O(log n)", space: "O(1)" }, takeaway: "Compare with the right edge to identify which side contains the rotation pivot." },
  "search-rotated": { complexity: { time: "O(log n)", space: "O(1)" }, takeaway: "One half is always sorted; use the target range to choose the other half." },
  "time-kv-store": { complexity: { time: "O(log n) get", space: "O(n)" }, takeaway: "Binary-search for the rightmost timestamp that does not exceed the target." },
  "median-two-arrays": { complexity: { time: "O(log min(m,n))", space: "O(1)" }, takeaway: "Binary-search a partition where every left-side value is no larger than every right-side value." },
};

export function getLearningMeta(pattern: Pattern, example: Example): LearningMeta {
  return example.complexity && example.takeaway
    ? { complexity: example.complexity, takeaway: example.takeaway }
    : metadata[example.id] ?? {
        complexity: { time: "Varies", space: "Varies" },
        takeaway: pattern.description,
      };
}
