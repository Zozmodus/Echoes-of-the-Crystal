# 4E.4A · Boss durability and timing

[HP comparisons](pacing-balance.csv) · [Live journey](journey-4e4a.csv) · [4D.5 controls](journey-balance.csv) · [Replay instructions](README.md)

Only four boss HP values changed in combat. Attacks, enemy order, pattern, skills, rewards, player progression, equipment and save format are unchanged. The cache uses a new version with the previous media list.

## Decision

Choose the smallest tested HP reaching the target mean number of enemy actions with a coordinated party in Brass at the boss’s displayed level. Brass is the affordable 550-gold kit from the preceding studies. It is a benchmark, not a requirement. Keep the first encounter approachable. Check that all tested strategies can win at the displayed level and that the coordinated strategy can clear at the lower route entry level. A party-wide attack counts once.

| Boss | Level | Target | Old HP | Initial proposal | Selected HP | Old attacks | Proposed attacks | Selected attacks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tollpincher | 3 | 1–2 | 490 | 540 | 540 | 1.0 | 1.06 | 1.06 |
| The Hushwing | 5 | 2–3 | 785 | 940 | 1020 | 1.25 | 1.88 | 2.0 |
| Vesper | 9 | 3–4 | 1360 | 1770 | 1900 | 2.06 | 2.81 | 3.0 |
| Voltara | 10 | 4–5 | 1690 | 2450 | 3050 | 2.22 | 3.0 | 4.0 |

The Voltara increase is substantial. At 2,900 HP the Brass group averaged 3.75 attacks. At 3,050 it reached 4.00, and deliberate Harmony play could usually spend the gauge. This choice increases exposure to sleep and makes basic attacks alone much less reliable. Watch real player experience before further increasing enemy HP.

## Matched candidate results

30,576 battles, 700 rows. Each starter row uses 48 seeds per style, each equipped row 32. Underlevel tests use two levels below the boss with a floor of 1. Overlevel tests use two above up to 10. Voltara is already at the level cap. Entry probes use the no-shopping route’s starting levels of 2, 3, 6 and 7. The isolated probes start with standard inventory, full health, default supports and b00010. The test changes bestiary HP in memory, so Vesper rewinds against the candidate ceiling. Each boss is restored before the next sweep.

Commands and attacks are per-fight means. The final columns show starter-kit attack counts for aggressive and random play, followed by basic-only victories at the displayed level. Fixed strategies and repeated states are comparisons, not player win probabilities.

| Boss | HP | Team commands | Plain | Brass | Moonsteel | Starforged | Power | Random | Basic wins / 48 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tollpincher | 490 | 7.31 | 1.06 | 1.0 | 1.0 | 0.78 | 1.0 | 1.31 | 48 |
| Tollpincher | 540 | 8.25 | 1.08 | 1.06 | 1.03 | 1.0 | 1.08 | 1.54 | 48 |
| Tollpincher | 590 | 9.19 | 1.08 | 1.06 | 1.06 | 1.03 | 1.08 | 1.69 | 48 |
| Tollpincher | 640 | 9.94 | 1.35 | 1.31 | 1.06 | 1.06 | 1.19 | 1.85 | 48 |
| The Hushwing | 785 | 10.38 | 1.46 | 1.25 | 1.19 | 1.03 | 1.29 | 2.02 | 48 |
| The Hushwing | 940 | 12.33 | 1.98 | 1.88 | 1.75 | 1.5 | 1.88 | 2.29 | 48 |
| The Hushwing | 1020 | 13.92 | 2.04 | 2.0 | 1.97 | 1.84 | 2.0 | 2.62 | 48 |
| The Hushwing | 1100 | 14.5 | 2.1 | 2.03 | 2.0 | 2.0 | 2.04 | 2.81 | 48 |
| The Hushwing | 1180 | 15.33 | 2.42 | 2.09 | 2.03 | 2.0 | 2.06 | 2.98 | 48 |
| Vesper | 1360 | 14.08 | 2.12 | 2.06 | 2.03 | 1.97 | 2.02 | 2.73 | 48 |
| Vesper | 1770 | 16.88 | 2.94 | 2.81 | 2.69 | 2.53 | 2.77 | 3.46 | 48 |
| Vesper | 1900 | 17.88 | 3.0 | 3.0 | 2.91 | 2.78 | 2.98 | 3.77 | 48 |
| Vesper | 2040 | 18.77 | 3.0 | 3.0 | 3.0 | 2.97 | 3.06 | 4.06 | 48 |
| Vesper | 2200 | 19.69 | 3.06 | 3.03 | 3.0 | 3.0 | 3.5 | 4.38 | 48 |
| Voltara | 1690 | 14.94 | 2.44 | 2.22 | 2.16 | 2.09 | 2.17 | 3.04 | 48 |
| Voltara | 2250 | 18.4 | 3.0 | 3.0 | 3.0 | 2.94 | 3.04 | 4.0 | 48 |
| Voltara | 2450 | 19.4 | 3.06 | 3.0 | 3.0 | 3.0 | 3.33 | 4.44 | 48 |
| Voltara | 2600 | 20.23 | 3.29 | 3.22 | 3.0 | 3.0 | 3.67 | 4.77 | 48 |
| Voltara | 2750 | 21.54 | 3.65 | 3.41 | 3.28 | 3.06 | 3.94 | 5.02 | 48 |
| Voltara | 2900 | 22.6 | 3.9 | 3.75 | 3.41 | 3.28 | 4.08 | 5.38 | 48 |
| Voltara | 3050 | 24.06 | 4.27 | 4.0 | 3.78 | 3.53 | 4.29 | 5.56 | 48 |

