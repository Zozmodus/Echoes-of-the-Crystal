# Phase 4E.1 combat baseline · Build 4D.5

All 43,200 measured battles ended in victory under one scripted strategy. The second full run reproduced [all 1,800 rows](baseline.csv) exactly. These are paired simulations with repeated controls. They cannot estimate a human player’s win rate. The player download, saves and balance values are unchanged.

## How long fights last

Mean party commands per victory with all SP unspent. Each cell uses one set of 24 seeds. The final column gives the mean percentage of combined party HP remaining against Voltara.

| Level | Dewdrop | Tollpincher | Hushwing | Coalheart + Vesperling | Vesper | Voltara | Party HP after Voltara |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.62 | 8.50 | 13.04 | 16.00 | 19.92 | 24.79 | 77.65% |
| 3 | 1.62 | 7.29 | 12.04 | 15.00 | 18.21 | 22.38 | 79.55% |
| 5 | 1.62 | 6.62 | 11.25 | 14.00 | 17.12 | 20.33 | 88.06% |
| 7 | 1.29 | 6.33 | 10.50 | 12.58 | 15.83 | 19.17 | 93.10% |
| 10 | 1.29 | 5.50 | 8.96 | 11.54 | 14.50 | 17.50 | 96.20% |

Even a win can hide survival pressure. In the synthetic three-Coalheart fight, the level 1 control used a revival in every trial and finished with 29.76% party HP on average. The level 10 control used none and finished with 95.52%. This formation is a stress test outside the campaign.

## Level 10 vs Voltara

The unspent party averaged 17.50 commands. Each row changes only the named hero. Both specialists and the mixed path spend 22 of 24 SP. Faster and slower count paired trials against the control. Damage is the hero’s mean contribution per battle, including passive hits. Healing and barrier absorption are party totals per battle. A quick victory can leave little damage to heal.

| Hero | Path | Commands | Faster / slower | Damage | Healing | Absorbed | HP left | Trials reaching cap (of 24) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wolf | Bastion | 16.38 | 22 / 0 | 309.50 | 15.71 | 264.38 | 95.16% | 23 |
| Wolf | Retaliation | 16.17 | 22 / 0 | 349.17 | 0.00 | 258.83 | 93.26% | 24 |
| Wolf | Mixed | 16.25 | 24 / 0 | 334.29 | 0.00 | 284.42 | 95.10% | 23 |
| Lily | Precision | 15.96 | 22 / 0 | 608.54 | 47.46 | 233.50 | 95.39% | 0 |
| Lily | Frustration | 17.04 | 11 / 0 | 498.38 | 61.42 | 243.62 | 95.96% | 1 |
| Lily | Mixed | 16.67 | 18 / 0 | 532.92 | 53.04 | 240.25 | 95.53% | 0 |
| Keanu | Caado Mastery | 16.00 | 24 / 0 | 491.54 | 39.08 | 233.50 | 94.84% | 24 |
| Keanu | Bottomless Appetite | 17.42 | 2 / 0 | 322.92 | 67.00 | 246.00 | 96.24% | 24 |
| Keanu | Mixed | 17.33 | 4 / 0 | 348.83 | 64.21 | 246.00 | 96.01% | 24 |
| Ermagerd | Arcane Destruction | 16.50 | 22 / 0 | 644.46 | 58.62 | 243.62 | 95.77% | 24 |
| Ermagerd | Forbidden Knowledge | 16.79 | 15 / 0 | 626.29 | 64.21 | 243.00 | 96.03% | 24 |
| Ermagerd | Mixed | 16.62 | 19 / 0 | 642.25 | 61.42 | 244.00 | 95.83% | 24 |
| Suspense | Wild Healer | 17.75 | 0 / 6 | 112.42 | 81.00 | 245.00 | 97.11% | 0 |
| Suspense | Beast Guardian | 17.33 | 4 / 0 | 115.88 | 67.00 | 239.00 | 96.82% | 0 |
| Suspense | Mixed | 17.58 | 2 / 4 | 133.46 | 75.00 | 239.00 | 97.31% | 0 |

## What to test in 4E.2

- **Lily** reached 20 Rage once in 24 Frustration trials. Compare direct attacks and Ribbon Waltz across longer encounters, recording turns to 15 and 20, misses and remaining turns at cap.
- **Keanu** reached 20 Hunger in every trial on both paths. Compare completed sleep and wake cycles with and without Oro. Include skipped turns, effective Field Lunch healing and unused protection.
- **Wolf** should compare holding Resolve against spending it on protection or group damage. Include shield consumption, counters and enemy attack type.
- **Ermagerd** kept Vesper from recovering any HP in this sample. Test delayed Burn and each release over several cycles to measure the cost of a rewind.
- **Suspense** never reached 20 Harmony in these Voltara specialist trials. Compare deliberate chains with emergency healing before evaluating awakenings.

Keep numerical changes for the tuning review. A damage gap alone cannot value protection, healing or a mechanic that rarely activates.

## Reproduction and limits

Run [the Node checks](README.md#combat-measurements). The runner observes the game’s combat script in memory and skips visual delays, rewards and saving. Each fight starts fresh with normal inventory. It targets the lowest surviving HP, prioritizes mandatory releases and revivals, and uses a fixed set of hero choices in [turn()](balance.js). Only revival items are used. Changing the policy may change the ranking.

Each checkpoint crosses five focal heroes, six profiles, twelve encounters and seeds 0–23. Rolls are keyed by enemy IDs, trial, round, actor and draw slot. Branches can consume different slots. The ten campaign teams are supplemented by a lone Dewdrop and three Coalhearts. Enemy IDs 0–9 follow the bestiary in order from Dewdrop to Voltara. Neither enemy stats nor campaign progression restrict this test grid.

- **Controlled** profiles leave the other four trees empty and use starting equipment and supports. Left and right take one node per tier. Mixed alternates sides starting with the hero index parity, so it duplicates a specialist at level 1.
- **Searched** compares those paths and the opposite alternating path, with optional affordable second nodes added from either end. It chooses among legal candidates. **Kit** then tries that tree with starting or rank 3 gear in both slots and each support, swapping occupied partners. This changes the party and ignores acquisition costs. Treat it as a separate sensitivity check.
- Selection uses 6,660 additional fights across Hushwing, Vesper and three Coalhearts with seeds 1000–1003. A win scores 10,000 plus remaining party HP percentage minus commands, five per item and ten per KO. Otherwise score is enemy HP percentage removed. First candidate wins ties. This limited search can miss stronger combinations.

## CSV guide

Nodes and supports use zero-based IDs. Supports in order are Nell, Pip, Oro, Vey, Una and Tavi. Each row aggregates 24 fights. Counts and amounts are sums except peakHit (maximum single HP loss inflicted by the hero), endHpPct (mean) and sdWin (sample deviation of winning command counts). Divide winActions by wins for mean victory length. Results compare victory first, then fewer commands on wins. The round limit is 30.

Party actions include revivals and exclude automatic sleeps. Rounds include the final partial round. Damage excludes overkill. Rewind counts restored HP. Physical and magic losses exclude absorbed damage. Mitigated measures reductions from listed enemy attack values on positive hits before barriers. Shield includes starting barriers. Excess fields count amounts discarded at caps. Recoil is separate.

Hero fields follow the selected character. Attempts cover direct damaging actions and dance attempts in resolveAction. Critical damage includes the full critical hit. Generated and spent count observed resource increases and decreases while active, including automatic drains. Full counts cap entries, reached counts fights reaching cap, and fullTurns counts commands starting at cap. TurnsLocked counts commands with any cooldown active, even when the chosen move was available.
