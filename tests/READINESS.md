# Phase 6B.1H • Quest readiness

Run `node tests/quest-study.cjs` for the full study or `node tests/verify.cjs --smoke` for the release checks with a smaller sample. Only the study uses simulated decisions. It calls the shipping battle code, including targeting, cooldowns and defeat. Rendering, storage and animation delays are disabled.

## Hollowfang Ravager

2,400 battles across levels 5–10. Each cell has 20 paired seeds on each of two valid single-branch builds. The same seeds are reused across gear and policies. Plain and Moonsteel represent a fresh loadout and a fully upgraded rank-two party. The latter is a sensitivity check, expensive for a first visit.

| Level | Mostly Attack, Plain | Mostly Attack, Moonsteel | Each other policy per gear set |
|---|---:|---:|---:|
| 5 | 0/40 | 29/40 | 40/40 |
| 6 | 1/40 | 37/40 | 40/40 |
| 7 | 29/40 | 40/40 | 40/40 |
| 8 | 36/40 | 40/40 | 40/40 |
| 9–10, each | 40/40 | 40/40 | 40/40 |

Mostly Attack tries the first ability every fourth decision, varying the initial offset. The other policies prioritize damage, defensive play, health and forecast responses, or the established winning rotation respectively. The optimized rotation is a benchmark, with no claim of mathematical optimality. No items. These are scripted outcomes with correlated seeds, unsuitable for estimating player win rates. Retain recommended level 7 and optional early discovery at 5. Before adjusting damage in Phase 8, test partial upgrades and less frequent skill use with players. A global difficulty increase risks widening the gap.

## Reward comparison

The study awards victories against teams 0 through 7 in order, starting at 85 gold. It excludes purchases, side rewards, extra encounters, navigation and battle losses. The first eligible inn visit depends on routing. Numbers below show eligibility, not observed discovery.

| Measure | Standard | Story |
|---|---:|---:|
| First eligible victory for level 5 | 6 | 5 |
| First level 7 victory, repeating team 6 if needed | 9 | 7 |
| Level after eight victories | 6 | 8 |
| XP after eight | 799 | 1,199 |
| Gold after eight | 482 | 682 |
| Affordable Moonsteel pieces at 155 each | 3 | 4 |
| Extra victories needed after eight to reach level 7 | 1 | 0 |
| Victories from exactly 440 XP to level 7, team 6 only | 4 | 3 |
| Same, team 7 only | 3 | 2 |

Story applies 150% separately to encounter XP and gold, rounded once per encounter. Standard uses 100%. Keep quest rewards fixed. Review early equipment prices, organic travel encounters and potential Story overleveling in Phase 8. Dungeon drops remain a separate design decision.
