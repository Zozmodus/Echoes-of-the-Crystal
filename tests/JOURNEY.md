# Phase 4E.3F · Full encounter and journey review

Build 4D.5 · [Measurements](journey-balance.csv) · [Runner](journey-balance.js) · [Replay](README.md#full-encounter-and-journey-stress-tests)

**Review boss pacing first.** The standard team often ended a fight before an awakening, a forced release or the cost of Food Coma could affect a decision. Losing a basic-only run late in the route showed a different risk for inexperienced players. Keep both groups in the next comparison.

1,098 rows cover 45,866 encounters. Identical fixtures recur as controls. Matched seeds are repeatable simulations, not independent human play sessions. Scripted routes exercise real battle, reward, quest and shop code in memory. No world traversal, UI timing or player storage is involved.

## A · Roster and level curve

All ten solo enemies, all Battle Lab formations and additional ordered wild packs are covered. In the CSV e followed by digits denotes enemy IDs in order, from 0 Dewdrop through 9 Voltara. The shortest legal hunt groups are included. Each formation runs 32 seeds per level with starter equipment and again with a modeled rank progression. The table shows mean party commands with starter equipment.

| Formation | Lv 1 | Lv 3 | Lv 5 | Lv 7 | Lv 10 |
| --- | --- | --- | --- | --- | --- |
| Dewdrop | 1.38 | 1.31 | 1.09 | 1.09 | 1.06 |
| Kilnfox | 2.56 | 2.38 | 2.03 | 1.91 | 1.19 |
| Tollpincher | 8.28 | 7.38 | 6.56 | 5.72 | 4.47 |
| Vesperling | 4.06 | 3.5 | 3.09 | 2.34 | 1.88 |
| The Hushwing | 13.47 | 12.34 | 10.31 | 8.41 | 6.38 |
| Brasshorn | 7.62 | 6.75 | 6.28 | 5.09 | 3.97 |
| Rimefang | 10.06 | 8.81 | 7.72 | 6.41 | 5.28 |
| Coalheart | 12.69 | 11.47 | 10.16 | 8.06 | 6.47 |
| Vesper | 20.59 | 18.72 | 16.78 | 15.22 | 12.28 |
| Voltara | 26.47 | 22.53 | 19.91 | 17.78 | 15.0 |
| Dewdrop + Dewdrop + Dewdrop | 5.81 | 5.72 | 4.25 | 4.25 | 4.22 |
| Kilnfox + Dewdrop | 5.22 | 4.94 | 4.09 | 3.16 | 3.06 |
| Vesperling + Vesperling | 7.78 | 6.78 | 6.5 | 5.56 | 4.66 |
| Brasshorn + Vesperling | 12.28 | 10.62 | 9.38 | 7.41 | 6.25 |
| Rimefang + Kilnfox | 13.38 | 12.28 | 11.25 | 8.88 | 6.44 |
| Coalheart + Vesperling | 16.66 | 14.53 | 13.28 | 11.16 | 8.94 |
| Dewdrop + Dewdrop | 3.53 | 3.44 | 2.38 | 2.25 | 2.22 |
| Dewdrop + Kilnfox | 5.28 | 5.12 | 4.09 | 3.09 | 2.84 |
| Vesperling + Kilnfox | 7.25 | 6.75 | 6.19 | 5.5 | 3.69 |

## B · Progression

Each row combines 19 formations at equal weight. The comparison rank is an assumption, since shops unlock by location. All party members use one node per available tier, starting equipment unless indicated, and default supports. The reference path is Bastion, Precision, Caado Mastery, Forbidden Knowledge and Wild Healer. No modeled level required a win to advance in this screen.

| Level | Starter wins / 608 | New KOs | Starter commands | Enemy actions | HP lost to attacks | Gear rank | Geared commands |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 608 | 0 | 9.7 | 1.41 | 49.21 | 0 | 9.7 |
| 2 | 608 | 0 | 9.15 | 1.31 | 42.49 | 0 | 9.15 |
| 3 | 608 | 0 | 8.7 | 1.16 | 37.85 | 1 | 8.12 |
| 4 | 608 | 0 | 8.25 | 1.06 | 31.48 | 1 | 7.75 |
| 5 | 608 | 0 | 7.65 | 0.97 | 22.54 | 1 | 7.23 |
| 6 | 608 | 0 | 7.01 | 0.83 | 17.83 | 2 | 6.33 |
| 7 | 608 | 0 | 6.49 | 0.74 | 13.39 | 2 | 6.05 |
| 8 | 608 | 0 | 6.25 | 0.68 | 12.14 | 2 | 5.81 |
| 9 | 608 | 0 | 5.77 | 0.62 | 11.13 | 3 | 5.27 |
| 10 | 608 | 0 | 5.28 | 0.53 | 5.67 | 3 | 4.75 |

The coordinated policy cleared 12,160 roster trials without a KO or using an item. Even level 1 can clear a strong enemy with this policy. This measures the strength of available core moves relative to the current roster. It does not establish the difficulty an unfamiliar player experiences.

## C · Persistent resources and route endurance

Start with 85 gold and four Potions, one High Potion and one Dawn Feather unless depleted. Victory updates XP, gold, inventory, enemy counts, story progress and first seal bonuses. Defeat preserves the pre-fight inventory and ends that route. Each new fight restores HP and clears cooldowns and signature gauges. No camp healing or invented HP attrition. The runner checks these transitions at every step and spends one new node per tier.

Route below uses the standard strategy and stock with no shopping, 48 seeds. Branching, encounter frequency, travel and retries are outside this route. Levels are measured at entry. The first three, five and ten fights finish with a boss.

| Step | Encounter | Level | Commands | Enemy actions | Gold after | XP after | Items after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Dewdrop + Dewdrop + Dewdrop | 1.0 | 5.83 | 0.52 | 109.0 | 54.0 | 6.56 |
| 2 | Kilnfox + Dewdrop | 2.0 | 5.23 | 0.4 | 131.0 | 102.0 | 7.1 |
| 3 | Tollpincher | 2.0 | 7.62 | 1.08 | 173.0 | 180.0 | 7.4 |
| 4 | Vesperling + Vesperling | 3.0 | 7.58 | 1.29 | 215.0 | 268.0 | 7.9 |
| 5 | The Hushwing | 3.0 | 12.33 | 1.96 | 286.0 | 398.0 | 8.15 |
| 6 | Brasshorn + Vesperling | 4.0 | 10.92 | 1.65 | 370.0 | 518.0 | 8.58 |
| 7 | Rimefang + Kilnfox | 5.0 | 11.02 | 1.65 | 426.0 | 633.0 | 8.92 |
| 8 | Coalheart + Vesperling | 6.0 | 12.04 | 2.02 | 507.0 | 799.0 | 9.69 |
| 9 | Vesper | 6.0 | 15.67 | 2.58 | 627.0 | 1001.0 | 9.98 |
| 10 | Voltara | 7.0 | 17.58 | 3.0 | 862.0 | 1326.0 | 10.29 |

| Start or play style | 3 clears / 48 | 5 clears / 48 | 10 clears / 48 | Items attempted in 10-fight runs | KOs in 10-fight runs |
| --- | --- | --- | --- | --- | --- |
| standard | 48 | 48 | 48 | 0 | 0 |
| empty | 48 | 48 | 48 | 0 | 0 |
| limited | 48 | 48 | 48 | 0 | 0 |
| spend | 48 | 48 | 48 | 396 | 0 |
| basic | 48 | 48 | 15 | 0 | 354 |

Empty starts with no stock, limited with one Potion. Both can collect loot. Spend consumes potions when a living member falls below 98% HP. Item attempts include items restored after defeat. The standard route and the standard behavior row below deliberately reuse seeds.

## D · Shopping and optional content

Each plan runs 64 journeys. Shops are visited in Bellwater before steps 1–3, then at the armor merchant before 4, the weapons merchant before 5 and 7, and in Meridian before 9 and 10. No shopping at steps 6 and 8. Merchants enforce stock rank, gold, ownership and prices through the game’s purchase functions.

Casual buys one upgrade per visit. Aggressive prioritizes the first slot (including Wolf’s shield), defensive the second. Balanced upgrades the lowest rank one step at a time. Economical stops at Brass. Prepared tries to keep five Potions, two High Potions and two Feathers before buying gear. Explorer uses balanced purchases with the two Bellwater quest turn-ins, Tavi’s ferry cache and eight chests across the two optional areas. Access to these rewards is scripted at checkpoints. The optional report sale and post-rescue gifts are excluded.

Figures are per started journey. Gold out equals 85 plus fight rewards and extras minus gear and supplies. Drops are item counts from actual victory rolls, separate from quest and chest items.

| Plan | Clears / 64 | Commands | Fight gold | Extras | Equipment | Supplies | Gold out | Drops | Items left |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| casual | 64 | 104.05 | 777.0 | 0.0 | 530.0 | 0.0 | 332.0 | 4.34 | 10.34 |
| aggressive | 64 | 103.05 | 777.0 | 0.0 | 585.0 | 0.0 | 277.0 | 4.38 | 10.38 |
| defensive | 64 | 104.88 | 777.0 | 0.0 | 585.0 | 0.0 | 277.0 | 4.23 | 10.23 |
| balanced | 64 | 103.7 | 777.0 | 0.0 | 550.0 | 0.0 | 312.0 | 4.3 | 10.3 |
| economical | 64 | 103.7 | 777.0 | 0.0 | 550.0 | 0.0 | 312.0 | 4.3 | 10.3 |
| prepared | 64 | 104.11 | 777.0 | 0.0 | 495.0 | 105.0 | 262.0 | 4.28 | 13.28 |
| explorer | 64 | 100.73 | 777.0 | 1080.0 | 1635.0 | 0.0 | 307.0 | 4.27 | 31.27 |

All seven routes cleared with no new KO or consumable use. Balanced and economical ended with the same spend. Explorer gained 1,080 extra gold from 145 in quest rewards, 50 from the cache and 885 in treasure. No extra travel battles are charged to that route. The next comparison grants each rank from the start without paying, to isolate scaling. It is separate from actual purchasing.

| Uniform kit | Clears / 48 | Total commands per run | KOs | Items used |
| --- | --- | --- | --- | --- |
| starter | 48 | 105.83 | 0 | 0 |
| brass | 48 | 101.1 | 0 | 0 |
| moonsteel | 48 | 94.52 | 0 | 0 |
| starforged | 48 | 91.42 | 0 | 0 |

## E · Boss timing

Displayed enemy level is the comparison anchor. The runner also tests two levels below (floor 1) and level 10. Each row uses 48 starts. Special actions are totals, while commands and incoming attacks are per fight. Judgment and Last Bastion count together. Rage counts reaching 15. Forced releases are mandatory when Ermagerd gets another turn at 20.

| Boss | Level | Commands | Attacks | Wolf finishers | Rage 15+ | Comas | Arc releases | Awakenings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tollpincher | 1 | 8.23 | 1.1 | 0 | 2 | 0 | 0 | 0 |
| Tollpincher | 3 | 7.31 | 1.06 | 0 | 0 | 0 | 0 | 0 |
| Tollpincher | 10 | 4.46 | 0.08 | 0 | 0 | 0 | 0 | 0 |
| The Hushwing | 3 | 12.29 | 1.83 | 0 | 3 | 0 | 0 | 0 |
| The Hushwing | 5 | 10.38 | 1.46 | 0 | 0 | 0 | 0 | 0 |
| The Hushwing | 10 | 6.56 | 0.96 | 0 | 0 | 0 | 0 | 0 |
| Vesper | 7 | 15.25 | 2.35 | 0 | 0 | 0 | 0 | 0 |
| Vesper | 9 | 14.08 | 2.12 | 0 | 0 | 0 | 0 | 0 |
| Vesper | 10 | 12.25 | 1.94 | 0 | 0 | 0 | 0 | 0 |
| Voltara | 8 | 17.1 | 3.0 | 0 | 0 | 0 | 9 | 0 |
| Voltara | 10 | 14.94 | 2.44 | 0 | 0 | 0 | 0 | 0 |

Vesper at level 9 restored an average of 39.58 HP against the no-Burn rotation, which omits Cinder Ink and Cataclysm. Burn blocked rewind in the reference rotation. Cataclysm, Discharge and Meditation comparisons are informative only when the gauge actually forces a choice.

### Extra time to use character mechanics

Only the following sensitivity probes scale enemy starting HP. These are test fixtures in a private VM. The live game retains normal values. For level 10 Voltara, chain uses Grip, Roar, Toss and Spring Howl in sequence while possible. Power attacks aggressively. Random selects legal skills and targets using a separate deterministic stream. Ready at end records a full gauge before cleanup. Counts below are totals over 48 fights.

| HP % | Style | Commands | Enemy actions | KOs | Arc releases | Awakenings | Harmony full at end | Comas | Skipped turns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 100 | team | 14.94 | 2.44 | 0 | 0 | 0 | 0 | 0 | 0 |
| 100 | chain | 15.46 | 2.48 | 0 | 0 | 0 | 0 | 0 | 0 |
| 100 | power | 14.17 | 2.17 | 0 | 0 | 0 | 0 | 48 | 0 |
| 100 | random | 18.04 | 3.04 | 0 | 22 | 0 | 6 | 2 | 0 |
| 125 | team | 17.46 | 3.0 | 0 | 14 | 0 | 0 | 0 | 0 |
| 125 | chain | 18.02 | 3.0 | 0 | 25 | 0 | 25 | 0 | 0 |
| 125 | power | 17.08 | 2.94 | 0 | 19 | 0 | 0 | 48 | 32 |
| 125 | random | 21.56 | 3.75 | 0 | 41 | 3 | 16 | 8 | 1 |
| 150 | team | 19.96 | 3.25 | 0 | 48 | 0 | 0 | 0 | 0 |
| 150 | chain | 20.54 | 3.4 | 0 | 48 | 7 | 41 | 0 | 0 |
| 150 | power | 19.62 | 3.46 | 0 | 48 | 0 | 0 | 48 | 48 |
| 150 | random | 25.85 | 4.58 | 0 | 47 | 15 | 24 | 12 | 7 |
| 200 | team | 26.98 | 4.88 | 0 | 48 | 0 | 12 | 0 | 0 |
| 200 | chain | 27.04 | 4.88 | 0 | 48 | 48 | 0 | 0 | 0 |
| 200 | power | 25.56 | 4.77 | 0 | 48 | 0 | 0 | 48 | 48 |
| 200 | random | 33.46 | 6.21 | 0 | 50 | 32 | 15 | 22 | 16 |

Increasing HP alone moved several mechanics at once. At 150%, chain produced seven awakenings and ended at 20 Harmony in the other 41 fights. Power lost a turn to sleep in all 48. Even at twice HP, team never awakened. Do not use an HP multiplier as a universal fix. At level 8 on normal Voltara, only nine of 48 team runs used a release. Forcing Cataclysm or Discharge when available averaged 17.10 commands for either choice, Meditation 17.29. No KOs occurred in those three samples.

## F · Ten approaches across the same route

All begin with starter gear, automatic reference node choices, standard stock and no shops. Attack choices vary, including basic attacks only, a high-damage ability rotation, 90% or 20% healing triggers, no Night Wall, no items, frequent potions and random legal skills. Team shields before groups or magic and uses Lunch for low HP or impending sleep. Fast favors Flare over Lunch and intervenes later with Toss. These are reproducible heuristics. None is a claim of optimal play. Basic still honors mandatory releases. Random selects abilities, including unlocked finishers, with an independent deterministic stream. Commands are per journey started, including truncated losses.

| Style | Clears / 48 | Commands | KOs | Items | Wolf finishers | Rage 15+ fights | Sleep skips | Releases | Awakenings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| basic | 15 | 247.19 | 354 | 0 | 0 | 39 | 0 | 0 | 0 |
| power | 48 | 99.58 | 0 | 0 | 0 | 9 | 37 | 25 | 0 |
| early | 48 | 107.02 | 0 | 0 | 0 | 10 | 0 | 13 | 0 |
| late | 48 | 105.83 | 0 | 0 | 0 | 10 | 0 | 15 | 0 |
| noWall | 48 | 102.42 | 0 | 0 | 0 | 9 | 0 | 9 | 0 |
| noItems | 48 | 105.83 | 0 | 0 | 0 | 10 | 0 | 15 | 0 |
| spend | 48 | 115.52 | 0 | 396 | 8 | 1 | 0 | 50 | 0 |
| random | 48 | 132.98 | 0 | 0 | 22 | 26 | 8 | 76 | 3 |
| team | 48 | 105.83 | 0 | 0 | 0 | 10 | 0 | 15 | 0 |
| fast | 48 | 102.38 | 0 | 0 | 0 | 9 | 25 | 14 | 0 |

The basic-only party reached Vesper at level 6 in all 48 runs. Nineteen stopped there. Fourteen of the 29 remaining runs stopped at level 7 Voltara. In the separate boss screen, level 8 basic-only Voltara parties all won but accumulated 145 KOs across 48 fights. Level and random rolls differ between the two studies. All nine other route styles finished. The standard route provided no reason for the script to consume its emergency supplies.

## G · Follow-up comparisons

### Branches and supports

Voltara, power strategy, full HP, 48 seeds per row. Each hero column measures enemy HP removed per battle. Frustration and Appetite change one branch at a time. Mixed alternates first and second nodes. Burst takes Retaliation, Precision, Caado Mastery, Arcane Destruction and Beast Guardian. Alternative support order is Una, Pip, Oro, Nell, Vey. Speed uses Una, Pip, Oro, Vey, Tavi. The CSV includes Vesper and the team strategy as controls.

| Level | Variant | Commands | Lily damage | Keanu damage | Comas | Skips |
| --- | --- | --- | --- | --- | --- | --- |
| 7 | base | 16.77 | 462.02 | 385.0 | 48 | 27 |
| 7 | frustration | 17.21 | 422.5 | 385.0 | 48 | 32 |
| 7 | appetite | 17.58 | 489.06 | 289.29 | 48 | 29 |
| 7 | mixed | 16.77 | 443.21 | 305.0 | 48 | 15 |
| 7 | burst | 15.06 | 386.65 | 385.0 | 48 | 2 |
| 7 | alternative | 17.42 | 483.9 | 385.0 | 48 | 32 |
| 7 | speed | 16.79 | 463.19 | 385.0 | 48 | 16 |
| 10 | base | 14.17 | 500.75 | 475.75 | 48 | 0 |
| 10 | frustration | 15.1 | 389.06 | 484.1 | 48 | 4 |
| 10 | appetite | 15.35 | 533.56 | 320.25 | 48 | 1 |
| 10 | mixed | 14.65 | 444.65 | 344.1 | 48 | 0 |
| 10 | burst | 12.65 | 486.12 | 441.96 | 38 | 0 |
| 10 | alternative | 14.48 | 509.56 | 480.75 | 48 | 0 |
| 10 | speed | 14.31 | 500.4 | 464.85 | 46 | 0 |

At level 10 the base path averaged 14.17 commands. Frustration took 15.10 and Bottomless Appetite took 15.35. Personal damage moved more than party duration. Keep the earlier recovery and miss benefits in view before changing power.

### Defensive dependence

At level 10 against four-times-HP Voltara in the guard test, normal play, a reactive Wall at maximum Resolve and no Wall all finished without KOs. The reactive strategy averaged 52.62 commands versus 52.21 normally and 51.90 without Wall. This is one enemy, not evidence that barriers are redundant. The next fixture starts Wolf last at 35% HP against two Voltaras before round-two magic. Each cell counts wins in 32 starts with matched weapon and armor ranks.

| Level | Wolf action | Starter | Brass | Moonsteel | Starforged |
| --- | --- | --- | --- | --- | --- |
| 6 | Night Wall | 32 | 32 | 32 | 32 |
| 6 | Gate Crash | 0 | 0 | 32 | 32 |
| 10 | Night Wall | 32 | 32 | 32 | 32 |
| 10 | Gate Crash | 32 | 32 | 32 | 32 |

The endurance suite also tests omitting normal Banana Toss, allowing awakened healing. The reference 4× Voltara policy won without a KO even when Toss was disabled. Across that suite with seven loadouts and five behaviors, there were 66 KOs in 1,120 wins. Reuse the reduced-HP and absent-healer fixtures for emergency balance.

### Two downed heroes

Wolf and Suspense begin down against two Voltaras. Others enter at 35% and use starter weapons. Each cell measures wins in 32 starts. Team revives in roster order and heals the lowest HP percentage. Cover prioritizes Wolf for Lunch below 50%. Delay postpones revival in rounds one and two if anyone is below 45%. ReviveS brings Suspense back first. The team rows reproduce the earlier armor-only results, including KOs, items, damage and commands.

| Feathers | Plan | Starter | Brass | Moonsteel | Starforged |
| --- | --- | --- | --- | --- | --- |
| 1 | team | 0 | 13 | 14 | 0 |
| 1 | cover | 2 | 24 | 32 | 32 |
| 1 | delay | 0 | 0 | 0 | 0 |
| 1 | reviveS | 4 | 1 | 32 | 32 |
| 2 | team | 0 | 32 | 32 | 32 |
| 2 | cover | 0 | 32 | 32 | 32 |
| 2 | delay | 0 | 0 | 0 | 0 |
| 2 | reviveS | 0 | 32 | 32 | 32 |

With Starforged armor and one Feather, changing only Lunch priority turned zero wins into 32. Reviving Suspense first also won all 32. Keep current armor scaling. The earlier reversal is sensitive to targeting.

## H · Phase 4E.4 priorities

No critical defect, hard progression blocker or unavoidable loss in the ordinary route was confirmed. Priority below is the order for further testing. No tuning is included in this release.

| Priority and subject | Evidence | Proposed next comparison | Risk and required regression |
| --- | --- | --- | --- |
| High · late boss pacing | Level 10 Voltara averaged 2.44 enemy attacks. Team used no releases or awakenings in 48 fights. Chain also had zero awakenings. | Test smaller, boss-specific HP steps alongside a separate gauge-timing experiment. Start with Voltara, leave ordinary packs alone. | More HP can compound sleep and KO pressure. Rerun levels 6–10, basic, random, chain and power, all gear ranks, no items, Vesper rewind and forced releases. |
| High · progression and core move access | Level 1 team won all 608 starter trials. Basic-only finished 15 of 48 journeys. | Compare actual player turns and review how the existing guide explains abilities before making enemies stronger. | Forced tutorials or gating would add friction. Check early bosses, default skills, missed attacks and low-level journeys. |
| Moderate · Lily and Keanu | Frustration and Appetite each cost about one party command at level 10 in the power screen. Earlier isolated damage gaps were larger. | Compare additional seeds and equal SP at levels 7–10. Test one passive at a time only if the gap persists across roles. | Preserve Rage recovery, critical limits, meal utility and sleep. Rerun individual and party tests. |
| Moderate · armor and healing choice | Cover changed Starforged one-Feather recovery from 0/32 to 32/32. Missing Wall cost all level 6 starter double-boss trials. | Keep armor values and use both targeting policies for future stress tests. Review warning clarity before repeat magic. | A blanket defensive buff could trivialize normal fights. Retest cooldown overlap, death resets, revive order and item counts. |
| Moderate · shop value and supplies | Zero consumables needed across 448 shopping runs. Explorer earned 1,080 extra gold. Brass remains inexpensive. | Test longer routes, more varied exploration and returns to town before adjusting prices. | Higher prices could punish casual players. Verify purchases, loot, first seal bonus, quests, repeated fights and defeat refunds. |
| Low · release, support and ward rules | Vesper’s rewind responded to Burn. Alternative support orders remained viable. Reactive Wall did not reduce commands on the single long boss. | Retain current rules while pacing is evaluated. | Check Discharge preservation, protection overlap, independent supports, cooldowns and 20-point caps after any timing change. |

### Previous evidence carried forward

- [4E.1 baseline](BASELINE.md) and the individual studies for [Wolf](WOLF.md), [Lily](LILY.md), [Keanu](KEANU.md), [Ermagerd](ERMAGERD.md) and [Suspense](SUSPENSE.md) establish starting values and isolated mechanics.
- [Party protection](DEFENSE.md) and [recovery](RECOVERY.md) identify staggered wards, immediate healing and depleted-stock risks. [Offense](OFFENSE.md) shows why enemy actions and capped damage matter alongside command count.
- [Shared vulnerabilities](VULNERABILITY.md) and [customization](BUILDS.md) supply the low-HP, missed-barrier and armor controls. The current study changes healing priority to isolate an apparent equipment reversal.

### Measurement details

Outcomes are totals per row. Divide by trials for means. Step counts include only journeys reaching that step. Lv is initial level, startLevel and endLevel are summed step levels. Rank is the initial kit, not later purchases. Interpreting the CSV requires both plan and test. Ready fields count full gauges before cleanup. Barrier absorption and HP losses are separate. Damage excludes overkill. Resource costs are recorded even on defeat. The series, behavior and shopping suites use story wins at steps 3, 5 and 9 and first-time seals at steps 6 and 10. GearRoute isolates combat as wild encounters without the seal premiums. Single fights are fresh snapshots. Simulations key rolls to trial, step, enemy IDs, round, actor and roll index. Repeated conditions can produce identical outcomes.

