# Phase 5D · Sizzling Caado

Party level 5 unlocks Keanu’s single-target technique for new and existing saves. The strike uses 80% Attack and the burst uses 80% Magic Attack. A single critical roll covers both. Vey affects the burst only. Well Rested modifies attributes normally. Neither hit inherits bonuses specific to other attacks.

Starting at 10 or more Hunger boosts both hits by 15%. The technique adds 6 Hunger up to 20 and has a three-turn cooldown. At 10–13 Keanu earns the bonus and stays awake. At 14 or higher he finishes the attack before entering the usual sleep cycle.

All 18 frames are shared across Hunger levels and Well Rested. The blade connects on frame 9 and the burst lands on frame 13. A defeated target cannot pass the burst to another enemy. Frame 17 shows the meter forecast.

## Verification

Run `node tests/verify.cjs --checks-only` for regression checks including [1,920 casts and frame comparisons](caado.js). Run `node tests/balance.cjs --caado` for the [paired study](caado-balance.js). Browser checks covered the 5C offline upgrade, existing saves, 11 mobile layouts, both motion settings and casts at 9, 10, 13, 14 and 19 Hunger.

## Paired study

Each policy ran 2,304 battles across party levels 5, 7 and 10 without items. All won with no party knockouts. Values are totals.

| Sizzling Caado policy | Keanu damage | Rounds | Sleeps |
|---|---:|---:|---:|
| Original move pool | 998,247 | 12,426 | 0 |
| Below 14 | 933,424 | 12,559 | 0 |
| Only at 10–13 | 973,475 | 12,457 | 0 |
| Whenever available | 1,000,067 | 12,477 | 401 |

The 10–13 window avoids sleep but still yielded 2.5% less damage than the original rotation. Casting whenever possible barely improved total damage and cost turns. Keep the current tuning for playtesting. Compare the forecast with Caado Flare before spending Hunger.