## Accessibility at earlier route levels

Wins per 48 isolated trials. Basic uses only normal attacks except mandatory releases. Casual adds Cinder Ink whenever Burn is absent. Team coordinates healing, barriers, effects and damage. The pre-release and selected columns use identical seeds.

| Boss | Entry level | Basic before | Basic now | Casual before | Casual now | Team before | Team now |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tollpincher | 2 | 48 | 48 | 48 | 48 | 48 | 48 |
| The Hushwing | 3 | 48 | 48 | 48 | 48 | 48 | 48 |
| Vesper | 6 | 32 | 0 | 48 | 29 | 48 | 48 |
| Voltara | 7 | 17 | 0 | 48 | 0 | 48 | 48 |

The no-shop route arrives well below the displayed level. At level 6, adding Burn changes Vesper from 0 to 29 wins. Against level 7 Voltara, Burn alone is insufficient at every raised HP tested. Treat this as an accessibility risk. Check whether players understand their available skills before adjusting additional numbers.

## Journey replay

The current game completed 45,808 simulations across 1,096 rows. See [4E.3F methods](JOURNEY.md) for the scripted encounters and reward rules. Each strategy starts 48 routes. A defeat ends its route. Missing later rows count as no clears. Commands include failed attempts. The comparison covers combat logic, not navigation or human behavior.

| Strategy | 4D.5 clears | 4E.4A clears | New KOs | Commands per start | Wolf finishers | Rage 15+ fights | Comas | Sleep skips | Releases | Awakenings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| basic | 15 | 0 | 380 | 234.9 | 0 | 42 | 0 | 0 | 0 | 0 |
| power | 48 | 48 | 42 | 119.98 | 51 | 12 | 185 | 98 | 97 | 0 |
| early | 48 | 48 | 0 | 127.75 | 81 | 14 | 0 | 0 | 97 | 3 |
| late | 48 | 48 | 0 | 126.75 | 82 | 14 | 0 | 0 | 96 | 3 |
| noWall | 48 | 48 | 0 | 124.85 | 48 | 13 | 0 | 0 | 95 | 13 |
| noItems | 48 | 48 | 0 | 126.75 | 82 | 14 | 0 | 0 | 96 | 3 |
| spend | 48 | 48 | 0 | 137.67 | 99 | 4 | 0 | 0 | 98 | 22 |
| random | 48 | 48 | 1 | 159.06 | 85 | 35 | 64 | 42 | 129 | 59 |
| team | 48 | 48 | 0 | 126.75 | 82 | 14 | 0 | 0 | 96 | 3 |
| fast | 48 | 48 | 0 | 121.17 | 84 | 13 | 185 | 97 | 96 | 0 |

All nine skill-using strategies completed all routes. The basic-only party stopped at Vesper in all 48 runs, compared with 15 full clears previously. The coordinated route took 126.75 commands per run versus 105.83. All 448 shopping journeys succeeded without new KOs. All 300 regular formation and level rows match the archived control exactly. The 63 overlapping boss comparisons match the selected settings.

## 4E.4B · Review before changing resources

Totals over 48 starts at the displayed level with starter gear. Chain tries Grip, Roar, Toss and Howl before awakening. Ready counts a gauge at 20 just before combat cleanup. Full on the final blow does not imply any chance to spend it.

| Boss | Play | Wolf finishers | Resolve ready | Rage 15+ | Comas | Skips | Releases | Arc ready | Awakenings | Harmony ready |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tollpincher | team | 0 | 0 | 2 | 0 | 0 | 0 | 1 | 0 | 0 |
| Tollpincher | chain | 0 | 0 | 2 | 0 | 0 | 0 | 2 | 0 | 0 |
| Tollpincher | power | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| Tollpincher | random | 0 | 2 | 2 | 0 | 0 | 0 | 1 | 0 | 0 |
| The Hushwing | team | 0 | 2 | 0 | 0 | 0 | 0 | 38 | 0 | 0 |
| The Hushwing | chain | 0 | 3 | 1 | 0 | 0 | 0 | 41 | 0 | 0 |
| The Hushwing | power | 0 | 0 | 0 | 36 | 0 | 0 | 15 | 0 | 0 |
| The Hushwing | random | 1 | 16 | 2 | 0 | 0 | 5 | 30 | 0 | 2 |
| Vesper | team | 1 | 47 | 0 | 0 | 0 | 19 | 29 | 0 | 0 |
| Vesper | chain | 8 | 40 | 0 | 0 | 0 | 33 | 15 | 0 | 33 |
| Vesper | power | 11 | 36 | 0 | 48 | 33 | 29 | 19 | 0 | 0 |
| Vesper | random | 22 | 26 | 0 | 8 | 2 | 43 | 5 | 1 | 20 |
| Voltara | team | 48 | 0 | 0 | 0 | 0 | 48 | 0 | 0 | 1 |
| Voltara | chain | 48 | 0 | 0 | 0 | 0 | 48 | 0 | 45 | 3 |
| Voltara | power | 48 | 0 | 1 | 48 | 48 | 48 | 0 | 0 | 0 |
| Voltara | random | 41 | 16 | 1 | 17 | 11 | 48 | 6 | 26 | 20 |

Prioritize who receives a legal follow-up turn after reaching 20. On Vesper the coordinated party frequently finishes with Resolve ready. On Voltara deliberate chains usually awaken, while the coordinated rotation rarely builds a long chain. Compare actual opportunities, player choices and repeated forms separately. Preserve miss-driven Rage, Hunger costs and the forced-release rule until tested. Recheck the level 6–7 entry cases alongside any gauge change.

