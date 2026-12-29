# Phase 5 · Advanced abilities

Build 5I keeps the five abilities at level 5, with the same damage, healing, resource costs and cooldowns. The three tested rotations reached the same win count on the standard boss sets. Selective casting needed fewer commands. Using every new ability at the first opportunity put Keanu to sleep more often and left less time for other actions.

[Paired results](phase5.csv) · [Strategy code](phase5-balance.js) · [Phase 4 controls](phase4-reference.json) · [Mobile checks](mobile.html)

## Matched comparisons

The study uses eight combat seeds per assignment, two support arrangements, gear tiers 0, 1 and 3, both specialist paths, an alternating path and an unspent party. Each strategy starts with the same conditions and no items. Below the unlock, all three strategies took 2,692 commands and 590 rounds across 192 encounters each with no advanced casts.

These single-boss runs use Hushwing at level 5, Vesper at level 5 and Voltara at levels 7 and 10. Counts are totals across the same 768 trials per strategy.

| Rotation | Wins | Rounds | Commands | Food Comas |
| --- | ---: | ---: | ---: | ---: |
| Original commands | 768 | 3,732 | 17,301 | 0 |
| Timed abilities | 768 | 3,684 | 17,121 | 0 |
| Frequent abilities | 768 | 3,913 | 18,152 | 124 |

The timed strategy uses Breaker with at least 20 barrier and 15–19 Resolve, Roulette at 65% accuracy or higher, Caado at 10–13 Hunger when no living ally is below half health, Concoction with both effects and Rescue below half health. Both advanced strategies respect forced releases and reserve full Harmony for awakening. These are test policies. Players retain manual control.

In a separate level 10 double Voltara stress test each strategy won 192 of 192. Original, timed and frequent play produced 24, 8 and 0 party member knockouts respectively. Frequent play incurred 140 Food Comas and used 9,539 commands, compared with 9,059 for timed play. The tradeoff merits keeping the current values.

## Emergency healing

Start a level 5 party with one hero at 15% HP rounded up and no personal barrier. Rotate the injury through all five slots. All three strategies won 960 of 960 against a single Voltara. The artificial double Voltara encounter below tests sustained pressure. It does not represent the regular campaign.

| Strategy | Wins out of 960 | Party member knockouts |
| --- | ---: | ---: |
| Original healing rotation | 798 | 1,021 |
| Prioritize Rescue below half health | 613 | 2,125 |
| Use Rescue below half health only while Banana Toss cools down | 762 | 1,316 |

Prioritizing one ally can displace party healing and protection. The guide now suggests Banana Toss first when several allies are injured. The original rotation still led this extreme test. Revisit Rescue in future multi-enemy content before changing its strength. These deterministic trials cannot estimate player win rates.

## Release checks

Run `node tests/verify.cjs` with Node 22 or later. The twelve existing studies cover 233,170 simulated battles including overlapping scenarios. Seven compare their results byte for byte with the frozen Phase 4 reports. Five examine individual advanced abilities. The new study adds 9,216 battles and compares 192 rows against the Phase 5 reference. Run `node tests/balance.cjs --phase5` to repeat just that comparison. The smoke option skips reference comparisons.

The release corrects post-knockout Crimson Roulette effects. Skipped strikes no longer draw wind-ups, trails or a false Rage MAX message. A real miss can still award Rage. The original animation clock and combat rolls remain intact.

Local Chromium checks cover 11 viewport sizes, 400 combat frames per motion setting and the 5H updater with three test saves at 439, 440 and 1570 XP. The offline restart uses an older bookmark. Physical device performance remains unverified.
