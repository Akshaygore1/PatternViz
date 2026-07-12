# Tickets: Expanded Detective Case catalog

Expand PatternViz from its five introductory Detective Cases into a complete 33-case learning path across Hashing, Two Pointers, Sliding Window, Stack, and Binary Search.

Work the **frontier**: any ticket whose blockers are all done. After the catalog is modularized, the five pattern expansions can proceed independently; complete the final verification after all five expansions are done.

## Modularize the Detective Case catalog

**What to build:** Preserve the existing Case Desk and case-playing experience while organizing Detective Case content into pattern-specific catalogs that can be expanded independently.

**Blocked by:** None — can start immediately.

- [x] The five existing introductory cases remain available with unchanged routes, content, scoring, and saved progress.
- [x] Detective Cases are sourced from pattern-specific catalogs and exposed through one ordered catalog to consumers.
- [x] Adding a case to one pattern does not require editing the content catalog for another pattern.
- [x] Type checking and the production build pass after the reorganization.

## Add the complete Hashing case set

**What to build:** Let learners discover and complete the remaining Hashing cases through the full Detective Case flow, covering duplicate detection, frequency analysis, grouping, prefix/suffix products, bucket ranking, Sudoku validation, string encoding, and consecutive sequences.

**Blocked by:** Modularize the Detective Case catalog.

- [x] Cases 006 through 013 appear in the Case Desk in the intended order alongside the existing Two Sum case.
- [x] Every new case provides evidence, pattern selection, prediction checkpoints, evidence pins, a misconception check, and a final explanation.
- [x] Every case drives the matching visualization and reveals the matching verified solution.
- [x] Completing or resuming any Hashing case records progress without affecting another case.

## Add the complete Two Pointers case set

**What to build:** Let learners complete the remaining Two Pointers cases through the full Detective Case flow, covering sorted pair search, three-value search, maximum container area, and trapped rain water.

**Blocked by:** Modularize the Detective Case catalog.

- [x] Cases 014 through 017 appear in the Case Desk in the intended order alongside Valid Palindrome.
- [x] Every new case provides evidence, pattern selection, prediction checkpoints, evidence pins, a misconception check, and a final explanation.
- [x] Every case drives the matching visualization and reveals the matching verified solution.
- [x] Completing or resuming any Two Pointers case records progress without affecting another case.

## Add the complete Sliding Window case set

**What to build:** Let learners complete the remaining Sliding Window cases through the full Detective Case flow, covering stock profit, character replacement, permutation matching, minimum covering windows, and rolling maximums.

**Blocked by:** Modularize the Detective Case catalog.

- [x] Cases 018 through 022 appear in the Case Desk in the intended order alongside Longest Substring.
- [x] Every new case provides evidence, pattern selection, prediction checkpoints, evidence pins, a misconception check, and a final explanation.
- [x] Every case drives the matching visualization and reveals the matching verified solution.
- [x] Completing or resuming any Sliding Window case records progress without affecting another case.

## Add the complete Stack case set

**What to build:** Let learners complete the remaining Stack cases through the full Detective Case flow, covering minimum tracking, postfix evaluation, monotonic-stack forecasting, car fleets, and largest histogram rectangles.

**Blocked by:** Modularize the Detective Case catalog.

- [x] Cases 023 through 027 appear in the Case Desk in the intended order alongside Valid Parentheses.
- [x] Every new case provides evidence, pattern selection, prediction checkpoints, evidence pins, a misconception check, and a final explanation.
- [x] Every case drives the matching visualization and reveals the matching verified solution.
- [x] Completing or resuming any Stack case records progress without affecting another case.

## Add the complete Binary Search case set

**What to build:** Let learners complete the remaining Binary Search cases through the full Detective Case flow, covering virtualized matrix search, answer-space search, rotated arrays, time-indexed lookup, and partition-based median search.

**Blocked by:** Modularize the Detective Case catalog.

- [x] Cases 028 through 033 appear in the Case Desk in the intended order alongside basic Binary Search.
- [x] Every new case provides evidence, pattern selection, prediction checkpoints, evidence pins, a misconception check, and a final explanation.
- [x] Every case drives the matching visualization and reveals the matching verified solution.
- [x] Completing or resuming any Binary Search case records progress without affecting another case.

## Verify the expanded 33-case learning path

**What to build:** Deliver a coherent, production-ready 33-case catalog whose navigation, learning flow, scoring, and saved progress work consistently from the first case through the last.

**Blocked by:** Add the complete Hashing case set; Add the complete Two Pointers case set; Add the complete Sliding Window case set; Add the complete Stack case set; Add the complete Binary Search case set.

- [x] All 33 cases have unique identifiers and consecutive case numbers and are ordered consistently throughout the experience.
- [x] Every case route opens its matching case, visualization, and solution without runtime errors.
- [x] Checkpoints reference valid visualization steps and can be completed from evidence through results.
- [x] Scores, hints, retries, weak-pattern recommendations, saved sessions, and best results behave consistently across cases.
- [x] The Case Desk and Case Player remain usable at supported mobile and desktop widths.
- [x] Linting, type checking, and the production build pass.
