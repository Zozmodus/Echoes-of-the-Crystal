# Phase 4E.3C · Party offense

Build 4D.5 · [Measurements](offense-balance.csv) · [Runner](offense-balance.js) · [Reproduction](README.md#party-offense-and-targeting)

**Keep current values for the next review.** The quickest party in a short encounter changed places in the endurance test. Under pressure, a healing turn could save an entire run. Review exposed turns in 4E.3D before tuning in 4E.4.

## Conditions

354 configurations × 48 matched seeds = 16,992 battles. Combat runs offline with starting equipment, default supports and empty bags. Random draws are keyed by enemy lineup, seed, round, hero and roll slot. Repeated states test mechanics and do not estimate player win rates. All tables use per-battle means except explicit totals. Compare survival before speed since a defeat can end a fight early.

Pack is Coalheart and Vesperling. Mixed is Brasshorn, Coalheart and Vesperling in that order. Group is three Coalhearts. Boss is Voltara. Long quadruples Voltara’s HP and heavy uses two Voltaras. Mixed, group, long and heavy are stress fixtures. Unless indicated, start at level 10, full HP and empty gauges.

## 1 · Specialist combinations

Each digit after b selects a branch in party order. Zero selects Bastion, Precision, Caado Mastery, Arcane Destruction or Wild Healer. One selects Retaliation, Frustration, Bottomless Appetite, Forbidden Knowledge or Beast Guardian. Both healers can intervene at 60%. All 4,608 runs across 32 builds and three encounters won without a KO. The table shows the fewest average commands in each encounter and the damage contributed by each hero.

| Fight | Build | Commands | Wolf | Lily | Keanu | Ermagerd | Suspense | Enemy attacks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mixed | b10001 | 11.96 | 215.75 | 401.94 | 380.81 | 244.06 | 147.44 | 3.38 |
| boss | b10001 | 11.92 | 226.46 | 533.52 | 420.08 | 349.56 | 160.38 | 2.0 |
| long | b10011 | 45.19 | 1361.38 | 1651.15 | 1064.25 | 1961.98 | 721.25 | 8.62 |

Averaging over the other four branch choices gives 768 extended battles per row. Each hero’s damage includes counters or persistent damage when applicable. Holding the same policy across builds can favor particular branches.

| Hero | Branch | Hero damage | Party commands | Enemy attacks | Party KOs |
| --- | --- | --- | --- | --- | --- |
| Wolf | 0 | 1166.16 | 51.23 | 9.91 | 0.0 |
| Wolf | 1 | 1504.68 | 49.09 | 9.48 | 0.0 |
| Lily | 0 | 1783.93 | 48.84 | 9.45 | 0.0 |
| Lily | 1 | 1494.15 | 51.48 | 9.93 | 0.0 |
| Keanu | 0 | 1202.95 | 48.8 | 9.39 | 0.0 |
| Keanu | 1 | 831.55 | 51.52 | 10.0 | 0.0 |
| Ermagerd | 0 | 2055.95 | 50.64 | 9.78 | 0.0 |
| Ermagerd | 1 | 2141.46 | 49.68 | 9.6 | 0.0 |
| Suspense | 0 | 545.89 | 50.57 | 9.82 | 0.0 |
| Suspense | 1 | 793.28 | 49.75 | 9.57 | 0.0 |

## 2 · Persistent damage

Direct uses Dark Star and basic attacks. Burn and blight each maintain one effect. Shot maintains both, prioritizing Burn. Refresh casts Slow Eclipse whenever ready and Cinder Ink otherwise. Blast maintains both and chooses Cataclysm at forced release. The other rotations use Discharge against a single foe. Tick HP includes combined ticks once. Lost turns are effect durations remaining on death, including effects applied on the killing blow. Overwritten turns count pre-existing duration when recasting a spell. Future damage is uncertain because Instability changes.

| Fight | Policy | Commands | Tick HP | Burn turns lost | Blight turns lost | Overwritten turns | Discharge HP | Cataclysm HP | Rewind HP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pack | direct | 9.1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| pack | burn | 8.62 | 34.27 | 5.38 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| pack | blight | 8.0 | 38.19 | 0.0 | 3.1 | 0.0 | 0.0 | 0.0 | 0.0 |
| pack | shot | 8.62 | 34.27 | 5.38 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| pack | refresh | 8.0 | 39.5 | 1.69 | 3.1 | 0.0 | 0.0 | 0.0 | 0.0 |
| pack | blast | 8.62 | 34.27 | 5.38 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| vesper | direct | 12.17 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2.08 |
| vesper | burn | 11.27 | 64.29 | 2.04 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| vesper | blight | 11.12 | 90.98 | 0.0 | 2.04 | 0.0 | 0.0 | 0.0 | 2.08 |
| vesper | shot | 11.15 | 108.27 | 2.04 | 3.04 | 0.0 | 0.0 | 0.0 | 0.0 |
| vesper | refresh | 11.0 | 120.96 | 3.08 | 2.06 | 0.06 | 0.0 | 0.0 | 0.0 |
| vesper | blast | 11.15 | 108.27 | 2.04 | 3.04 | 0.0 | 0.0 | 0.0 | 0.0 |
| long | direct | 56.46 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| long | burn | 50.85 | 338.6 | 1.85 | 0.0 | 0.0 | 191.0 | 0.0 | 0.0 |
| long | blight | 50.77 | 386.0 | 0.0 | 0.0 | 0.0 | 276.0 | 0.0 | 0.0 |
| long | shot | 45.46 | 689.19 | 2.94 | 0.85 | 0.0 | 532.0 | 0.0 | 0.0 |
| long | refresh | 45.69 | 705.27 | 1.77 | 2.9 | 7.29 | 532.0 | 0.0 | 0.0 |
| long | blast | 46.65 | 663.46 | 0.0 | 0.33 | 0.0 | 0.0 | 350.0 | 0.0 |

Blight alone matched the fastest short-pack rotation. Against extended Voltara, maintaining both effects with Discharge took 45.46 commands versus 56.46 for direct attacks. This includes changes in direct spell power, release frequency and timing. Against Vesper, keeping Burn up also prevented rewind.

## 3 · Kill order and area damage

Level 3 mixed encounter. Focus follows slot order. Weak selects lowest current HP. Danger selects the highest base attack for the upcoming phase. Spread sends Ermagerd to the healthiest unburned target and keeps others focused. Hybrid combines that rule with weakest-first. Area uses weakest-first and chooses Cataclysm if multiple enemies remain at release. All six strategies won all 48 trials each.

| Plan | First kill command | Enemy attacks | Commands | Overkill | KOs | Attacks saved vs focus, net |
| --- | --- | --- | --- | --- | --- | --- |
| focus | 6.44 | 7.38 | 19.69 | 119.29 | 0.02 | 0.0 |
| weak | 3.27 | 4.85 | 19.79 | 105.88 | 0.0 | 2.52 |
| danger | 10.31 | 7.65 | 19.5 | 134.58 | 0.0 | -0.27 |
| spread | 7.9 | 7.27 | 18.52 | 111.19 | 0.04 | 0.1 |
| area | 3.27 | 4.85 | 19.79 | 105.88 | 0.0 | 2.52 |
| hybrid | 3.56 | 5.38 | 19.17 | 119.54 | 0.0 | 2.0 |

The weak and area results coincide because Cataclysm never fired here. To isolate release choice, the opening fixture starts Resolve, Harmony and Instability at 20, Rage at 15 and Hunger at 14. Both plans use weakest-first targeting. These are artificial openings.

| Fight | Plan | Commands | Enemy attacks | Discharge HP | Cataclysm HP | Overkill |
| --- | --- | --- | --- | --- | --- | --- |
| mixed | weak | 10.88 | 2.79 | 136.29 | 0.0 | 325.9 |
| mixed | area | 8.38 | 1.17 | 0.0 | 344.58 | 196.94 |
| group | weak | 15.33 | 5.15 | 122.96 | 0.0 | 263.46 |
| group | area | 10.25 | 3.06 | 0.0 | 499.17 | 278.38 |
| heavy | weak | 23.88 | 6.38 | 138.0 | 0.0 | 132.79 |
| heavy | area | 20.27 | 5.77 | 0.0 | 350.0 | 168.02 |

## 4 · Resource timing

Extended Voltara, b00010, natural start. Now spends Resolve and Harmony immediately. Delay holds each once per charge. Sync waits up to one turn if no other release is ready or has fired this round. Pace uses Lunch to avoid impending Food Coma when ready. Flash substitutes Ruby Flash for a Flare that would force sleep. Waltz favors Ribbon Waltz below 15 Rage. Rage builds on misses, Hunger can force a skipped turn and an Arcane release is mandatory at 20. Only Resolve and Harmony can be voluntarily banked here.

| Plan | Commands | Peak round HP | Peak command HP | Multi-release rounds | Holds | Sleep skips | Lily crits | Lily misses | Rage gained |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| now | 45.46 | 866.08 | 302.38 | 2.0 | 0.0 | 2.0 | 3.21 | 1.1 | 5.9 |
| delay | 45.71 | 860.42 | 297.31 | 0.0 | 3.0 | 2.0 | 2.9 | 1.0 | 5.48 |
| sync | 45.46 | 866.08 | 302.38 | 2.0 | 0.0 | 2.0 | 3.21 | 1.1 | 5.9 |
| pace | 50.33 | 966.35 | 302.65 | 2.0 | 0.0 | 0.0 | 3.31 | 1.17 | 6.27 |
| flash | 47.46 | 917.52 | 302.38 | 2.0 | 0.0 | 1.88 | 3.23 | 1.1 | 5.9 |
| waltz | 54.15 | 727.04 | 278.12 | 2.0 | 0.0 | 2.69 | 3.77 | 1.25 | 9.33 |

A multi-release round contains at least two offensive uses among Judgment of the Pack, an offensive Arcane release and Jungle Judgment. Peak round includes counters and ticks. Peak command combines targets of one player action. Immediate and coordinated play sometimes make identical decisions.

Natural immediate-spend runs for b00010. Counts show fights ending at 20 before cleanup. Full Hunger and Rage represent status, while full Resolve, Instability or Harmony can mean the next activation never came.

| Fight | Wins / 48 | Resolve | Rage | Hunger | Instability | Harmony |
| --- | --- | --- | --- | --- | --- | --- |
| mixed | 48 | 12 | 0 | 39 | 0 | 0 |
| group | 48 | 13 | 0 | 34 | 45 | 0 |
| boss | 48 | 0 | 0 | 46 | 19 | 0 |
| long | 48 | 3 | 1 | 1 | 0 | 0 |
| heavy | 48 | 0 | 0 | 0 | 0 | 0 |

## 5 · Overkill

Ordinary level 10 pack with slot-order targeting. Each hit is capped at remaining enemy HP. The runner verifies both damage and excess against the five contributors, with enemy rewinds accounted for separately.

| Hero | Raw HP | Effective HP | Excess HP |
| --- | --- | --- | --- |
| Wolf | 107.71 | 104.31 | 3.4 |
| Lily | 339.96 | 291.0 | 48.96 |
| Keanu | 349.04 | 300.1 | 48.94 |
| Ermagerd | 172.5 | 147.29 | 25.21 |
| Suspense | 101.08 | 98.29 | 2.79 |

## 6 · Recovery versus offense

Two Voltaras, 35% starting party HP. Now attacks with passive healing and drains retained. Lunch lets Keanu heal, toss lets Suspense heal, and both permits either when the weakest living hero reaches 60% or lower. Guard prioritizes Night Wall and Last Bastion. Meditate chooses Meditation at forced release. ShieldTeam and calmTeam add those respective choices to both healers. Commands include losses.

| Build | Policy | Wins / 48 | KOs | Commands | Enemy attacks | Lunch | Toss or Banquet | Meditation | Barrier HP absorbed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| b00010 | now | 0 | 5.0 | 15.58 | 7.0 | 0.0 | 0.0 | 0.0 | 159.0 |
| b00010 | lunch | 0 | 5.0 | 19.69 | 9.9 | 3.0 | 0.0 | 0.0 | 159.0 |
| b00010 | toss | 48 | 0.12 | 27.42 | 7.38 | 0.0 | 3.02 | 0.0 | 448.62 |
| b00010 | both | 48 | 0.85 | 30.29 | 8.81 | 3.02 | 2.42 | 0.0 | 394.65 |
| b00010 | guard | 0 | 5.0 | 18.19 | 8.54 | 0.0 | 0.0 | 0.0 | 334.0 |
| b00010 | meditate | 0 | 5.0 | 17.67 | 8.58 | 0.0 | 0.0 | 0.83 | 159.0 |
| b00010 | shieldTeam | 48 | 0.0 | 32.6 | 9.0 | 3.0 | 3.0 | 0.0 | 1041.5 |
| b00010 | calmTeam | 48 | 0.85 | 31.42 | 8.96 | 3.04 | 2.75 | 1.0 | 397.83 |
| b11101 | now | 0 | 5.0 | 13.85 | 7.42 | 0.0 | 0.0 | 0.0 | 69.67 |
| b11101 | lunch | 0 | 5.0 | 18.08 | 10.12 | 3.85 | 0.0 | 0.0 | 122.75 |
| b11101 | toss | 48 | 2.0 | 28.38 | 10.23 | 0.0 | 4.62 | 0.0 | 105.33 |
| b11101 | both | 48 | 1.08 | 30.77 | 9.62 | 4.02 | 3.5 | 0.0 | 138.42 |
| b11101 | guard | 0 | 5.0 | 15.17 | 8.08 | 0.0 | 0.0 | 0.0 | 231.0 |
| b11101 | meditate | 0 | 5.0 | 13.6 | 7.42 | 0.0 | 0.0 | 1.0 | 69.67 |
| b11101 | shieldTeam | 48 | 1.0 | 29.56 | 9.73 | 4.0 | 3.12 | 0.0 | 290.73 |
| b11101 | calmTeam | 38 | 2.56 | 34.54 | 13.23 | 4.48 | 2.92 | 2.25 | 179.69 |

Both builds won every trial when Suspense handled recovery alone. Neither won with Field Lunch alone. The additional protection reduced KOs to zero for b00010 with both healers, but b11101 still averaged one KO. Check when missed turns coincide with incoming attacks before changing any skill.

## CSV notes

Outcomes are summed within rows. Divide by trials for means and by firstKills for conditional first-kill timing. FirstSlot columns use zero-based enemy positions. BurnTicks and blightTicks count single-effect events, dualTicks counts combined events. TickOver is already included in overkill. Gauge Up and Down include in-combat changes such as KO resets and exclude the initial fixture and final cleanup. Prevented and extra split the paired enemy-action difference against the first policy per build, or b00000 in the branch screen. A party hit counts once. Shorter losses can also reduce actions, so use those differences only alongside wins and KOs.

