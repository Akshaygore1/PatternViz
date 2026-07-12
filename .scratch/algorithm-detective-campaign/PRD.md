# PatternViz Algorithm Detective Campaign

Status: ready-for-agent

## Problem Statement

PatternViz currently provides a strong visual and detective-themed foundation for learning 33 interview questions across Arrays and Hashing, Two Pointers, Sliding Window, Stack, and Binary Search. Its guided stages help learners inspect evidence, choose an approach, predict state changes, find bugs, and assemble an explanation.

However, the current experience can create the feeling of learning without proving independent interview ability. Pattern labels and leading objectives can reveal the intended technique. Most assessed interactions are recognition-based choices, the same stage sequence can become repetitive, a single score can conceal dependence on hints, and completed cases do not establish that the learner can later recognize and construct a solution from a cold prompt. Adding more questions to the current catalogue would also increase clutter without creating a coherent beginner-to-advanced journey.

The target learner already knows general programming fundamentals but dislikes conventional DSA practice and wants to become interview-ready. They need an experience that is approachable and genuinely game-like while progressively training them to understand a problem, recognize a pattern without labels, construct language-neutral pseudocode, debug failures, reason about complexity and edge cases, and explain a solution under realistic interview pressure.

## Solution

Transform PatternViz into a self-paced, frontend-only Algorithm Detective Agency campaign. The existing 33 questions form the initial curated curriculum rather than a commitment to reproduce an entire external question list. Chapters follow conceptual dependencies, begin with pattern-specific prerequisite dossiers, and progress through guided academy missions, less-guided field missions, original transfer cases, unlabeled boss investigations, and short spaced cold-case reviews.

Structured, language-neutral pseudocode becomes the primary construction medium. It executes locally against test cases, produces visualization events, detects runaway execution through operation limits, and provides useful failing evidence. Early missions scaffold pseudocode through ordering and gap-filling; advanced missions require independent construction.

The detective fantasy becomes a coherent product identity rather than decorative copy. Learners progress through agency divisions, case walls, detective ranks, specializations, promotion investigations, and light skippable narrative. Story progress never blocks a struggling learner, but mastery and promotion require independent performance on unlabeled transfer cases. Gamification rewards demonstrated competency rather than grinding, punitive streaks, or global competition.

The campaign remains fully self-paced and local to the browser. V1 has no backend, accounts, cloud synchronization, shared leaderboard, AI evaluator, progress export, or cross-device transfer.

## User Stories

