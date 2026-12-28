# Phase 4E.3E · Party builds, equipment and supports

Build 4D.5 · [Full results](builds-balance.csv) · [Test code](builds-balance.js) · [Reproduce](README.md#party-builds-equipment-and-support-combinations)

The offline study covers 48,996 battles in 4,212 configurations. It screens skills and companions separately, then checks selected combinations with fresh seeds. No player stats, prices or saves changed.

**Keep the current balance through the encounter review.** Mixed builds remained competitive. The fastest path had 68 KOs across 60 fights versus 12 for the survival-first leader, for a gain of just 0.27 commands per fight. Recovery changed materially with armor, companions and the number of available revivals.

## How to read the comparisons

All codes use Wolf, Lily, Keanu, Ermagerd and Suspense in party order. In a build code, 0 means the first branch, 1 the second and 2 alternating first then second across tiers. Each hero buys one node per available tier, spending 3, 9 or 22 SP at levels 3, 6 or 10. Equal spending leaves unused points. Mixed builds represent one alternating pattern.

| Hero | 0 | 1 |
| --- | --- | --- |
| Wolf | Bastion | Retaliation |
| Lily | Precision | Frustration |
| Keanu | Caado Mastery | Bottomless Appetite |
| Ermagerd | Arcane Destruction | Forbidden Knowledge |
| Suspense | Wild Healer | Beast Guardian |

The reference uses b00010, starter gear, s01234 and empty bags. Support digits 0–5 mean Nell, Pip, Oro, Vey, Una and Tavi. Each pair of gear digits gives shield or weapon rank followed by armor rank. Inventory digits give Potions, High Potions and Dawn Feathers.

Mixed is Brasshorn, Coalheart and Vesperling. Long is Voltara at four times HP. Heavy is two Voltaras, normally starting the party at 35% HP. The first two start at full HP. These constructed encounters isolate different pressures. Default level is 10. In Wall and Miss, Wolf takes the last turn before round-two magic with no initial barriers, choosing Night Wall or Gate Crash. Subsequent actions follow the same weakest-target strategy. It prioritizes available revivals unless a release is mandatory, provides healing and barriers, and tries to avoid sleep.

Matched seeds use the same enemy, round, hero and random draw index. Runs begin at seed 5100, validation at 6100 and recovery at 7100. Repeated states can yield identical outcomes. Results describe these strategies, not player win probabilities. Counts include defeats. Compare survival before speed, since a defeat can end early. Clean wins mean victory without a **new** KO.

## 1 · Skill paths

All 243 paths face five tests with 12 seeds each. Grouping by the number of mixed heroes avoids giving bigger groups credit for more wins. The two last columns compare the barrier decision in identical heavy openings.

| Mixed heroes | Paths | Wins | Clean wins | Mixed commands | Long commands | Wall KOs per fight | Miss KOs per fight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 32 | 100.0% | 67.5% | 15.06 | 52.79 | 0.38 | 1.95 |
| 1 | 80 | 100.0% | 70.4% | 15.07 | 53.0 | 0.26 | 1.64 |
| 2 | 80 | 100.0% | 72.3% | 15.08 | 53.17 | 0.16 | 1.42 |
| 3 | 40 | 100.0% | 73.7% | 15.06 | 53.27 | 0.07 | 1.25 |
| 4 | 10 | 100.0% | 75.7% | 15.06 | 53.46 | 0.02 | 1.1 |
| 5 | 1 | 100.0% | 80.0% | 15.0 | 53.5 | 0.0 | 1.0 |

| Policy | Build | Wins / 60 | New KOs | Commands per fight | Effective damage per command | HP healed per fight | Barrier absorbed per fight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Reference | b00010 | 60 | 12 | 32.17 | 113.72 | 989.18 | 621.1 |
| Mixed | b22222 | 60 | 12 | 32.83 | 111.41 | 949.55 | 633.03 |
| Survival first | b20000 | 60 | 12 | 30.18 | 121.19 | 870.68 | 615.45 |
| Speed after wins | b10001 | 60 | 68 | 29.92 | 122.27 | 920.3 | 329.35 |

## 2 · Equipment progression

Ranks 0–3 are starter, Brass, Moonsteel and Starforged. Reference shopping zones for levels 3, 6 and 10 are 0, 2 and 3 with local rank ceilings 1, 2 and 3. These are study assumptions. Rank availability follows location. Rows above the ceiling isolate scaling and do not imply local availability. All ten slots use the same rank in this table. The CSV also covers weapons only, armor only and both slots on Wolf and Lily alone. Each lineup uses 24 seeds.

| Level | Rank | Direct gold | Wins / 72 | Clean wins | Mixed commands | Long commands | Heavy wins / 24 | Heavy KOs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | 0 | 0 | 72 | 48 | 21.88 | 91.5 | 24 | 65 |
| 3 | 1 | 550 | 72 | 48 | 21.0 | 85.46 | 24 | 44 |
| 3 | 2 | 1550 | 72 | 48 | 19.62 | 78.17 | 24 | 26 |
| 3 | 3 | 3200 | 72 | 48 | 18.71 | 73.54 | 24 | 24 |
| 6 | 0 | 0 | 72 | 48 | 18.46 | 69.33 | 24 | 24 |
| 6 | 1 | 550 | 72 | 48 | 17.79 | 64.92 | 24 | 24 |
| 6 | 2 | 1550 | 72 | 72 | 17.25 | 61.21 | 24 | 0 |
| 6 | 3 | 3200 | 72 | 72 | 16.58 | 58.83 | 24 | 0 |
| 10 | 0 | 0 | 72 | 72 | 15.0 | 51.62 | 24 | 0 |
| 10 | 1 | 550 | 72 | 72 | 14.46 | 49.12 | 24 | 0 |
| 10 | 2 | 1550 | 72 | 72 | 14.12 | 47.17 | 24 | 0 |
| 10 | 3 | 3200 | 72 | 72 | 13.46 | 45.21 | 24 | 0 |

Equipment checks remove and restore each slot before battle. Armor contributes 22 HP per rank. Standard weapons add 5 Attack and Magic Attack per rank. Wolf’s shield adds 4 Attack per rank and has its own defensive stats. The runner checks Ermagerd’s base Magic Attack separately from the live Instability multiplier.

## 3 · Companion allocation

All 720 assignments use five different companions. Each gets eight seeds on long and eight on heavy with b00010. Each omission group contains 120 assignments. Removing one support necessarily changes the distribution of other assignments. The results include changes to initiative. Tavi’s extra loot chance has no cash value in this comparison because the VM suppresses loot.

| Omitted | Long commands | Heavy wins / 960 | Heavy clean wins | Heavy KOs per fight | Heavy HP healed per fight |
| --- | --- | --- | --- | --- | --- |
| Nell | 56.38 | 960 | 960 | 0.0 | 1425.61 |
| Pip | 57.03 | 960 | 960 | 0.0 | 1452.5 |
| Oro | 56.82 | 960 | 960 | 0.0 | 1442.03 |
| Vey | 56.92 | 960 | 960 | 0.0 | 1449.75 |
| Una | 56.55 | 960 | 960 | 0.0 | 1440.19 |
| Tavi | 56.61 | 960 | 960 | 0.0 | 1448.58 |

| Selection | Support order | Wins / 16 | KOs | Commands per fight |
| --- | --- | --- | --- | --- |
| Default | Nell, Pip, Oro, Vey, Una | 16 | 0 | 41.5 |
| Survival first | Una, Pip, Oro, Vey, Tavi | 16 | 0 | 40.38 |
| Speed after wins | Una, Pip, Oro, Vey, Tavi | 16 | 0 | 40.38 |

All 720 assignments cleared both screens without a KO. These are speed comparisons. In the tougher check below, Wolf and Suspense start down against two Voltaras with two Feathers. Keep b00010 fixed while changing supports, then s01234 fixed while changing paths. Eight seeds per configuration, starter equipment. Immediate revival uses roster order.

| Changed | Configurations | Any wins | Won all eight | Total wins | Trials |
| --- | --- | --- | --- | --- | --- |
| support | 720 | 420 | 233 | 2815 | 5760 |
| tree | 243 | 27 | 24 | 213 | 1944 |

All 27 paths with any wins paired Bastion with Bottomless Appetite. The other three heroes could use any tested branch pattern. This pattern is specific to default companions, starter gear and two Feathers. Changing companions alone let 420 assignments win at least once even with Caado Mastery. One example that won eight of eight was s41203 (Una, Pip, Oro, Nell, Vey). Those heroes start at reduced HP, so rerun this setup with normal encounter entry and alternative revival order before treating any pairing as essential.

## 4 · Skill, equipment and companion interactions

Change one hero’s path and assign one of three relevant companions. If occupied, that companion’s previous owner gets the hero’s original companion. Test no equipment, only a rank-three weapon or shield, and only rank-three armor on that hero. Others retain reference gear. Each option faces 16 matched seeds per enemy. The table shows one fastest long-fight result per branch and the same configuration’s heavy performance. Ties follow test order. Pairing effects also reflect the companion removed elsewhere.

| Hero | Branch | Support on hero | Slot | Long commands | Hero damage per long fight | Heavy wins / 16 | Heavy KOs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Wolf | 0 | Nell | Shield | 49.69 | 1228.12 | 16 | 0 |
| Wolf | 1 | Nell | Shield | 47.94 | 1426.0 | 16 | 0 |
| Lily | 0 | Pip | Weapon | 49.44 | 1994.25 | 16 | 0 |
| Lily | 1 | Pip | Weapon | 53.12 | 1673.69 | 16 | 0 |
| Keanu | 0 | Oro | Weapon | 49.69 | 1196.06 | 16 | 0 |
| Keanu | 1 | Una | Weapon | 53.62 | 725.0 | 16 | 0 |
| Ermagerd | 0 | Vey | Weapon | 50.12 | 2241.88 | 16 | 0 |
| Ermagerd | 1 | Vey | Weapon | 48.94 | 2352.31 | 16 | 0 |
| Suspense | 0 | Una | Weapon | 49.69 | 681.88 | 16 | 0 |
| Suspense | 1 | Una | Weapon | 48.5 | 874.31 | 16 | 0 |

Pip’s extra ability accuracy matters for Lily. Oro also reduces Keanu’s Hunger. Vey boosts offensive spells, including lingering damage. Nell adds HP, Una regenerates HP and Tavi changes agility, luck and finishing-blow loot chance. The runner checks spell scaling, critical and loot caps. It does not assume the game has critical-specific gear or a companion that directly increases counterattack damage.

## 5 · Recovery redundancy

Heavy at 35%, 32 trials per cell, no stock except where marked. The columns show victories. The initial order for a double KO revives Wolf first. Mixed is b22222, opposite b11101, armor is maximum armor only, all is maximum gear, swap exchanges Nell and Una, and finalist uses the survival-first path and support selections with maximum gear.

| Setup | Wolf down | Suspense down | Both down | Both down, 2 Feathers | Asleep | Healing locked | Stacked | Night Wall | Missed Wall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| base | 32 | 0 | 0 | 0 | 32 | 32 | 32 | 32 | 32 |
| mixed | 32 | 1 | 0 | 0 | 32 | 32 | 32 | 32 | 32 |
| opposite | 32 | 0 | 0 | 0 | 32 | 32 | 32 | 32 | 32 |
| armor | 32 | 32 | 0 | 32 | 32 | 32 | 32 | 32 | 32 |
| all | 32 | 32 | 0 | 32 | 32 | 32 | 32 | 32 | 32 |
| swap | 32 | 0 | 0 | 20 | 32 | 32 | 32 | 32 | 32 |
| finalist | 32 | 32 | 0 | 32 | 32 | 32 | 32 | 32 | 32 |

Sleep skips Keanu. Locked starts Field Lunch and Banana Toss on cooldown. Stacked adds sleep, unavailable Night Wall and an overloaded Ermagerd at 9 HP, with others at 18%. Wins hide differences in KO burden. With no initial KOs, skipping Night Wall added 32 KOs in 32 starter reference fights. Full armor eliminated those additional KOs.

### Isolating armor and Feather stock

All five heroes receive the same armor rank, starter weapons and default supports. Each cell shows victories out of 32. Prices cover armor alone.

| Armor | Gold | Suspense down, 0 | 1 Feather | 2 Feathers | Both down, 0 | 1 Feather | 2 Feathers |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Plain | 0 | 0 | 32 | 32 | 0 | 0 | 0 |
| Brass | 275 | 0 | 32 | 32 | 0 | 13 | 32 |
| Moonsteel | 775 | 32 | 32 | 32 | 0 | 14 | 32 |
| Starforged | 1600 | 32 | 32 | 32 | 0 | 0 | 32 |

With two Feathers, Brass was the lowest uniform rank tested that won all 32 double-KO trials. Without Feathers, none won. With a single Feather the result reversed at Starforged. A replay of seed 7100 showed why the healing policy matters. Moonsteel left Ermagerd down entering round three. Keanu healed Wolf, who survived. Starforged kept Ermagerd at 9 HP, so the lowest-percentage rule sent Field Lunch to her. Wolf fell that round. This example explains one divergent trial. Compare alternative targeting across all seeds before attributing losses to gear.

## 6 · Gold efficiency

Budgets are test caps of 275, 550 and 1,100 gold. Purchases begin from starter gear, buy ranks directly and can use previously visited merchants. Rank 1, 2 and 3 cost 55, 155 and 320 per slot. Reserve buys a Feather, High Potion and two Potions for 120 at the Apothecary before core upgrades. The optional late-game Provisioner discount is excluded. The inventory resets each fight. These are independent loadouts, not a campaign ledger.

Weapon and armor buy the best affordable rank for each slot in party order, starting with the selected category. Even divides remaining funds over remaining slots, with a Brass minimum when affordable. Lily prioritizes her two slots. Core prioritizes Wolf and Suspense. Cheap buys Brass once per slot in roster order. The last two columns give wins against two Voltaras. Each strategy has 32 seeds per scenario across mixed, long, heavy, missed Wall and fallen Suspense.

| Level | Plan | Gold paid | Gold left | Wins / 160 | Clean wins | Long commands | Item gold used per fight | Missed Wall / 32 | Suspense down / 32 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | weapon | 275 | 0 | 79 | 64 | 85.5 | 0.0 | 0 | 0 |
| 3 | armor | 275 | 0 | 96 | 64 | 91.41 | 0.0 | 0 | 0 |
| 3 | even | 275 | 0 | 79 | 64 | 85.5 | 0.0 | 0 | 0 |
| 3 | lily | 275 | 0 | 96 | 64 | 86.59 | 0.0 | 0 | 0 |
| 3 | core | 275 | 0 | 96 | 64 | 89.16 | 0.0 | 0 | 0 |
| 3 | reserve | 230 | 45 | 96 | 64 | 93.41 | 66.0 | 0 | 0 |
| 3 | cheap | 275 | 0 | 96 | 64 | 88.38 | 0.0 | 0 | 0 |
| 6 | weapon | 520 | 30 | 96 | 96 | 63.97 | 0.0 | 0 | 0 |
| 6 | armor | 520 | 30 | 96 | 96 | 68.66 | 0.0 | 0 | 0 |
| 6 | even | 550 | 0 | 96 | 64 | 65.22 | 0.0 | 0 | 0 |
| 6 | lily | 520 | 30 | 96 | 96 | 66.5 | 0.0 | 0 | 0 |
| 6 | core | 520 | 30 | 96 | 96 | 66.5 | 0.0 | 0 | 0 |
| 6 | reserve | 540 | 10 | 114 | 96 | 67.12 | 55.38 | 0 | 18 |
| 6 | cheap | 550 | 0 | 96 | 64 | 65.22 | 0.0 | 0 | 0 |
| 10 | weapon | 1070 | 30 | 160 | 97 | 47.78 | 0.0 | 32 | 32 |
| 10 | armor | 1070 | 30 | 160 | 137 | 52.09 | 0.0 | 32 | 32 |
| 10 | even | 1050 | 50 | 160 | 160 | 49.62 | 0.0 | 32 | 32 |
| 10 | lily | 1070 | 30 | 160 | 160 | 48.66 | 0.0 | 32 | 32 |
| 10 | core | 1070 | 30 | 160 | 160 | 50.34 | 0.0 | 32 | 32 |
| 10 | reserve | 1080 | 20 | 160 | 128 | 50.72 | 36.0 | 32 | 32 |
| 10 | cheap | 550 | 550 | 160 | 160 | 49.66 | 0.0 | 32 | 32 |

At level 6, reserving stock won 114 of 160 compared with 96 for each pure gear strategy. At level 10, all seven won every trial. Brass across all slots cost 550 and produced 160 victories without a new KO. That does not settle the value of upgrades over multiple encounters or with different starting gold. At level 3 even and weapon buy identical kits. At level 6 even and cheap coincide.

## 7 · Do the same combinations lead everywhere?

Rank separately by wins, fewer KOs, then fewer commands, and by wins, fewer commands, then fewer KOs. Select up to three leaders from each ordering, breaking exact ties by code. Cross their union with the reference and the fully mixed path. Keep starter gear. The crisis follow-up stays outside selection. Each pairing receives 32 fresh seeds per encounter.

| Encounter | Build | Supports | Wins / 32 | New KOs | Commands | Effective HP per command | Meals | Tosses | Releases |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mixed | b20002 | s41235 | 32 | 0 | 13.66 | 101.78 | 0.72 | 0.0 | 0.0 |
| mixed | b20002 | s01235 | 32 | 0 | 13.66 | 101.78 | 0.72 | 0.0 | 0.0 |
| long | b10001 | s01234 | 32 | 0 | 49.28 | 137.17 | 4.06 | 0.0 | 2.0 |
| heavy | b00010 | s41235 | 32 | 0 | 30.59 | 110.48 | 2.12 | 2.0 | 1.0 |

The 28 finalists have different leaders in all three encounters. Retaliation and specialist offense led the endurance fight, while a mixed Wolf and Suspense led the short group. The reference skill path led heavy with a different support order. No tested pairing led every encounter. This is a staged search and cannot rule out a stronger untested combination.

For 4E.3F, carry the reference, mixed, fast and economical parties through actual encounter sequences. Track resources between fights, then check two-hero losses separately. Keep numerical tuning for 4E.4.

## CSV conventions

Configuration, price and seed fields are inputs per row. Other outcomes are sums. Divide by trials for means. Damage is enemy HP removed, capped per hit. Hero totals include counters and ongoing effects. Absorbed is barrier HP consumed. Healed excludes excess. ItemCost values used items at Apothecary prices. LootPoints sums displayed drop chances on kills, not realized money. Lunch, toss and roar count normal uses, primal counts awakenings and releases counts forced Arcane choices. EndHP is recorded before battle cleanup. GearCost excludes supplies. Paid includes the specified starting stock even for recovery fixtures that have no shopping budget. ShopMax is the test zone’s ceiling.

