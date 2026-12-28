# Lily · Phase 4E.2B

Build 4D.5 · [Raw measurements](lily-balance.csv) · [How to rerun](README.md#lily-accuracy-rage-and-passive-comparisons)

**Keep the 50% base chance, miss-only Rage and 20-point cap for now.** Precision earns an endgame damage review. Frustration gets more opportunities in long fights, yet repeatedly choosing Ribbon Waltz to build Rage costs damage when it lands. Compare the branches again in the party study before tuning.

## Level 10 with Pip

Direct uses Silk Pirouette whenever ready and Rose Jeté during cooldown. Each line has 24 matched trials. Damage is HP Lily actually removed. Commands count the whole party. Follow-up counts fights with a later attack or dance at 20, even if that move misses. Extended Voltara has quadruple HP in the simulator only.

| Encounter | Tree | Hit rate | Min / median / max damage | Mean damage | Commands | Reached 20 | Follow-up |
| --- | --- | --- | --- | --- | --- | --- | --- |
| short | precision | 80.6% | 98 / 170 / 297 | 196.08 | 5.17 | 0 | 0 |
| short | frustration | 75.7% | 98 / 170 / 233 | 171.08 | 5.54 | 0 | 0 |
| short | mixed | 75.7% | 98 / 163 / 279 | 177.58 | 5.58 | 0 | 0 |
| short | empty | 75.7% | 98 / 152 / 218 | 162.25 | 5.71 | 0 | 0 |
| boss | precision | 92.0% | 349 / 611 / 723 | 612.17 | 15.88 | 0 | 0 |
| boss | frustration | 78.1% | 171 / 546.5 / 668 | 530.96 | 16.96 | 1 | 0 |
| boss | mixed | 78.3% | 171 / 574.5 / 697 | 565.12 | 16.50 | 0 | 0 |
| boss | empty | 78.4% | 171 / 501 / 664 | 494.04 | 17.33 | 0 | 0 |
| group | precision | 83.8% | 521 / 745.5 / 1077 | 765.75 | 24.62 | 0 | 0 |
| group | frustration | 72.1% | 408 / 601.5 / 861 | 621.58 | 25.92 | 0 | 0 |
| group | mixed | 72.7% | 414 / 678 / 868 | 663.88 | 25.46 | 0 | 0 |
| group | empty | 71.4% | 358 / 573.5 / 776 | 570.17 | 26.33 | 0 | 0 |
| long | precision | 88.4% | 1919 / 2047 / 2315 | 2096.42 | 57.96 | 0 | 0 |
| long | frustration | 76.1% | 1434 / 1851 / 2117 | 1853.67 | 61.79 | 14 | 13 |
| long | mixed | 76.0% | 1564 / 1998.5 / 2327 | 1957.79 | 60.21 | 8 | 8 |
| long | empty | 76.9% | 1268 / 1746 / 1912 | 1698.58 | 64.00 | 8 | 8 |

### Precision damage relative to Frustration

Positive percentages favor Precision. Screen for differences above 15% in the same direction at two or more checkpoints for the same encounter. Two level 10 cells cross 15%. No encounter crosses that threshold at multiple levels for direct damage or party commands. The earlier 4E.1 Voltara sample showed a larger gap on different seeds. These sample differences warrant more trials before changing values.

| Enemy | Level 1 | Level 3 | Level 5 | Level 7 | Level 10 |
| --- | --- | --- | --- | --- | --- |
| short | -3.2% | +4.4% | +5.2% | +0.3% | +14.6% |
| boss | -1.2% | -0.5% | +6.9% | +4.4% | +15.3% |
| group | +0.1% | +0.8% | +7.3% | +9.3% | +23.2% |
| long | -1.3% | -1.4% | +8.7% | +3.4% | +13.1% |

## How long Rage takes

Level 10 direct attacks against extended Voltara. Each threshold cell gives fights reaching it out of 24, mean Lily commands to first reach among those fights and mean further attacks at or above that value among those fights. KO can reset the meter during a fight. A dash means no qualifying fights.

| Tree | 5 Rage | 10 Rage | 15 Rage | 20 Rage |
| --- | --- | --- | --- | --- |
| precision | 22 / 5.73 / 6.86 | 10 / 8.00 / 4.80 | 3 / 10.67 / 2.00 | 0 / — / — |
| frustration | 24 / 3.50 / 9.92 | 21 / 7.48 / 6.05 | 17 / 7.94 / 5.59 | 14 / 9.07 / 4.57 |
| mixed | 24 / 3.50 / 9.54 | 21 / 7.48 / 5.67 | 13 / 8.38 / 5.00 | 8 / 9.38 / 4.25 |
| empty | 24 / 3.50 / 10.38 | 21 / 7.48 / 6.48 | 14 / 8.79 / 5.29 | 8 / 9.38 / 4.88 |

## Rotation and bad luck

Level 10 extended encounter with Pip. Natural results use 24 seeds. Each forced column averages 32 fights with the first two or three attack rolls set to miss, then normal rolls. The strategy cannot see future rolls. A guaranteed miss makes a high-Rage opener unusually cheap. These columns measure recovery under stress.

| Tree | Rotation | Natural damage | Party commands | Follow-up at 20 | Damage after two opening misses¹ | After three¹ |
| --- | --- | --- | --- | --- | --- | --- |
| precision | direct | 2096.42 | 57.96 | 0 | 1972.91 | 1889.25 |
| precision | waltz | 2019.62 | 58.96 | 0 | 1986.16 | 1899.56 |
| precision | precision | 2075.25 | 58.21 | 0 | 1964.22 | 1885.78 |
| precision | frustration | 1177.12 | 70.42 | 3 | 1994.44 | 1899.56 |
| precision | adaptive | 1857.33 | 61.67 | 3 | 1870.66 | 1889.25 |
| frustration | direct | 1853.67 | 61.79 | 13 | 1778.59 | 1686.41 |
| frustration | waltz | 1826.83 | 62.25 | 12 | 1794.28 | 1686.41 |
| frustration | precision | 1836.17 | 62.04 | 12 | 1773.09 | 1686.41 |
| frustration | frustration | 1579.88 | 66.00 | 22 | 1794.28 | 1686.41 |
| frustration | adaptive | 1793.62 | 62.79 | 17 | 1778.59 | 1686.41 |

¹ Whole-fight Lily damage including the missed opening moves.

- **Direct** uses Pirouette then Jeté as described above.
- **Waltz** opens with Ribbon Waltz and then plays direct.
- **Precision** opens with Jeté to set up a possible Prima Donna critical bonus before Pirouette.
- **Frustration** repeats Waltz until 15 Rage, then plays direct.
- **Adaptive** uses Waltz during Pirouette cooldown below 15 Rage only with over 1,000 enemy HP remaining and a target above Jeté’s normal damage.

## Support swaps

Each support has 48 matched direct fights per branch against extended Voltara at level 10. An occupied support trades places with Pip. This also changes the teammate’s stats and can affect the number of turns Lily gets. Pip delivered the most damage in both branches despite less frequent maximum Rage. Basic Attack does not get Pip’s dance-only 15-point bonus.

| Tree | Support | Hit rate | Crit per hit | Reached 20 | Mean damage | Party commands |
| --- | --- | --- | --- | --- | --- | --- |
| precision | Nell | 70.3% | 31.7% | 62.5% | 1911.46 | 63.04 |
| precision | Pip | 87.4% | 33.1% | 2.1% | 2114.75 | 57.92 |
| precision | Oro | 70.2% | 31.5% | 60.4% | 1958.40 | 62.81 |
| precision | Vey | 70.3% | 31.1% | 62.5% | 1962.58 | 64.54 |
| precision | Una | 70.2% | 31.5% | 60.4% | 1865.88 | 61.73 |
| precision | Tavi | 74.8% | 34.1% | 33.3% | 1953.54 | 60.35 |
| frustration | Nell | 58.4% | 25.5% | 91.7% | 1575.67 | 66.98 |
| frustration | Pip | 75.2% | 29.8% | 66.7% | 1856.19 | 61.94 |
| frustration | Oro | 58.2% | 26.0% | 91.7% | 1629.12 | 67.50 |
| frustration | Vey | 58.4% | 25.4% | 91.7% | 1636.46 | 69.27 |
| frustration | Una | 57.9% | 26.2% | 91.7% | 1551.79 | 66.42 |
| frustration | Tavi | 62.9% | 29.6% | 85.4% | 1664.35 | 64.69 |

## Masteries on the same nine preceding nodes

Extended Voltara with Pip, 48 matched direct fights per cell. Only the last node changes. Standing Ovation led in each of these comparisons, including the forced openings. Test less accurate support configurations before generalizing.

| First nine tiers | Mastery | Natural damage | Two opening misses | Three opening misses |
| --- | --- | --- | --- | --- |
| precision | Standing Ovation | 2114.75 | 1985.08 | 1901.62 |
| precision | Last Dance | 2016.00 | 1931.38 | 1844.52 |
| frustration | Standing Ovation | 1919.88 | 1813.79 | 1703.31 |
| frustration | Last Dance | 1856.19 | 1771.42 | 1675.71 |

## Individual nodes at unlock

Each row compares a specialist prefix with and without its newest node, holding the opener constant. Each side includes 32 seeds per combination of standard and extended Voltara with natural rolls and two forced misses. Deltas are per battle. Positive damage and negative commands favor the node. Healing and barrier are effective gains from Lily’s own passives, capped at available room. Small effects may be hidden by rounding, overkill or the number of chances to trigger. These mixed stress results should not be treated as typical player outcomes.

| Node | Level | SP | Damage Δ | Damage Δ per SP | Commands Δ | Healing Δ | Barrier Δ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Perfect Posture | 1 | 1 | 25.94 | 25.94 | -0.62 | 0.00 | 0.00 |
| Sharpened Edge | 1 | 1 | 36.37 | 36.37 | -0.91 | 0.00 | 0.00 |
| Catstep | 2 | 1 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Bruised Ego | 2 | 1 | 3.54 | 3.54 | -0.09 | 0.00 | 0.00 |
| Lucky Step | 3 | 1 | 6.94 | 6.94 | -0.12 | 0.00 | 0.00 |
| Thick Skin | 3 | 1 | -4.60 | -4.60 | -0.28 | 0.00 | 0.00 |
| Opening Night | 4 | 2 | 43.13 | 21.57 | -0.71 | 0.00 | 0.00 |
| Silk Veil | 4 | 2 | 9.12 | 4.56 | -0.12 | 0.00 | 0.00 |
| Perfect Line | 5 | 2 | 42.80 | 21.40 | -0.73 | 0.00 | 0.00 |
| Temper Tantrum | 5 | 2 | 3.48 | 1.74 | -0.05 | 0.00 | 0.00 |
| Heel Turn | 6 | 2 | -3.45 | -1.72 | -0.20 | 11.31 | 0.00 |
| Wild Waltz | 6 | 2 | 6.23 | 3.11 | -0.13 | 0.00 | 0.00 |
| Graceful Execution | 7 | 3 | 39.11 | 13.04 | -0.49 | 0.58 | 0.00 |
| Seeing Red | 7 | 3 | 54.61 | 18.20 | -0.68 | 0.00 | 0.00 |
| Prima Donna | 8 | 3 | 9.83 | 3.28 | -0.14 | 1.31 | 0.00 |
| Fan Guard | 8 | 3 | -2.05 | -0.68 | -0.06 | 0.00 | 24.81 |
| Final Bow | 9 | 3 | 60.83 | 20.28 | -0.90 | 0.00 | 0.00 |
| Dramatic Exit | 9 | 3 | 0.00 | 0.00 | 0.00 | 2.86 | 0.00 |
| Standing Ovation | 10 | 4 | 58.98 | 14.75 | -0.84 | -0.62 | 0.00 |
| Last Dance | 10 | 4 | 22.95 | 5.74 | -0.35 | -0.02 | 0.00 |

### Catstep sampling check

The original 32 natural basic openers produced identical results. With 256 matched opening attacks against Voltara at level 2, hits changed from 150 to 160 with Catstep. This supplementary sample includes the original 32 seeds. The combat regression suite separately probes both sides of the accuracy boundary. A zero in the passive table can reflect sparse opportunities.

## Test scope and reproduction

The [runner](lily-balance.js) recorded 20,208 fights in 684 cells. Rows share seeds and include controls. They are not independent player observations. All 95 defeats occurred in the synthetic double Voltara test. Across the full matrix Lily was knocked out 585 times and lost 4,167 Rage to KO. The runner verifies generated Rage equals KO resets plus unspent Rage just before combat ends.

- **Rotation** crosses levels 1, 3, 5, 7 and 10 with no SP, one node per tier on either side and alternating nodes starting on the right. Mixed matches Frustration at level 1. The four fights are Tollpincher (short), Voltara (boss), three Coalhearts (group) and 6,760 HP Voltara (long). The latter two are synthetic. The separate KO test uses two standard Voltaras.
- **Controls** use starting gear, normal HP and stock, unspent teammate trees and the [baseline party strategy](BASELINE.md). Trials use consecutive seeds starting at 400. Forced rolls replace just the opening Lily hit checks, consuming the usual slot. All other actors keep their matched draws. The other four characters can finish a battle before Lily gets another turn.
- **Passive openers** use Attack for Catstep and Bruised Ego, Jeté for Opening Night and Waltz for Temper Tantrum and Wild Waltz. All other probes open with Pirouette. The paired controls use the same opener. The mastery profile names refer to the first nine tiers. Node 18 is Standing Ovation and 19 is Last Dance.
- **CSV** fields are totals except min, median and max (Lily damage per fight), endHpPct (mean final party HP percentage) and scenario labels. Support IDs 0–5 follow Nell, Pip, Oro, Vey, Una and Tavi. The forced column requests misses, while forcedMisses counts actual overrides. Attempts exclude revivals. Doubles counts streaks reaching two misses and longest sums each fight’s longest streak. Crit damage includes the entire critical hit. Full counts cap entries. Full turns include item commands. Reach and follow count fights. Turn sums first crossings and opportunities counts attacks or dances starting at or above that threshold. High hits and cap hits count successful attacks or dances at 15+ and 20 respectively.