1. As a developer who dislikes DSA practice, I want the platform to feel like a detective game, so that beginning another problem feels inviting rather than like opening a question bank.
2. As an interview candidate, I want the campaign to train independent problem solving, so that my in-game progress reflects skills I can use in an actual interview.
3. As a learner, I want the existing questions arranged into a coherent beginner-to-advanced path, so that I always understand what to practise next.
4. As a learner, I want the campaign to reveal only my current chapter and nearby destinations prominently, so that an expanding curriculum does not become visually overwhelming.
5. As an exploratory learner, I want an optional case archive, so that I can revisit or freely select unlocked material without disrupting the guided campaign.
6. As a learner beginning a new pattern, I want a prerequisite dossier, so that I understand the pattern-specific mental model before attempting its cases.
7. As an experienced learner, I want to test out of a prerequisite dossier, so that I do not repeat concepts I already understand.
8. As a learner who fails a test-out challenge, I want to be directed only to the relevant dossier material, so that remediation is focused rather than repetitive.
9. As a beginner in a chapter, I want academy missions to reveal the pattern and provide strong guidance, so that I can learn the reasoning safely.
10. As a progressing learner, I want field missions to hide the pattern category, so that I practise distinguishing among techniques I have already learned.
11. As a learner seeking mastery, I want boss investigations to remove leading objectives and scaffolding, so that I can prove independent recognition and construction.
12. As a learner, I want canonical interview problems to introduce important patterns, so that I become familiar with common questions and terminology.
13. As an interview candidate, I want original transfer cases after canonical cases, so that I prove understanding rather than memorizing a known solution.
14. As a learner, I want chapter order based on conceptual dependencies, so that each mission builds on skills established by earlier missions.
15. As a learner, I want varied mission formats, so that repeated practice does not become a predictable six-screen routine.
16. As a learner, I want to identify approaches from evidence, so that I practise pattern recognition.
17. As a learner, I want to predict algorithm state before animations advance, so that visualizations require active reasoning rather than passive watching.
18. As a learner, I want to reorder pseudocode fragments, so that I can practise algorithm structure with low initial friction.
19. As a progressing learner, I want to fill meaningful gaps in pseudocode, so that responsibility increases gradually.
20. As an advanced learner, I want an empty structured pseudocode notebook, so that I can construct a complete solution without language-syntax distractions.
21. As a learner, I want the pseudocode runner to execute entirely in my browser, so that the learning experience works without an account or backend.
22. As a learner, I want pseudocode failures reported as concrete test evidence, so that I can investigate and repair my own reasoning.
23. As a learner, I want runaway loops stopped safely, so that an incorrect algorithm does not freeze the application.
24. As a learner, I want pseudocode execution to drive the existing visualizations, so that my own algorithm—not only a prepared solution—can be traced visually.
25. As a learner, I want to repair believable incorrect algorithms, so that debugging becomes a first-class interview skill.
26. As a learner, I want to find counterexamples, so that I learn why an attractive but incorrect approach fails.
27. As a learner, I want to compare valid approaches, so that I understand optimization trade-offs rather than memorizing one answer.
28. As a struggling learner, I want progressive hints, so that I can receive the smallest useful intervention before seeing the solution.
29. As a learner, I want hints to progress from a constraint-focused nudge through observations, strategy, pseudocode fragments, and a guided walkthrough, so that help remains proportional to my need.
30. As a learner, I want using help to affect my independence assessment rather than prevent story progress, so that I can continue without mistaking assistance for mastery.
31. As a stuck learner, I want to reveal the complete solution after making a meaningful attempt, so that I never reach a permanent dead end.
32. As a learner who reveals a solution, I want a later reconstruction challenge, so that assisted understanding can become independent mastery.
33. As a learner, I want solution reviews to compare brute force, optimized reasoning, pseudocode, complexity, edge cases, and common mistakes, so that I understand the full interview explanation.
34. As a learner, I want early explanations assembled from structured fragments, so that I learn a repeatable explanation format.
35. As an advanced learner, I want to produce a structured case report containing brute force, optimization, invariant, complexity, and edge cases, so that I can rehearse interview communication.
36. As a learner, I want an optional local speaking rehearsal with a model explanation and self-review checklist, so that I can practise aloud without an AI evaluator.
37. As a learner, I want ordinary investigations to fit into approximately 10 to 15 minutes, so that daily practice has low activation energy.
38. As a beginner, I want academy missions to be untimed, so that anxiety does not interfere with understanding.
39. As a field learner, I want soft target times rather than automatic failure, so that I gradually develop speed while preserving correctness.
40. As an advanced learner, I want boss and mock-interview missions to use visible time limits, so that I practise realistic interview pressure.
41. As a learner, I want timing separated into recognition, construction, debugging, and explanation phases, so that I know where time is being lost.
42. As a learner who is distracted by countdowns, I want to hide timer visibility, so that timing data can be collected without increasing anxiety.
43. As a learner who completes a case with help, I want the story to continue, so that struggling does not block motivation.
44. As a learner, I want assisted completion and independent case closure shown as different states, so that progress remains honest.
45. As a learner, I want chapter mastery to require an unlabeled original transfer boss, so that a chapter badge represents transferable ability.
46. As a learner who does not pass a boss, I want to continue with other unlocked activity and receive targeted remediation, so that one weakness does not halt the entire campaign.
47. As a returning learner, I want short cold-case alerts based on earlier weaknesses, so that important reasoning remains retrievable over time.
48. As a learner, I want reviews to target the skill I missed rather than replay the whole case, so that repetition remains efficient.
49. As a learner who repeatedly demonstrates mastery, I want review frequency to decrease, so that time is spent on weaker material.
50. As a self-paced learner, I want reviews to appear when I return without deadlines or missed-day penalties, so that the platform supports consistency without guilt.
51. As a learner, I want a competency profile covering recognition, construction, tracing, debugging, complexity, edge cases, explanation, independence, and eventually speed, so that feedback identifies specific strengths and weaknesses.
52. As a learner, I want a total case score to remain secondary, so that one strong area cannot conceal a critical interview weakness.
53. As a learner, I want detective rank to require minimum competency thresholds, so that rank represents ability rather than accumulated activity.
54. As a player, I want agency divisions and a case wall to evolve as I progress, so that mastery has a visible and satisfying representation.
55. As a player, I want specializations and light cosmetic rewards tied to meaningful achievements, so that rewards reinforce genuine learning behaviors.
56. As a player, I want concise and skippable narrative, so that the detective world adds personality without delaying practice.
57. As a player, I want chapter promotion events and connected mysteries, so that the campaign has momentum beyond isolated questions.
58. As a learner, I want streaks to reward returning without punishing missed days, so that gamification does not become manipulative.
59. As a learner, I want personal bests and mastery comparisons rather than a global leaderboard, so that progress is motivating and fair in a frontend-only product.
60. As a returning learner, I want my campaign state retained in the same browser, so that I can resume my current case and local progression.
61. As a keyboard user, I want every investigation interaction usable without a mouse, so that the game is accessible and efficient.
62. As a learner with motion sensitivity, I want reduced-motion behavior, so that algorithm visualization remains usable without unnecessary animation.
63. As a learner with color-vision differences, I want state and correctness communicated through text, shape, and iconography as well as color, so that evidence is never ambiguous.
64. As a learner using a small screen, I want the mission, evidence, pseudocode, and visualization interfaces to remain understandable, so that the campaign is not limited to desktop use.
65. As a curriculum author, I want every new case to declare its chapter, prerequisites, learning objective, canonical or transfer role, mission format, misconception, hints, test evidence, and competencies, so that expanding the curriculum does not reduce quality.
66. As a curriculum author, I want new missions inserted into a dependency graph rather than appended to one list, so that curriculum growth does not create clutter.
67. As a product owner, I want the initial release to deepen the existing 33 cases before adding broad new coverage, so that PatternViz proves its learning model before expanding question count.

