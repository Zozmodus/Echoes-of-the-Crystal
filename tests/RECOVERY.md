# Phase 4E.3B · Party recovery

Build 4D.5 · [Measurements](recovery-balance.csv) · [Reproduction](README.md#party-recovery-regeneration-and-inventory)

**Keep the healing values for the party review.** At level 10, waiting for a lethal forecast cost more knockouts against a group than intervening at 45%. Early healing also takes turns and can waste HP. In these tests Bottomless Appetite gave the party more room to recover when Suspense was unavailable. Its offensive trade-off still merits review in 4E.4.

## When should the party intervene?

Five builds with 24 matching seeds each. Start at 35% HP with empty bags, level 10, coordinated recovery. The forecast estimates incoming attacks against current targets and barriers before teammates act. It cannot predict a later taunt, kill, counter or heal. All 120 trials per row were wins, including some victories with fallen heroes. The percentage threshold applies to individual HP.

| Enemy | Threshold | KOs | KO-free fights | Commands | Healing actions | HP left | Overheal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| group | 90 | 0 | 120 | 23.83 | 6.07 | 95.70% | 279.57 |
| group | 75 | 0 | 120 | 23.44 | 5.03 | 90.78% | 76.37 |
| group | 60 | 0 | 120 | 22.94 | 4.33 | 86.94% | 24.55 |
| group | 45 | 0 | 120 | 22.52 | 3.83 | 80.44% | 4.17 |
| group | 30 | 184 | 9 | 21.00 | 1.64 | 40.78% | 2.08 |
| group | 15 | 186 | 9 | 20.44 | 0.93 | 30.50% | 0.00 |
| group | lethal | 114 | 9 | 20.50 | 1.86 | 44.90% | 0.00 |
| long | 90 | 0 | 120 | 55.29 | 10.91 | 96.53% | 1627.23 |
| long | 75 | 0 | 120 | 52.23 | 6.52 | 92.97% | 577.76 |
| long | 60 | 0 | 120 | 51.27 | 4.44 | 86.69% | 268.65 |
| long | 45 | 0 | 120 | 50.92 | 3.62 | 76.84% | 222.22 |
| long | 30 | 0 | 120 | 51.89 | 3.03 | 65.83% | 76.97 |
| long | 15 | 0 | 120 | 52.24 | 1.00 | 63.72% | 26.16 |
| long | lethal | 0 | 120 | 51.42 | 1.00 | 64.30% | 26.94 |

**Group** is three Coalhearts. **Long** is Voltara with four times normal HP. **Heavy** is two Voltaras. These are synthetic pressure encounters. **Boss** is unmodified Voltara. This comparison does not prescribe an automatic healing threshold for players.

## Strategy comparison

Level 10, 35% starting HP. Long uses 100 fights per policy with standard supplies. Heavy has 120 per policy without supplies. Totals include defeats. Net HP is mean party HP change in points after all damage, recovery, recoil and any loss when Well Rested expires. Effective recovery includes passive sources and items.

| Enemy | Policy | Wins | KOs | Commands | Rounds | Enemy attacks | Healing actions | Effective HP | Excess HP | Net HP | HP left |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| long | emergency | 100 | 0 | 53.43 | 11.54 | 10.54 | 5.00 | 1037.85 | 128.76 | 571.51 | 71.08% |
| long | prevent | 100 | 0 | 56.32 | 11.77 | 10.77 | 12.32 | 1709.55 | 1831.05 | 964.80 | 96.43% |
| long | regen | 100 | 0 | 53.52 | 11.50 | 10.51 | 8.08 | 1479.80 | 1001.06 | 969.07 | 96.27% |
| long | protect | 100 | 0 | 56.37 | 12.07 | 11.10 | 3.00 | 977.65 | 208.44 | 897.07 | 91.69% |
| long | share | 100 | 0 | 52.39 | 11.09 | 10.11 | 5.40 | 1308.41 | 375.14 | 829.22 | 87.73% |
| long | attack | 0 | 600 | 40.70 | 12.20 | 12.20 | 0.00 | 413.10 | 0.00 | -551.40 | 0.00% |
| heavy | emergency | 120 | 120 | 28.58 | 7.34 | 9.12 | 3.62 | 949.23 | 35.19 | 145.06 | 44.35% |
| heavy | prevent | 120 | 48 | 32.17 | 7.35 | 9.38 | 8.62 | 1766.92 | 463.49 | 801.51 | 86.31% |
| heavy | regen | 120 | 137 | 30.44 | 7.97 | 10.08 | 8.91 | 1649.97 | 348.05 | 458.32 | 64.30% |
| heavy | protect | 120 | 0 | 33.52 | 7.14 | 9.22 | 5.38 | 1297.19 | 263.85 | 978.04 | 97.44% |
| heavy | share | 120 | 48 | 30.79 | 6.98 | 9.04 | 6.63 | 1580.46 | 156.81 | 691.50 | 79.29% |
| heavy | attack | 0 | 600 | 16.57 | 5.57 | 7.93 | 0.00 | 115.79 | 0.00 | -551.40 | 0.00% |

## Keanu and Suspense

The first letter is Wild Healer (H) or Beast Guardian (G). The second is Caado Mastery (C) or Bottomless Appetite (A). MM alternates nodes for both, starting left. Wolf follows Bastion, Lily Precision and Ermagerd Forbidden Knowledge in these comparisons. Support and gear assignments start at their defaults.

### Field Lunch and attack opportunities

Matched extended Voltara trials at 35% HP, level 10, 32 seeds per row and no items. Normal coordinates both heroes. No Lunch forces Keanu to attack in place of meals. Grip only keeps Keanu available while Suspense uses Briar Grip and Jungle Judgment, retaining self-healing. Extra Grip or Flare opportunities can have different effects as enemy health and cooldowns change.

| Pair | Mode | Commands | Meals | Toss / Banquet | Howls | Grip / Judgment | Keanu damage | Suspense damage | KOs | HP left |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HC | normal | 51.41 | 3.00 | 1.28 | 1.00 | 6.25 | 1108.78 | 480.56 | 0 | 87.83% |
| HC | noLunch | 47.97 | 0.00 | 2.00 | 1.00 | 4.94 | 1421.53 | 405.34 | 0 | 88.34% |
| HC | gripOnly | 54.38 | 5.84 | 0.00 | 0.00 | 10.88 | 890.72 | 769.56 | 0 | 68.73% |
| HA | normal | 52.53 | 1.00 | 3.00 | 0.00 | 6.00 | 931.16 | 470.47 | 0 | 85.19% |
| HA | noLunch | 51.66 | 0.00 | 2.00 | 1.00 | 5.78 | 995.28 | 460.84 | 0 | 89.00% |
| HA | gripOnly | 58.09 | 6.03 | 0.00 | 0.00 | 11.78 | 612.00 | 827.97 | 0 | 67.30% |
| GC | normal | 48.34 | 1.00 | 2.00 | 1.00 | 4.94 | 1236.88 | 551.22 | 0 | 85.96% |
| GC | noLunch | 47.62 | 0.00 | 3.00 | 1.00 | 3.78 | 1407.72 | 462.06 | 0 | 93.87% |
| GC | gripOnly | 53.44 | 5.75 | 0.00 | 0.00 | 10.53 | 889.53 | 1043.94 | 0 | 70.48% |
| GA | normal | 52.06 | 2.00 | 2.00 | 1.00 | 5.38 | 845.78 | 586.16 | 0 | 86.08% |
| GA | noLunch | 50.75 | 0.00 | 3.00 | 1.00 | 4.25 | 992.28 | 512.75 | 0 | 94.07% |
| GA | gripOnly | 55.69 | 5.97 | 0.00 | 0.00 | 10.94 | 565.81 | 1087.03 | 0 | 75.26% |
| MM | normal | 51.56 | 1.00 | 3.00 | 0.00 | 5.66 | 985.53 | 544.66 | 0 | 88.94% |
| MM | noLunch | 50.25 | 0.00 | 2.00 | 1.00 | 5.56 | 1058.16 | 534.84 | 0 | 86.03% |
| MM | gripOnly | 56.47 | 5.97 | 0.00 | 0.00 | 11.38 | 616.47 | 961.28 | 0 | 75.37% |

With Suspense available, skipping Field Lunch reduced average commands in all five extended-fight configurations by 0.72 to 3.44 per build, with zero knockouts across the comparison. Restricting Suspense to Grip and Judgment pushed Keanu to nearly six meals per fight. Test the opportunity to attack first in 4E.3C before adjusting either branch.

### Immediate damage alternatives

These estimates price a spell at the current target’s HP and current noncritical damage, without spending resources or predicting critical hits. Flare is the alternative to a meal. Normal Grip is the alternative to Toss, Banquet or either Howl. They are mutually exclusive actions. The actual paired fight results above are more useful for total party impact.

| Pair | Flare HP per meal | Grip HP per healing form | Projected Flare HP per battle | Projected Grip HP per battle |
| --- | --- | --- | --- | --- |
| HC | 150.75 | 55.81 | 452.25 | 127.31 |
| HA | 100.00 | 57.33 | 100.00 | 172.00 |
| GC | 155.00 | 77.33 | 155.00 | 232.00 |
| GA | 106.00 | 77.33 | 212.00 | 232.00 |
| MM | 104.00 | 69.33 | 104.00 | 208.00 |

## Recovery interruptions

Coordinated policy, empty bags. Each condition combines 200 level 10 fights across group and long enemies and all five builds. Starting HP is 35% except the multiple-critical case (12%, 15%, 18%, 21%, 24% in party order). Initial KOs are excluded from new KO counts. Available team members still contribute passives. Sleep starts Keanu in Food Coma for one skipped turn. Overload starts Ermagerd at 19 Instability. The cooldowns last one personal turn.

| State | Wins / 200 | Additional KOs | HP left | Toss blocked | Lunch blocked | Dangerous skips |
| --- | --- | --- | --- | --- | --- | --- |
| normal | 200 | 0 | 86.80% | 60 | 23 | 0 |
| suspenseKO | 193 | 233 | 34.34% | 0 | 444 | 0 |
| keanuKO | 200 | 40 | 67.28% | 120 | 0 | 0 |
| sleep | 200 | 0 | 87.27% | 60 | 18 | 0 |
| lunchCD | 200 | 0 | 87.94% | 100 | 63 | 0 |
| tossCD | 200 | 114 | 75.66% | 73 | 52 | 0 |
| both | 200 | 105 | 76.83% | 105 | 113 | 0 |
| overload | 200 | 0 | 84.32% | 54 | 37 | 0 |
| wolfKO | 200 | 17 | 62.56% | 80 | 89 | 20 |
| critical | 200 | 64 | 78.01% | 64 | 64 | 0 |

### Can Keanu cover an absent Suspense?

Three Coalhearts, 20 seeds per pair. A downed Suspense contributes no forms. Compare the four specialist rows in pairs to avoid treating repeated states as independent players.

| Pair | Wins / 20 | KOs | HP left | Meals per battle | Lunch HP per battle |
| --- | --- | --- | --- | --- | --- |
| HC | 18 | 49 | 13.26% | 4.10 | 470.95 |
| HA | 20 | 44 | 17.41% | 4.45 | 554.95 |
| GC | 18 | 49 | 13.14% | 4.10 | 470.95 |
| GA | 20 | 44 | 17.26% | 4.45 | 554.95 |
| MM | 17 | 47 | 18.07% | 4.20 | 532.00 |

## Regeneration timing

Suspense acts last before Voltara’s round-two party attack. Sweep Ermagerd from 1 to 64 HP with everyone else at 50% across four specialist pairs. Both Renewal variants start at 20 Harmony. Delayed casts use Grip first and try the Howl on round three. Only a Dawn Feather is available. First KOs count the opening attack before the next recovery opportunity.

| Opening | Trials | First KOs | First attack HP loss per fight |
| --- | --- | --- | --- |
| none | 256 | 84 | 120.22 |
| spring | 256 | 84 | 120.22 |
| lateSpring | 256 | 84 | 120.22 |
| renew | 256 | 0 | 123.50 |
| lateRenew | 256 | 84 | 120.22 |
| toss | 256 | 0 | 108.50 |

Spring Howl’s first tick comes too late to rescue a hero from this hit. Banana Toss and the immediate pulse of Howl of Renewal both cover it. These are repeated HP positions, so the counts describe the vulnerable range in this setup.

## Recovery accounting

Totals across the entire test matrix weight frequently tested situations more heavily. Use them to audit sources, not to rank heroes. Excess is healing above the current HP cap. The basic attack fixture gives Lily 15 Rage and uses her other branch in GA to exercise conditional healing.

| Source | HP restored | Excess HP | Share of restored HP |
| --- | --- | --- | --- |
| Protector’s Instinct | 591026 | 36994 | 4.3% |
| Living Fortress | 129396 | 53979 | 0.9% |
| Heel Turn | 250942 | 46498 | 1.8% |
| Dramatic Exit | 1180 | 580 | 0.0% |
| Field Lunch | 2152036 | 324531 | 15.6% |
| Midnight Snack | 1896 | 1368 | 0.0% |
| Breakfast of Champions | 172882 | 76509 | 1.3% |
| Meditation | 136212 | 0 | 1.0% |
| Banana Toss | 6143412 | 906688 | 44.6% |
| Briar Grip | 183398 | 108562 | 1.3% |
| Spring Howl | 1585825 | 387129 | 11.5% |
| Miracle Banquet | 196909 | 258103 | 1.4% |
| Jungle Judgment | 93329 | 62275 | 0.7% |
| Howl of Renewal | 521869 | 221563 | 3.8% |
| Oro | 287739 | 140479 | 2.1% |
| Una | 760520 | 251900 | 5.5% |
| Potion | 187140 | 0 | 1.4% |
| High Potion | 264600 | 0 | 1.9% |
| Dawn Feather | 99350 | 0 | 0.7% |

| Recipient | HP restored | Share |
| --- | --- | --- |
| Wolf | 3970445 | 28.9% |
| Lily | 2084528 | 15.1% |
| Keanu | 2704308 | 19.7% |
| Ermagerd | 2326567 | 16.9% |
| Suspense | 2673813 | 19.4% |

The party restored 26.81 HP per command and 112.62 HP per recorded round across all fixtures. Stored regeneration scheduled 3,096,614 HP. Of that, 2,461,342 reached a tick before capping (37,977 ticks), 72,089 was overwritten, 167,128 disappeared on KO and 396,055 remained at battle end. Renewal’s instant pulse sits outside this scheduled total.

There were 121,130 same-round attempts following another provider on the same hero, with 735,783 excess HP. Howl effects after a direct heal that round produced 121,628 excess HP. These measures overlap and cannot tell us how much a different choice would have saved.

### Investment and support

Extended Voltara at level 10. Vary the number of nodes on each of Keanu and Suspense with the other heroes unchanged. Recovery includes their self-heals, drains and delayed effects. SP covers both trees’ entire investment including offense. HP per SP is a descriptive ratio, sensitive to fight duration and available missing HP.

| Nodes each | Combined SP | Pair HP per battle | Pair HP per SP per battle | KOs | HP left |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1007.00 | — | 0 | 81.97% |
| 3 | 6 | 1056.80 | 176.13 | 0 | 83.61% |
| 5 | 14 | 1059.80 | 75.70 | 0 | 84.95% |
| 7 | 24 | 1089.71 | 45.40 | 0 | 87.44% |
| 9 | 36 | 1096.49 | 30.46 | 0 | 86.16% |
| 10 | 44 | 1099.29 | 24.98 | 0 | 86.49% |

Replace one support with Tavi at a time. These extended fights start at 50% HP with standard supplies across four specialist pairs, 64 fights per row. Substitution changes the support’s other contributions as well.

| Policy | Assignment | Oro HP per fight | Una HP per fight | Healing actions | KOs | HP left |
| --- | --- | --- | --- | --- | --- | --- |
| regen | normal | 24.39 | 74.12 | 5.61 | 0 | 96.39% |
| regen | noUna | 30.64 | 0.00 | 6.00 | 0 | 96.60% |
| regen | noOro | 0.00 | 73.48 | 5.66 | 0 | 96.14% |
| share | normal | 29.00 | 52.61 | 3.50 | 0 | 86.55% |
| share | noUna | 26.50 | 0.00 | 4.14 | 0 | 85.88% |
| share | noOro | 0.00 | 61.58 | 3.75 | 0 | 87.05% |

## Item dependence

Three Coalhearts at 40% starting party HP. Protect and share both use a 45% threshold. Each row pools 96 fights. Standard stock is four Potions, one High Potion and one Dawn Feather. Basic and high each provide 240 potential HP plus the Feather, split across four or two actions. Revive supplies the Feather alone. Item columns count uses.

| Level | Stock | Wins | KOs | Potions | HP per use | High Potions | HP per use | Feathers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | normal | 96 | 250 | 384 | 60.00 | 96 | 120.00 | 96 |
| 3 | basic | 95 | 249 | 384 | 60.00 | 0 | — | 96 |
| 3 | high | 96 | 187 | 0 | — | 192 | 120.00 | 96 |
| 3 | revive | 92 | 287 | 0 | — | 0 | — | 96 |
| 3 | empty | 79 | 260 | 0 | — | 0 | — | 0 |
| 6 | normal | 96 | 37 | 363 | 60.00 | 96 | 120.00 | 25 |
| 6 | basic | 96 | 36 | 384 | 60.00 | 0 | — | 24 |
| 6 | high | 96 | 37 | 0 | — | 192 | 120.00 | 24 |
| 6 | revive | 96 | 116 | 0 | — | 0 | — | 68 |
| 6 | empty | 96 | 142 | 0 | — | 0 | — | 0 |
| 10 | normal | 96 | 0 | 156 | 60.00 | 96 | 120.00 | 0 |
| 10 | basic | 96 | 0 | 336 | 60.00 | 0 | — | 0 |
| 10 | high | 96 | 0 | 0 | — | 184 | 120.00 | 0 |
| 10 | revive | 96 | 0 | 0 | — | 0 | — | 0 |
| 10 | empty | 96 | 0 | 0 | — | 0 | — | 0 |

### Four consecutive groups

Only supplies carry over. Each group starts at 35% party HP at level 10, with no loot and no restocking. Each policy begins 80 sequences with standard stock. A defeat ends that sequence. Even attack uses emergency items at 45% in this experiment.

| Policy | Stage | Starts | Wins | KOs | Potions | High Potions | Feathers |
| --- | --- | --- | --- | --- | --- | --- | --- |
| protect | 1 | 80 | 80 | 0 | 202 | 80 | 0 |
| protect | 2 | 80 | 80 | 0 | 118 | 0 | 0 |
| protect | 3 | 80 | 80 | 0 | 0 | 0 | 0 |
| protect | 4 | 80 | 80 | 0 | 0 | 0 | 0 |
| share | 1 | 80 | 80 | 0 | 240 | 80 | 0 |
| share | 2 | 80 | 80 | 0 | 80 | 0 | 0 |
| share | 3 | 80 | 80 | 0 | 0 | 0 | 0 |
| share | 4 | 80 | 80 | 0 | 0 | 0 | 0 |
| attack | 1 | 80 | 80 | 121 | 320 | 80 | 62 |
| attack | 2 | 80 | 69 | 234 | 0 | 0 | 17 |
| attack | 3 | 69 | 62 | 171 | 0 | 0 | 1 |
| attack | 4 | 62 | 59 | 157 | 0 | 0 | 0 |

At level 3, supplies affect survival. At level 10, both recovery policies won even with empty bags in the inventory test. The series shows early potion spending can coexist with safe later fights. Review item use by level before considering changes to prices or potency.

## Reading the data

The [runner](recovery-balance.js) uses matching seeds across choices. Repeated states, forced turn order, modified enemies and fixed strategies test mechanics and cannot forecast player win rates. The 703 rows cover 14,739 encounters. Each encounter checks HP changes, sources, recipients, excess, regeneration and inventory against the combat simulation. CSV outcomes are sums except mean endHpPct. The pairSP field is the investment for one build. Tables generally show per-battle averages for actions and HP, and totals for wins, KOs, blocked opportunities and item counts.

Emergency heals at 30%, prevent at 90%, regen prioritizes Howls and protect prioritizes barriers at a 45% healing threshold. Share normally uses 60% and can defer Lunch if Suspense can cover multiple allies later in the round. Attack skips dedicated healing skills but retains passive recovery, drains and available revivals. Healing actions count meals, healing forms, Meditation and potions. Revivals and incidental recovery are separate. An enemy party attack counts once. Blocked means the ability was cooling down during danger, even if another choice would have worked.

For the next review compare the attacks gained by skipping a meal against earlier KOs, enemy turns prevented and damage lost to overkill. Keep the current player build and defer tuning until 4E.4.

