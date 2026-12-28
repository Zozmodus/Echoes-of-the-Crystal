# Wolf · Phase 4E.2A

Build 4D.5 · [Measurements](wolf-balance.csv) · [Run the checks](README.md#wolf-strategy-and-passive-comparisons)

**Keep Wolf’s current values through the party study.** Against one Voltara the three choices are close. Against groups, Judgment tends to shorten battles and Last Bastion preserves more HP. Holding with Iron Oath delivers stronger counter totals. A good reason to hold is an already protected party.

## Level 10 at full health

Each line combines the same 24 seeds across unspent, Bastion, Retaliation and alternating trees. Commands are party actions. Damage and counters are Wolf’s effective damage per battle, with counters already included in damage. Blocked and unused are party barrier points per battle. HP is the final share of maximum party health.

| Enemy | At 20 | Commands | Damage | Counters | Blocked | Unused | HP |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tollpincher | hold | 5.46 | 80.98 | 0.00 | 14.85 | 64.53 | 99.98% |
| Tollpincher | wall | 5.46 | 80.98 | 0.00 | 14.85 | 64.53 | 99.98% |
| Tollpincher | judgment | 5.46 | 80.98 | 0.00 | 14.85 | 64.53 | 99.98% |
| Voltara | hold | 16.62 | 317.52 | 105.28 | 265.06 | 111.17 | 94.85% |
| Voltara | wall | 16.72 | 311.55 | 104.12 | 271.81 | 133.49 | 95.18% |
| Voltara | judgment | 16.62 | 319.40 | 104.12 | 262.47 | 113.44 | 94.93% |
| 2 Voltaras | hold | 31.94 | 659.39 | 320.08 | 509.36 | 36.06 | 81.51% |
| 2 Voltaras | wall | 32.66 | 501.97 | 214.78 | 712.81 | 103.81 | 90.60% |
| 2 Voltaras | judgment | 31.28 | 667.84 | 195.00 | 606.42 | 69.51 | 85.73% |
| 3 Coalhearts | hold | 24.98 | 435.92 | 202.21 | 340.04 | 136.82 | 91.83% |
| 3 Coalhearts | wall | 26.22 | 342.78 | 134.47 | 403.38 | 256.27 | 96.92% |
| 3 Coalhearts | judgment | 24.61 | 470.49 | 119.69 | 351.86 | 155.88 | 93.00% |

## Resolve and protection

Below are the same full-health level 10 fights under hold. Thresholds count Wolf commands taken by first crossing, including points gained during enemy phases. Means exclude unreached thresholds. Gain columns show accepted points per fight. Overflow is discarded at 20 after applying the incoming limit. End is unspent Resolve immediately before cleanup.

| Enemy | Reached 10 | Turns | Reached 20 | Turns | Attacks | Night Wall | Reactions | Overflow | End |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tollpincher | 0/96 | — | 0/96 | — | 3.00 | 0.00 | 1.88 | 0.00 | 4.88 |
| Voltara | 96/96 | 2.00 | 92/96 | 3.00 | 6.50 | 1.50 | 11.96 | 4.62 | 19.96 |
| 2 Voltaras | 96/96 | 2.00 | 96/96 | 3.00 | 4.00 | 3.00 | 13.00 | 26.42 | 20.00 |
| 3 Coalhearts | 96/96 | 2.00 | 96/96 | 3.00 | 4.31 | 2.69 | 13.00 | 15.21 | 20.00 |

Across the strategy matrix Last Bastion immediately followed Night Wall on 895 of 1875 casts. These casts discarded 179.9 points on average at barrier caps. Other casts discarded 31.7. This comparison includes different party states. Last Bastion also provides physical protection and taunt.

Wolf redirected 33,916 physical strikes. Taunt was active for 22,547 party magic attacks where it could not redirect damage. Barriers absorbed 1,145,375 physical and 2,549,154 magical damage across all strategy trials.

## Individual passive checks

Compare the same specialist path with and without its newest node at unlock level. Each side pools 192 trials. Values are changes per battle with the node enabled. Negative commands mean quicker victories when both sides win. HP is a percentage-point difference. Use cost alongside effect size. Enemy HP, finish timing and reduced need for protection can limit observed damage or absorption.

| Passive | Level | SP | Commands | Wolf damage | Blocked | Party HP |
| --- | --- | --- | --- | --- | --- | --- |
| Reinforced Guard | 1 | 1 | 0.07 | 6.18 | 16.64 | 1.26 |
| Shield Training | 1 | 1 | 0.01 | 11.80 | 9.00 | -0.75 |
| High Guard | 2 | 1 | -0.16 | 8.43 | 11.70 | 0.81 |
| Battering Ram | 2 | 1 | -0.26 | 14.99 | -2.52 | -0.11 |
| Runic Plating | 3 | 1 | 0.00 | 0.03 | -0.42 | 0.11 |
| Watchful Eye | 3 | 1 | -0.01 | 2.01 | -0.18 | 0.02 |
| Guardian’s Presence | 4 | 2 | -0.72 | 46.59 | -75.01 | -4.89 |
| Challenger | 4 | 2 | -0.31 | 17.17 | -0.45 | -0.01 |
| Fortification | 5 | 2 | -0.28 | 9.60 | 30.82 | 0.51 |
| Reprisal | 5 | 2 | -0.17 | 18.17 | -0.66 | -0.22 |
| Breakwater | 6 | 2 | -0.39 | 2.29 | 11.98 | 0.18 |
| Gatebreaker | 6 | 2 | -0.54 | 44.24 | -14.31 | 0.28 |
| Unyielding | 7 | 3 | -0.19 | 3.26 | 2.60 | 0.44 |
| Fighting Spirit | 7 | 3 | -0.02 | 2.47 | -1.04 | 0.08 |
| Protector’s Instinct | 8 | 3 | -0.27 | -3.32 | -7.26 | 0.57 |
| Vengeful Knight | 8 | 3 | -0.24 | 16.35 | 6.79 | 0.37 |
| Lodestar | 9 | 3 | 0.00 | 0.32 | 2.08 | 0.13 |
| Black Sunrise | 9 | 3 | -0.05 | -3.21 | 12.09 | 0.60 |
| Living Fortress | 10 | 4 | 0.01 | 0.13 | 20.38 | 1.55 |
| Retribution | 10 | 4 | -0.30 | 22.66 | -4.15 | -0.03 |

## Review flags

Screen for a difference above 15% in the same direction at both starting HP values across at least two levels for the same encounter, tree and strategy versus hold. Use only cells with all victories. The HP comparison uses relative change in remaining health. These are descriptive flags, not significance tests.

- **actions** · 0 sustained comparisons.
- **endHpPct** · 0 sustained comparisons.
- **heroDamage** · 12 sustained comparisons including Voltara, empty, wall, lower at levels 3, 5, 7.
- **absorbed** · 9 sustained comparisons including Voltara, empty, wall, higher at levels 1, 3, 5, 7.

### Why Guardian’s Presence deserves a second look

The Defend opener adds 5 barrier per living hero. At level 4 against Voltara from full HP under hold, all 16 trials reached 20 Resolve after three Wolf commands with the passive and four without it. Reaching the cap earlier switches the script to Iron Oath, so the party can miss a later barrier. Even with the normal barrier threshold removed for passive tests, that choice still matters. Test a reactive Night Wall at cap in 4E.3 before considering changes to the skill.

## Test conditions

- The 11,520 strategy fights combine five checkpoints (1, 3, 5, 7, 10), four trees, three strategies, two starting HP values (100% and 50%, rounded up), four encounters and seeds 200–223. The other heroes have unspent SP. All use starting equipment and partners. Only Wolf’s decisions vary. Everyone follows the [baseline policy](BASELINE.md) for targeting, revival and other heroes’ moves.
- At 20, hold uses Iron Oath, wall uses Last Bastion and judgment uses Judgment of the Pack. Below 20, Night Wall has priority when ready in groups or even rounds with total party barrier below 65. Otherwise use Gate Crash if ready or Iron Oath. Both repeated enemy formations are synthetic. The 1,116 defeats all came from the double Voltara stress test at levels 1 and 3. The three strategies had identical win counts within each level and starting HP group when pooled across trees.
- Another 7,680 battles pair each node off and on using seeds 200–215 against Voltara and three Coalhearts, both starting health values and all strategies. Nodes 2 and 3 open with Shield Bash, 6 with Defend and 7 with Iron Oath on both sides. Below cap these pairs ignore the party barrier threshold so the new barrier alone cannot suppress Night Wall. Resource timing, cooldowns, knockouts and combat duration can still change later choices.
- These deterministic comparisons show how a particular policy uses a skill. They do not predict human win rates. No player files, progression rules or balance values change in this phase.

### Reading the CSV

Rows are totals across trials except endHpPct, the mean final HP percentage including defeats. The off and on suffixes are zero-based node IDs. The ten and twenty fields count fights reaching each threshold. Divide the corresponding turn sum by that count. Hero turns include items. Reaction gain includes redirected attacks. Defense gain includes Defend and Night Wall. Phase limit counts points excluded by the six-point incoming cap before overflow. Counters and finishers count activations. Consumed is Wolf’s barrier spent by Judgment. Unused is the party’s remaining barrier before cleanup, including defeats. Shield includes starting barriers. Excess shield is discarded at caps. Wall waste covers Last Bastion alone, and afterWall counts casts on Wolf’s next command after Night Wall. Magic taunts count enemy party attacks under taunt.
