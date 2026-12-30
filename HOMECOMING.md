# Phase 6I · Homecoming

The chapter ends when the party returns to the Bellwater ferry. All six test journeys reached that scene, recorded chapter completion and preserved it across autosave and manual reloads.

| Route | Standard end level | Standard battles | Story end level | Story battles |
| --- | ---: | ---: | ---: | ---: |
| Story only | 5 | 5 | 6 | 5 |
| Casual | 8 | 14 | 9 | 13 |
| Completionist | 10 | 22 | 10 | 20 |

The story route skips all optional quests. The casual route helps Garr, takes the brass seal and completes the Suspense and Keanu quests. The completionist route finishes both town quests, both seals and all five personal quests. The latter two routes reload during personal quests and at each learning reveal. All routes start at the inn exit and use normal encounter frequency, map paths, real battles, dialogue advancement and a fixed seed. The test driver chooses actions and dismisses panels. It does not play the opening film, shop or spend skill points. These paths measure reachability. They do not estimate average player levels or time.

## Recovery checks

A repaired location or refunded skill build now offers Resume finale when a dialogue checkpoint exists. Save slots and recovery previews distinguish a pending finale from a completed chapter without naming unrevealed abilities. If storage fails, the first warning offers temporary play or a journey code. While continuing temporarily, each line retries the save and displays the unsaved state until a write succeeds. Export a code before closing the game if storage remains unavailable.

Run `node tests/verify.cjs --smoke` for the release checks. The regression runner includes `tests/homecoming.js` for the six journeys and `tests/finale.js` for checkpoint repairs, export, storage failure, import and recovery across all five heroes. The existing chapter test covers additional paths with random encounters off.

## Mobile and offline checks

The menu harness in `tests/mobile.html` passed 11 viewport sizes. In a local touch-enabled Chromium session, a 6H save at Suspense’s learning reveal survived an upgrade to 6I. Reopening the old bookmark offline loaded the updated game. Advancing a line, reloading and repairing an invalid location preserved the checkpoint. Touch checks passed at 320 × 568, 568 × 320 and 844 × 390. Physical Android installation and real-device frame pacing remain unverified.

## Phase 7 implications

Keep level 10 mastery optional for chapter completion. Let players return to unfinished personal quests after the ferry. Revisit the spread in finishing levels with multiple seeds, natural equipment purchases and different play styles in Phase 8.
