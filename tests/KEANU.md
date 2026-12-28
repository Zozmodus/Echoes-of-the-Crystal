# Keanu · Phase 4E.2C

Build 4D.5 · [Data](keanu-balance.csv) · [Run the checks](README.md#keanu-hunger-sleep-and-meal-comparisons)

**Flag the level 7–10 damage gap for review.** Under repeated Caado Flare, Caado Mastery led Bottomless Appetite by more than 15% in personal damage at both levels in all four encounters. The party command gap was smaller. On standard Voltara at level 10 both trees reached 20 Hunger, but neither woke before victory. Five-Star Feast had no chance to contribute there.

In the extended fight from half HP, adaptive Bottomless Appetite spent more commands and finished with more party HP. The next party study should check whether this protection prevents KOs or frees Suspense to attack. Keep the current Hunger and sleep rules through that comparison.

## Full-health Flare strategy with Oro

Each pair uses 16 matching seeds. Damage is HP Keanu removed. Commands are party actions, excluding automatic skips. The extended encounter gives Voltara four times its normal HP. All rows below had 16 wins per tree.

| Level | Fight | Caado damage | Appetite damage | Caado lead | Caado commands | Appetite commands |
| --- | --- | --- | --- | --- | --- | --- |
| 7 | short | 155.94 | 118.44 | 31.7% | 5.75 | 6.00 |
| 7 | boss | 390.00 | 296.75 | 31.4% | 17.69 | 18.75 |
| 7 | group | 545.75 | 454.19 | 20.2% | 25.62 | 26.25 |
| 7 | long | 1543.12 | 1238.62 | 24.6% | 68.38 | 72.06 |
| 10 | short | 203.75 | 125.88 | 61.9% | 4.44 | 5.50 |
| 10 | boss | 488.56 | 325.00 | 50.3% | 15.69 | 17.00 |
| 10 | group | 637.31 | 439.69 | 44.9% | 22.50 | 24.12 |
| 10 | long | 1581.00 | 1172.19 | 34.9% | 57.81 | 63.00 |

## Full sleep cycles

Level 10 with Oro. The boss and long samples below start at full HP. Each row includes 16 battles. Damage per slot divides actual damage by Keanu’s commands plus automatic skips. Reaching 20 on a finishing blow does not guarantee a skipped turn. A fight can also finish after the skip but before the round ends.

| Fight | Tree | Caps | Skips | Wakes | Both rested turns used | Unused rested turns | Damage per slot | Damage while rested per fight |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| boss | caado | 16 | 2 | 0 | 0 | 0 | 156.34 | 0.00 |
| boss | appetite | 16 | 12 | 0 | 0 | 0 | 86.67 | 0.00 |
| boss | mixed | 16 | 12 | 0 | 0 | 0 | 92.73 | 0.00 |
| boss | empty | 16 | 12 | 0 | 0 | 0 | 83.20 | 0.00 |
| long | caado | 48 | 48 | 43 | 32 | 17 | 128.41 | 793.81 |
| long | appetite | 48 | 48 | 48 | 38 | 10 | 87.64 | 628.44 |
| long | mixed | 48 | 48 | 48 | 36 | 12 | 95.43 | 676.25 |
| long | empty | 48 | 48 | 48 | 43 | 5 | 83.86 | 625.88 |

### First crossing and recovery

Extended Voltara, same level, support and HP. First crossing means average Keanu slots to reach the threshold among fights that reached it. Below 10 counts active commands beginning below 10. Overflow counts points lost to the cap. Recovery is slots from wake to the next cap among completed intervals.

| Tree | Strategy | 5 | 10 | 15 | 20 | Below 10 per fight | Overflow per fight | Recovery |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| caado | direct | 1.00 | 2.00 | 2.00 | 3.00 | 6.31 | 6.00 | 3.00 |
| caado | rush | 1.00 | 2.00 | 2.00 | 3.00 | 6.31 | 6.00 | 3.00 |
| caado | manage | 1.00 | 2.00 | 2.00 | — | 7.06 | 0.00 | — |
| caado | lunch | 1.00 | — | — | — | 13.06 | 0.00 | — |
| caado | adaptive | 1.00 | 2.00 | 2.00 | 3.00 | 6.31 | 6.00 | 3.00 |
| appetite | direct | 1.00 | 2.00 | 2.00 | 3.00 | 7.38 | 6.00 | 3.00 |
| appetite | rush | 1.00 | 2.00 | 2.00 | 3.00 | 7.38 | 6.00 | 3.00 |
| appetite | manage | 1.00 | 2.00 | 2.00 | — | 7.94 | 0.00 | — |
| appetite | lunch | 1.00 | 4.00 | 4.00 | 13.00 | 8.12 | 2.00 | — |
| appetite | adaptive | 1.00 | 2.00 | 2.00 | 3.00 | 7.38 | 6.00 | 3.00 |

## Reduced-health comparison

Extended Voltara, level 10 with Oro, all heroes starting at half HP. Each line averages 16 trials. Lunch figures count effective healing and barrier absorption. Wake healing is separate. The direct and rush rotations can choose identical actions when Flash cannot finish the target.

| Tree | Strategy | Damage | Commands | Party HP left | Meals | Self HP | Ally HP | Wasted HP | Blocked | Wake HP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| caado | direct | 1646.56 | 59.00 | 93.48% | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| caado | rush | 1646.56 | 59.00 | 93.48% | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| caado | manage | 1253.50 | 65.38 | 93.49% | 5.88 | 124.88 | 367.38 | 224.50 | 0.00 | 0.00 |
| caado | lunch | 1153.69 | 67.50 | 95.06% | 7.00 | 147.00 | 446.00 | 261.00 | 0.00 | 0.00 |
| caado | adaptive | 1408.69 | 62.38 | 89.14% | 3.00 | 57.00 | 195.00 | 114.00 | 0.00 | 0.00 |
| appetite | direct | 1227.69 | 64.50 | 92.24% | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 87.00 |
| appetite | rush | 1227.69 | 64.50 | 92.24% | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 87.00 |
| appetite | manage | 857.94 | 70.81 | 99.20% | 6.25 | 131.00 | 357.00 | 362.00 | 129.00 | 0.00 |
| appetite | lunch | 753.12 | 72.06 | 96.33% | 7.50 | 146.00 | 442.50 | 431.50 | 154.50 | 0.00 |
| appetite | adaptive | 1005.06 | 67.12 | 95.12% | 3.00 | 63.00 | 219.00 | 126.00 | 72.00 | 78.00 |

## Risk and opportunity cost

All rotation trials across levels, HP values and encounters, including defeats. A dangerous coma includes a hit on Keanu from entry through wake for at least 20% of his current maximum HP after defenses and before barriers. Emergencies count Keanu slots with another living hero at 35% HP or less. Sleep takes precedence over cooldown in the blocked counts.

At each skip, the study estimates a noncritical Flare against the weakest living target and the effective heal from an available Field Lunch targeting the largest missing portion. These are mutually exclusive, immediate alternatives at the observed state. They do not simulate a changed timeline. Never add them together or treat them as actual losses.

| Tree | Live comas | Dangerous | HP lost per live coma | Flare per skip | Heal per skip | Emergencies | Sleep blocked | Cooldown blocked |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| caado | 2324 | 25.1% | 32.40 | 93.21 | 57.05 | 4629 | 642 | 1108 |
| appetite | 2464 | 23.6% | 29.55 | 81.14 | 60.85 | 4722 | 655 | 1167 |
| mixed | 2403 | 24.3% | 29.55 | 84.63 | 64.46 | 4562 | 681 | 1100 |
| empty | 2411 | 24.8% | 31.91 | 80.30 | 52.01 | 4825 | 664 | 1220 |

## Supports

Half-health extended Voltara, adaptive strategy, 32 trials per tree and support at level 10. Support swaps change the displaced character too. Oro removes up to two Hunger on even rounds while awake. Lower Hunger can also delay a wake bonus.

| Tree | Support | Damage | Commands | Oro relief | Wakes | Meals | Party HP left |
| --- | --- | --- | --- | --- | --- | --- | --- |
| caado | Nell | 1522.06 | 60.59 | 0.00 | 2.00 | 2.00 | 89.50% |
| caado | Pip | 1526.94 | 64.72 | 0.00 | 2.00 | 3.03 | 87.01% |
| caado | Oro | 1421.88 | 62.31 | 8.00 | 1.34 | 3.00 | 88.85% |
| caado | Vey | 1603.62 | 63.72 | 0.00 | 2.00 | 3.34 | 89.50% |
| caado | Una | 1591.50 | 60.75 | 0.00 | 2.00 | 2.00 | 90.10% |
| caado | Tavi | 1433.25 | 62.31 | 0.00 | 2.00 | 3.00 | 87.59% |
| appetite | Nell | 1096.84 | 65.75 | 0.00 | 2.00 | 2.00 | 94.59% |
| appetite | Pip | 1119.34 | 70.00 | 0.00 | 2.00 | 3.00 | 96.85% |
| appetite | Oro | 1001.00 | 67.22 | 8.69 | 1.97 | 3.00 | 95.51% |
| appetite | Vey | 1195.06 | 68.38 | 0.00 | 2.00 | 3.28 | 88.58% |
| appetite | Una | 1149.00 | 65.31 | 0.00 | 2.00 | 2.00 | 93.75% |
| appetite | Tavi | 1042.88 | 67.16 | 0.00 | 2.00 | 3.00 | 94.44% |

## Mastery comparison

Keep the same nine preceding nodes and change only the last one. These are 32 full-health Flare trials per row and enemy. Grand Caado boosts Flash and Flare below 10 Hunger. Five-Star Feast raises the two-turn rested stat bonus from 20% to 25%. It does not directly modify Field Lunch.

| Prior tree | Mastery | Voltara damage | Extended damage | Extended commands | Extended party HP |
| --- | --- | --- | --- | --- | --- |
| caado | Grand Caado | 505.22 | 1599.00 | 57.56 | 91.09% |
| caado | Five-Star Feast | 445.91 | 1471.75 | 59.00 | 90.36% |
| appetite | Grand Caado | 366.88 | 1289.03 | 61.59 | 94.19% |
| appetite | Five-Star Feast | 323.44 | 1175.38 | 62.97 | 94.11% |

## Passive checks at unlock

Compare the same specialist prefix with and without its new node. Each side pools 96 extended fights covering both starting HP values, rush and adaptive. The shared opening is Lunch for nodes 3, 5 and 11, basic Attack for 2 and 9, Flash for 4 and 14, otherwise the chosen strategy. Damage per SP divides the damage change by the new node cost. Party HP is a percentage-point change. Defeats are included, so avoided losses and defensive contributions matter when interpreting damage.

| Passive | Level | SP | Damage Δ | Damage Δ per SP | Party HP Δ | KOs Δ per fight | Wins Δ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Apprentice Dealer | 1 | 1 | 52.92 | 52.92 | 0.97 | 0.00 | 0 |
| Hearty Appetite | 1 | 1 | 0.00 | 0.00 | 0.12 | 0.00 | 0 |
| Sharpened Edge | 2 | 1 | 3.54 | 3.54 | 0.01 | 0.00 | 0 |
| Second Helping | 2 | 1 | -5.55 | -5.55 | -1.47 | -0.25 | 0 |
| Ruby Resonance | 3 | 1 | 13.69 | 13.69 | 0.25 | 0.00 | 0 |
| Comfort Food | 3 | 1 | -0.62 | -0.62 | -0.02 | 0.00 | 0 |
| Quick Draw | 4 | 2 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| Iron Stomach | 4 | 2 | 0.00 | 0.00 | 0.09 | 0.00 | 0 |
| Lucky Hand | 5 | 2 | 20.01 | 10.01 | 0.20 | 0.00 | 0 |
| Midnight Snack | 5 | 2 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| Arcane Deck | 6 | 2 | 275.89 | 137.94 | -2.31 | 0.00 | 0 |
| Family Recipe | 6 | 2 | 8.04 | 4.02 | -1.18 | 0.00 | 0 |
| Spellblade Training | 7 | 3 | 43.56 | 14.52 | -0.04 | 0.00 | 0 |
| Growing Appetite | 7 | 3 | 51.30 | 17.10 | 0.64 | 0.00 | 0 |
| Perfect Shuffle | 8 | 3 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| Food for Thought | 8 | 3 | -4.50 | -1.50 | 0.84 | 0.00 | 0 |
| Royal Flush | 9 | 3 | 49.45 | 16.48 | 0.03 | 0.00 | 0 |
| Breakfast of Champions | 9 | 3 | -7.89 | -2.63 | 0.21 | 0.00 | 0 |
| Grand Caado | 10 | 4 | 140.98 | 35.24 | 0.94 | 0.00 | 0 |
| Five-Star Feast | 10 | 4 | 7.17 | 1.79 | -0.17 | 0.00 | 0 |

## Solo Field Lunch

Keanu starts alone at half HP against Tollpincher with no revival items. All 72 trials used only self portions. The lunch policy can prolong a losing fight at low level.

| Level | Tree | Wins of 12 | Meals | Effective HP per meal | Unused HP per meal |
| --- | --- | --- | --- | --- | --- |
| 1 | caado | 0 | 24 | 26.00 | 0.00 |
| 5 | caado | 0 | 60 | 38.00 | 0.00 |
| 10 | caado | 12 | 40 | 57.00 | 0.00 |
| 1 | appetite | 0 | 24 | 22.00 | 0.00 |
| 5 | appetite | 12 | 76 | 44.00 | 0.00 |
| 10 | appetite | 12 | 59 | 63.00 | 0.00 |

## Methods and limits

The [runner](keanu-balance.js) measured 19,528 fights in 1054 cells, including 712 defeats. The cells share controls and seeds and do not estimate a human win rate. Tests use the [baseline](BASELINE.md) party logic and starting gear, with other trees unspent. Only Keanu’s policy varies. Revivals take priority. Half HP rounds up. Party HP uses current maximums at battle end, including any active rested bonus.

- Rotation crosses levels 1, 3, 5, 7 and 10, both starting HP values, both specialists, alternating nodes starting left and unspent. Short is Tollpincher, boss is Voltara, group is three Coalhearts and long is 6,760 HP Voltara. Group and long are synthetic. Consecutive seeds start at 600 per cell.
- Direct uses Flare or a lethal Flash. Rush always uses Flare. Manage tries Lunch at 12+ Hunger and uses Flash or Defend while Lunch recovers. Lunch prioritizes a meal if Keanu or the lowest-health living ally is under 90%. Adaptive uses health, projected damage, Hunger and target HP to decide when to intervene.
- Barrier points are pooled in combat. For attribution the runner spends oldest points first and removes Wolf’s outstanding portions on Judgment. Meal blocked is an estimate under this convention. Excess barrier means points rejected at the cap. Overheal counts unused meal HP. Neither counts later unused protection.
- CSV fields are totals across trials except endHpPct, a mean. Profile off/on suffixes identify zero-based node IDs. Support IDs 0–5 follow the order above. Hero turns include items. Full counts entries to 20, sleeps counts skipped commands, complete counts two rested commands after a wake, unusedRest counts remaining turns at battle end and lostRest counts those lost to KO. End Hunger is measured before cleanup. Reach counts fights, slot sums first crossings, and nextCycles counts completed wake-to-cap intervals. A dash indicates no qualifying observations.