## Implementation Decisions

- V1 remains a client-rendered, frontend-only application. It introduces no server APIs, authentication, remote database, or cloud persistence.
- The existing 33 cases across five pattern chapters form the initial campaign. The curriculum is curated and expandable; matching an external list's total question count is not a requirement.
- Curriculum navigation is represented as a dependency-aware campaign map with progressive disclosure. The current chapter and nearby destinations receive primary emphasis; unlocked and completed material remains available in a secondary case archive.
- Each chapter supports a prerequisite dossier and a short test-out challenge. Dossiers teach pattern-specific reasoning and assume the learner already knows programming fundamentals such as variables, loops, functions, arrays, maps, sets, stacks, and basic complexity terminology.
- A mission declares its learning role: academy, field, transfer, boss, cold review, or mock interview. Mission role determines how much pattern labeling, objective guidance, hinting, timing, and pseudocode scaffolding is available.
- Academy missions may reveal their chapter and pattern. Field missions hide the pattern category while limiting candidates to previously learned skills. Boss and mock-interview missions remove leading pattern labels and solution-revealing objectives.
- Canonical cases introduce common interview patterns. Each important pattern gains an original transfer variant before chapter mastery can be awarded.
- The current fixed case stages become reusable mission mechanics rather than a mandatory sequence. Mission definitions select only the mechanics needed for their learning objective.
- Structured pseudocode is the primary solution language. Its initial vocabulary is intentionally small and language-neutral, covering values, variables, collections, indexing, assignment, conditionals, loops, function calls, returns, and pattern-relevant operations.
- Pseudocode is parsed into a deterministic internal representation and executed in an isolated browser context. Execution enforces operation and time limits, produces structured results, and cannot freeze the main interface.
- Mission test cases evaluate observable input/output behavior. Hidden-in-the-interface cases improve learning feedback but are not treated as secure secrets because all V1 assets are delivered to the browser.
- Pseudocode execution emits domain-level visualization events consumed by the existing array, map, stack, matrix, pointer, and sliding-window visualizers. Visual rendering remains separate from algorithm execution.
- Pseudocode scaffolding decreases by mission role: fragment ordering, gap filling, partial construction, then independent construction.
- JavaScript or Python translation challenges are optional later extensions and are not required for initial campaign mastery.
- Hints form a five-level evidence ladder: constraint nudge, useful observation, strategic direction, pseudocode fragment, and guided walkthrough. Missions may customize wording while preserving these help levels.
- Assistance never prevents story completion. Case outcome records whether completion was assisted or independent and which competencies required help.
- Complete solutions become available only after a meaningful attempt. Before reveal, the system prioritizes failing evidence, debugging, and progressive hints. A reveal creates a future reconstruction review.
- Solution review presents brute-force reasoning, optimized reasoning, invariant, structured pseudocode, complexity, edge cases, and common misconceptions.
- Explanation training progresses from assembling fragments to producing a structured case report. Optional speaking rehearsal and playback may use browser-local media capabilities, but V1 does not claim to score natural speech automatically.
- Ordinary missions target a 10-to-15-minute experience. Academy missions are untimed, field missions use non-blocking target times, and boss or mock-interview missions may enforce a visible limit.
- Timing records meaningful phases separately. Timer visibility is a user preference and does not change whether a timed mission records elapsed time.
- Progression separates story completion from mastery. Learners may continue after assisted cases or unsuccessful bosses, while detective promotions require minimum competency thresholds and independent unlabeled transfer performance.
- Assessment stores a competency profile instead of relying on one aggregate score. Initial competencies are pattern recognition, algorithm construction, state tracing, debugging, complexity reasoning, edge-case testing, explanation, and independence. Interview speed is introduced only in timed advanced modes.
- A total score may remain as a secondary replay signal but cannot independently award mastery or rank.
- Local adaptive review schedules short cold-case activities based on observed weaknesses, hint usage, solution reveals, and elapsed practice opportunities. Reviews appear on return without daily deadlines or punitive missed-day behavior.
- Detective rank, agency divisions, case-wall progress, specializations, promotion events, light cosmetics, and concise narrative provide the primary game progression. Rewards are tied to distinct mastery behaviors and cannot be farmed through unlimited easy repetition.
- The narrative is episodic, concise, and skippable. The algorithmic task remains the central investigation.
- V1 is single-player. Comparisons are against the learner's own prior attempts; there is no global or simulated leaderboard.
- Campaign state remains in browser storage. Existing saved case progress should be migrated or interpreted safely when the richer progression model is introduced, rather than being discarded without warning.
- New case definitions must declare chapter dependencies, learning objective, canonical or transfer status, mission role, supported mechanics, misconception model, progressive hints, evaluation evidence, target competencies, timing mode, and mastery contribution.
- Accessibility is part of mission behavior: keyboard operability, visible focus, semantic feedback, reduced motion, non-color-only state communication, and responsive layouts are acceptance requirements.
- Implementation should deepen and reorganize the existing curriculum before materially expanding its breadth.

