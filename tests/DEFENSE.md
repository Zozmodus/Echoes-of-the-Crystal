# Phase 4E.3A · Party defense

Build 4D.5 · [Raw results](defense-balance.csv) · [How to reproduce](README.md#party-defense-and-barrier-timing)

**Keep the current caps and strongest-ward rules.** Timing depends on the next attack. Spacing protection across consecutive phases reduced wasted barrier in the Last Bastion and Sanctuary test. Delaying Silverback Roar until after the first hit could cost HP. Frequent protection finished extended battles with more HP, but required more actions. No endless protection cycle appeared.

## Full fights first

Each policy below covers 720 extended Voltara simulations at levels 6, 8 and 10 with five builds, full or half starting health and 24 matching seeds. The simulated enemy has quadruple HP. Commands and healing actions are party means per fight. HP left is the average share of combined maximum HP. KOs are totals.

| Policy | Commands | Rounds | Defense actions | Healing actions | KOs | Revivals | HP left | Zero HP loss |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| attack | 68.80 | 14.38 | 0.00 | 11.41 | 144 | 144 | 77.68% | 0 |
| stack | 75.97 | 16.24 | 18.02 | 2.76 | 0 | 0 | 94.51% | 0 |
| offset | 68.92 | 14.64 | 6.59 | 5.96 | 0 | 0 | 90.75% | 0 |

- **Attack** prioritizes Gate Crash or Iron Oath, spends Resolve on Judgment of the Pack and spends Harmony on Jungle Judgment. It keeps emergency heals, taunts, passive defenses and barriers from attacks.
- **Stack** uses Night Wall and Silverback Roar when ready, after emergency healing for Suspense. It spends full meters on Last Bastion and Sanctuary.
- **Offset** reserves Night Wall for a party barrier total under 65 without Bastion or Sanctuary. Bastion is chosen below 90 with neither active. Roar covers magic below 120 without an existing ward or Bastion. Sanctuary is chosen below 90 without Roar or Bastion. Otherwise use the offensive releases. These thresholds are test choices, not game rules.
- The same revive, Lily, Keanu and Ermagerd logic runs in all three. Suspense uses Banana Toss below 45% individual HP if ready and Spring Howl below 70% when appropriate. Defense actions count Night Wall, Last Bastion, Roar, Sanctuary, Meditation and Defend. Healing actions count Field Lunch, Banana Toss and Spring Howl. Multi-purpose attacks and passive healing are separate.

## Three-phase timing

Each cell shows total party HP lost over three consecutive enemy phases. Lower is better when all survive. Healing is separate, and a KO can remove later targets. Each triple reads **together / listed order / reverse order**. Together casts both before the first phase. The other two cast one ability per phase before phases one and two. These are controlled sequences with preloaded resources and no unrelated party commands. Both specialists use level 10 Bastion and Beast Guardian with Keanu’s first six Appetite nodes, 75% HP and starting gear. See the raw rows for KOs, healing, redirects, unused barrier and phase-by-phase totals.

The first four patterns use one Voltara. Physical and magic repeat three times. Alternating begins physical, wave begins magical. Swarm uses three Coalhearts with a physical opening then magic then physical. Barrage uses three Coalhearts casting magic each phase. Enemy HP is multiplied by five so that incoming attacks can be observed.

| Pair | physical | magic | alternating | wave | swarm | barrage |
| --- | --- | --- | --- | --- | --- | --- |
| night+roar | 167 / 173 / 196 | 0 / 28 / 0 | 127 / 127 / 176 | 94 / 113 / 56 | 366 / 366 / 310 | 132 / 360 / 68 |
| bastion+sanctuary | 126 / 95 / 111 | 36 / 0 / 1 | 73 / 52 / 46 | 27 / 27 / 27 | 267 / 204 / 136 | 324 / 204 / 212 |
| night+sanctuary | 95 / 110 / 107 | 36 / 0 / 1 | 73 / 88 / 119 | 85 / 55 / 25 | 273 / 270 / 158 | 330 / 210 / 212 |
| bastion+roar | 150 / 150 / 185 | 0 / 28 / 0 | 91 / 91 / 112 | 28 / 53 / 28 | 300 / 300 / 294 | 132 / 354 / 68 |
| lunch+toss | 285 / 285 / 297 | 504 / 504 / 504 | 325 / 325 / 325 | 409 / 409 / 409 | 795 / 795 / 795 | 1132 / 1133 / 1132 |
| meditate+roar | 291 / 297 / 291 | 119 / 244 / 121 | 227 / 227 / 227 | 153 / 276 / 155 | 513 / 513 / 513 | 312 / 582 / 318 |
| meditate+sanctuary | 156 / 186 / 156 | 104 / 128 / 106 | 144 / 159 / 144 | 117 / 200 / 119 | 314 / 329 / 314 | 432 / 432 / 438 |

Night means Night Wall, Bastion means Last Bastion and Toss means Banana Toss. Meditation acts on Ermagerd only. In the windows he starts overloaded when Meditation is planned, so delaying it also prolongs his exposure to reduced Magic Defense. Keanu shares Lunch with Ermagerd.

### Three consecutive magic phases

Last Bastion and Sanctuary overlap on two phases if cast together. Casting Sanctuary second protects the third. In contrast, Night Wall and Roar can cover all three immediately because Roar lasts three phases. Separate numbers below use the same setups as above.

| Pair | Timing | Phase 1 loss | Phase 2 loss | Phase 3 loss | Barrier over cap | Unused at end |
| --- | --- | --- | --- | --- | --- | --- |
| night+roar | together | 0 | 0 | 0 | 60 | 112 |
| night+roar | forward | 0 | 0 | 28 | 36 | 39 |
| night+roar | reverse | 0 | 0 | 0 | 28 | 184 |
| bastion+sanctuary | together | 0 | 0 | 36 | 180 | 73 |
| bastion+sanctuary | forward | 0 | 0 | 0 | 60 | 157 |
| bastion+sanctuary | reverse | 0 | 0 | 1 | 124 | 94 |

### Individual actions

Full HP, level 10, no nodes except the six Appetite nodes needed to test Lunch barriers. Each action appears once before the first phase. Values are cumulative losses for the same three-phase patterns. Iron Oath and Gate Crash can change who gets hit. Repeated single-target attacks and dispersed party damage have different survival costs.

| Action | Physical loss | Magic loss | Alternating loss | Physical redirects | Magic barrier absorbed |
| --- | --- | --- | --- | --- | --- |
| none | 388 | 699 | 490 | 0 | 0 |
| iron | 383 | 699 | 485 | 1 | 0 |
| night | 269 | 509 | 295 | 1 | 190 |
| gate | 341 | 657 | 443 | 1 | 42 |
| bastion | 194 | 399 | 193 | 2 | 300 |
| roar | 388 | 369 | 380 | 0 | 0 |
| sanctuary | 277 | 329 | 234 | 0 | 100 |
| lunch | 362 | 672 | 463 | 0 | 24 |
| meditate | 388 | 695 | 488 | 0 | 0 |
| defend | 388 | 677 | 490 | 0 | 0 |
| weaken | 334 | 699 | 463 | 0 | 0 |

## Barrier efficiency and opportunity costs

The next three tables use extended Voltara at level 10 from half HP, 24 trials per row. BG pairs Bastion with Beast Guardian, BH with Wild Healer. RG pairs Retaliation with Beast Guardian, RH with Wild Healer. Plain leaves all points unspent. Other builds also include Keanu’s first six Appetite nodes. SP is the combined party spend, including offensive nodes.

### Fate of accepted barriers

Accepted points include opening barriers. Excess is rejected at the cap. Judgment consumes Wolf’s remaining barrier. No positive barrier remained on a knocked-out character in this study because damage depletes it before HP. Values are averages per fight and may differ by rounding.

| Build | Policy | Accepted | Absorbed | Judgment | Unused | Over cap | Absorbed / accepted |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BG | attack | 895.25 | 780.83 | 57.00 | 57.42 | 0.00 | 87.2% |
| BG | stack | 1701.88 | 1410.75 | 0.00 | 291.12 | 2915.38 | 82.9% |
| BG | offset | 1250.33 | 1111.79 | 58.00 | 80.54 | 60.33 | 88.9% |
| BH | attack | 927.54 | 817.17 | 57.00 | 53.38 | 0.00 | 88.1% |
| BH | stack | 1800.54 | 1508.25 | 0.00 | 292.29 | 2643.00 | 83.8% |
| BH | offset | 1475.54 | 1188.67 | 94.00 | 192.88 | 84.42 | 80.6% |
| RG | attack | 513.92 | 472.50 | 22.33 | 19.08 | 0.00 | 91.9% |
| RG | stack | 1708.00 | 1469.88 | 0.00 | 238.12 | 1648.67 | 86.1% |
| RG | offset | 1466.33 | 1330.08 | 16.00 | 120.25 | 25.00 | 90.7% |
| RH | attack | 529.92 | 502.42 | 23.67 | 3.83 | 0.00 | 94.8% |
| RH | stack | 1661.00 | 1419.83 | 0.00 | 241.17 | 1544.00 | 85.5% |
| RH | offset | 1546.58 | 1357.83 | 28.00 | 160.75 | 16.58 | 87.8% |
| plain | attack | 333.75 | 302.92 | 16.00 | 14.83 | 0.00 | 90.8% |
| plain | stack | 1693.17 | 1438.67 | 0.00 | 254.50 | 1462.00 | 85.0% |
| plain | offset | 1799.83 | 1575.00 | 28.00 | 196.83 | 8.00 | 87.5% |

### Barrier sources

The game pools each recipient’s barriers. The measurement assigns absorption to the oldest points first. Command grants include abilities with other primary purposes. Absorbed per grant divides attributed absorption by the number of actions adding at least one point. Absorbed per SP divides all absorbed points per fight by total party SP. It is a build-level ratio, not the value of buying an individual node.

| Build | Policy | Opening absorbed | Action absorbed | Passive absorbed | Absorbed per grant action | SP | Absorbed per SP |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BG | attack | 100.00 | 424.79 | 256.04 | 44.13 | 53 | 14.73 |
| BG | stack | 100.00 | 1141.33 | 169.42 | 48.31 | 53 | 26.62 |
| BG | offset | 100.00 | 767.25 | 244.54 | 58.83 | 53 | 20.98 |
| BH | attack | 100.00 | 454.46 | 262.71 | 45.07 | 53 | 15.42 |
| BH | stack | 100.00 | 1232.12 | 176.12 | 65.13 | 53 | 28.46 |
| BH | offset | 100.00 | 816.67 | 272.00 | 74.81 | 53 | 22.43 |
| RG | attack | 0.00 | 464.50 | 8.00 | 37.41 | 53 | 8.92 |
| RG | stack | 0.00 | 1429.88 | 40.00 | 64.51 | 53 | 27.73 |
| RG | offset | 0.00 | 1303.75 | 26.33 | 105.71 | 53 | 25.10 |
| RH | attack | 0.00 | 486.42 | 16.00 | 40.26 | 53 | 9.48 |
| RH | stack | 0.00 | 1379.83 | 40.00 | 71.37 | 53 | 26.79 |
| RH | offset | 0.00 | 1329.17 | 28.67 | 105.28 | 53 | 25.62 |
| plain | attack | 0.00 | 302.92 | 0.00 | 44.88 | 0 | — |
| plain | stack | 0.00 | 1438.67 | 0.00 | 85.89 | 0 | — |
| plain | offset | 0.00 | 1575.00 | 0.00 | 130.34 | 0 | — |

### Personal damage and resources

Damage excludes overkill. Resolve and Harmony are accepted points generated, including passive reactions. Longer battles can allow more generation. Loss of personal damage need not translate to the same proportional change in party speed.

| Build | Policy | Commands | Wolf damage | Suspense damage | Resolve | Harmony | Healing actions | HP left |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BG | attack | 61.92 | 1485.75 | 810.92 | 72.62 | 41.75 | 10.29 | 86.55% |
| BG | stack | 72.08 | 706.08 | 518.46 | 89.96 | 46.88 | 4.00 | 99.62% |
| BG | offset | 64.00 | 1387.83 | 653.00 | 75.38 | 39.62 | 6.88 | 88.04% |
| BH | attack | 63.42 | 1507.46 | 608.62 | 74.12 | 40.62 | 9.21 | 91.83% |
| BH | stack | 73.79 | 720.00 | 391.62 | 91.88 | 49.00 | 4.00 | 99.46% |
| BH | offset | 65.50 | 1333.83 | 485.71 | 76.67 | 40.00 | 6.00 | 95.41% |
| RG | attack | 61.12 | 1860.50 | 686.33 | 61.33 | 39.96 | 12.33 | 80.76% |
| RG | stack | 69.21 | 1043.21 | 447.54 | 93.17 | 51.58 | 5.00 | 99.89% |
| RG | offset | 61.75 | 1518.83 | 687.50 | 81.42 | 38.75 | 8.00 | 92.81% |
| RH | attack | 60.71 | 1911.88 | 483.17 | 62.17 | 40.00 | 11.00 | 89.01% |
| RH | stack | 71.50 | 1065.46 | 354.54 | 95.25 | 46.33 | 5.00 | 92.71% |
| RH | offset | 63.92 | 1550.00 | 609.54 | 83.62 | 39.75 | 8.00 | 97.31% |
| plain | attack | 70.21 | 1393.33 | 558.92 | 53.42 | 47.50 | 15.00 | 72.68% |
| plain | stack | 72.88 | 667.00 | 369.67 | 90.88 | 47.21 | 3.00 | 87.26% |
| plain | offset | 68.33 | 1072.50 | 525.33 | 81.58 | 40.25 | 8.08 | 89.29% |

## Survival under pressure

Level 10 versus three Coalhearts at 25% HP. Each entry gives total knockouts and revival items over 24 trials. All these parties won, sometimes with heroes down. The two-specialist defense pairing was not required to win. The Retaliation and Wild Healer pairing avoided all knockouts with either defensive script in this group.

| Build | Attack KOs / items | Stack KOs / items | Offset KOs / items |
| --- | --- | --- | --- |
| BG | 0 / 0 | 0 / 0 | 0 / 0 |
| BH | 0 / 0 | 0 / 0 | 0 / 0 |
| RG | 38 / 24 | 0 / 0 | 0 / 0 |
| RH | 5 / 5 | 0 / 0 | 0 / 0 |
| plain | 42 / 24 | 0 / 0 | 24 / 24 |

### Missing or delayed teammates

Each cell is wins out of 144, pooling BG and RH, three policies and 24 seeds from half HP. The first three scenarios remove the starting revival item. The last two retain normal inventory. Sleep starts Keanu in a one-turn coma. Cooldowns delay Night Wall and Toss for one turn and Roar for two. For an initial KO, the downed hero is outside the opening turn order and loses the opening barrier.

| State | Three Coalhearts | Extended Voltara |
| --- | --- | --- |
| noRevive | 144 | 144 |
| wolfKO | 144 | 144 |
| suspenseKO | 139 | 120 |
| sleep | 144 | 144 |
| cooldowns | 144 | 144 |

All 29 defeats in the absence series occurred with Suspense down, Retaliation on Wolf and the attack policy. The same pairing won all 48 of its extended trials when using stack or offset. Check how much recovery comes from Keanu and the other allies in 4E.3B.

### Equipment and supports

Half-health extended trials at level 10, 24 seeds per row. Each cell gives mean commands and remaining HP. Gear equips both slots at rank 3 on every hero. Swap exchanges Nell and Una between Wolf and Suspense while keeping starting gear.

| Build | Policy | Starting kit | Gear | Swap |
| --- | --- | --- | --- | --- |
| BG | attack | 61.92 / 86.55% | 54.04 / 88.82% | 62.67 / 83.45% |
| BG | stack | 72.08 / 99.62% | 62.88 / 95.92% | 72.17 / 99.49% |
| BG | offset | 64.00 / 88.04% | 55.50 / 97.70% | 62.79 / 89.77% |
| RH | attack | 60.71 / 89.01% | 51.96 / 73.63% | 58.62 / 85.96% |
| RH | stack | 71.50 / 92.71% | 63.33 / 95.14% | 72.12 / 95.01% |
| RH | offset | 63.92 / 97.31% | 54.58 / 87.44% | 63.62 / 97.05% |

## Reliability and limits

The [runner](defense-balance.js) covers 288 three-phase windows and 11,376 complete fights. The full set ran twice with identical CSV output. It checked 270,235 recipient hits, including 14,082 with overlapping percentage protections. It found no barrier accounting mismatch, stacked percentage beyond the strongest applicable ward, or stalled battle. Tests use the real combat script in an isolated VM. These paired tests reuse seeds, include synthetic conditions and do not estimate player win rates.

- Full fights use normal initiative and the [baseline](BASELINE.md) actor and encounter roll scheme with seeds 1200–1223. Boss is Voltara, mixed is Coalheart and Vesperling, group is three Coalhearts. Only extended multiplies HP in full battles. Level checkpoints 6, 8 and 10 allow the six-node Field Lunch barrier path. The round ceiling is 90. A full fight includes normal physical and magic alternation, revivals, counters, cooldowns and resource costs. The opening sleep and cooldown cases are staged.
- Windows use fixed 0.5 rolls and one action per scheduled hero. The selected order replaces initiative for these commands. No other hero acts, but every enemy phase still processes counters, regeneration, ward expiry and end-of-round effects. Windows conclude after three phases, so they do not count as victories. They measure timing under controlled conditions and do not predict typical activation frequency.
- For each delivered hit the test independently composes the rates for weakening, strongest applicable ward and individual Defend, using the game’s attributes. The game supplies actual targeting, gear and passive totals. Damage prevented uses the same recipient and current gear, barrier and health state as context, comparing observed HP loss with an unprotected pre-barrier hit at the same base defense. It cannot predict who would have been targeted if taunt changed.
- CSV counts are totals across trials except labels, starting HP percentage, SP budgets and mean final HP percentage. Per-phase fields cover the first three phases. Opening barrier counts toward total accepted points. Active grants and grant actions count accepted points from combat commands and commands granting any points. Opening is separated from later passive effects. Defense and healing action categories do not include every source of barrier. The raw actionsAt20 field counts Wolf or Suspense decisions at a full meter after higher-priority revivals.