## Testing Decisions

- Tests assert externally visible learner behavior and stable domain outcomes rather than component structure, CSS implementation, parser internals, or storage call counts.
- The primary seam is the complete browser-level learner journey. It covers entering a chapter, studying or testing out of a dossier, completing academy and field missions, using graduated hints, submitting pseudocode, investigating failed evidence, revealing a solution, closing a case, attempting an unlabeled transfer boss, receiving competency feedback, and encountering a targeted cold review.
- Browser-level coverage verifies that academy missions may reveal the pattern while field and boss missions do not leak it through labels, headings, objectives, navigation, or solution copy.
- Browser-level coverage verifies the distinction between assisted completion, independent closure, and chapter mastery, including continuation after struggle and promotion only after competency requirements are met.
- Browser-level coverage verifies self-paced review behavior, absence of missed-day penalties, timer-mode differences, hidden-timer preference, local progress restoration, keyboard navigation, and reduced-motion presentation.
- A focused deterministic seam covers the pseudocode engine because malformed programs, edge cases, loops, and event production require dense input coverage that would be inefficient solely through full browser journeys.
- Pseudocode tests provide source text plus mission inputs and assert returned values, structured failures, operation-limit termination, phase metrics, and visualization events. They do not assert the parser's private syntax tree shape.
- Visualization integration tests assert that execution events produce the expected user-visible states at meaningful checkpoints rather than snapshotting entire rendered trees.
- Curriculum validation tests load the full mission registry and reject missing dependencies, invalid chapter references, unsupported mechanics, absent hint levels where required, invalid competency mappings, missing transfer/boss requirements, and broken links between mission tests and visualization capabilities.
- Storage migration tests begin with representative current-format local progress and assert that learners retain completed results and resumable cases after the new campaign model loads.
- Accessibility verification combines automated checks with keyboard-only walkthroughs and reduced-motion behavior at the browser seam.
- The repository currently has no established automated test suite for these flows. Existing runtime validation of case-to-example and checkpoint-to-step references is the closest prior art; the new curriculum validator should preserve and broaden that external integrity guarantee.
- A good end-to-end acceptance scenario proves transfer, not memorization: a learner completes a guided canonical case, then solves an original unlabeled variant with valid pseudocode and receives independent mastery credit.

## Out of Scope

- Reproducing or requiring all questions from NeetCode 150 or any other external list
- Teaching general programming syntax or basic programming fundamentals
- Backend services, server-side execution, or remote APIs
- User accounts, authentication, cloud synchronization, or cross-device progress
- Manual progress export or import
- Global leaderboards, multiplayer, friend groups, or social challenges
- AI-generated hints, AI pseudocode evaluation, AI speech evaluation, or AI interviewers
- Reliable evaluation of unrestricted natural-language pseudocode
- Cheat prevention, secure hidden tests, proctoring, or certification
- Punitive streaks, lives, energy systems, virtual currencies, loot boxes, or grind-based rank
- Mandatory schedules, interview-date plans, daily quotas, or fixed course pacing
- Requiring complete JavaScript, Python, or other production-language solutions for initial mastery
- Large-scale expansion beyond the current five chapters before the campaign and mastery model is validated
- Heavy role-playing dialogue or story sequences that delay access to practice

## Further Notes

- The product should be evaluated by whether a learner can solve an unfamiliar, unlabeled transfer problem: clarify requirements, describe brute force, identify an optimization, construct correct pseudocode, test edge cases, state complexity, and explain the invariant.
- The current detective terminology—case, evidence, suspect, investigation, bug hunt, clue, case closure, and case desk—should be retained where it remains clear. New terms should prefer the agreed agency vocabulary: prerequisite dossier, academy mission, field mission, transfer case, boss investigation, cold-case alert, competency profile, detective rank, agency division, and promotion investigation.
- The first delivery should prioritize a thin complete journey across the confirmed browser seam rather than independently rebuilding every existing case at once. One representative chapter should prove dossier, academy, field, transfer, boss, pseudocode, mastery, and cold review behavior before the model is applied across all 33 cases.
- Because V1 is frontend-only, locally delivered tests and progress can be inspected or altered by a determined user. This is acceptable for a personal learning product and must not be represented as secure assessment.
- AI-assisted explanation feedback remains a possible V2 direction, but V1 interfaces should not imply that such evaluation exists.
