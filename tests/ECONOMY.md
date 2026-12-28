# 4E.4E · Equipment and supplies

[Full results](economy-balance.csv) · [Replay instructions](README.md)

## Release

Keep Brass at 55 gold, Moonsteel at 155 and Starforged at 320. Keep rewards, drop rates and supply prices. Show remaining gold or the shortfall when shopping. Show the HP each target would actually gain before spending an item. Reject invalid item indices, wrong-town purchases and invalid gear selections before changing inventory or gold. Dawn Feather is the in-game revival item.

## Comparison

The 39,168 battles include 38,400 journey encounters and 768 emergency trials. Use 32 seeds, starter equipment, 85 gold and the starting bag. The ten-fight route includes the two seals and both new area rotations via selected fights. It does not randomize travel. Each shopping plan uses coordinated, no-wall, frequent-item and late-recovery strategies. The shop visits use each town's available equipment. The saved plan waits for Meridian. The explorer also completes the herb and hunt quests, retrieves the ferry cache and opens eight chests.

The lower-price experiment uses 55/135/280. The credit experiment deducts half the current item's list price rounded down. This models price only. No inventory surrender or resale is implemented. All alternative prices run in the test VM.

### Coordinated results with current prices

| Purchase plan | Brass / Moonsteel / Starforged slots at final fight | Gold after final fight | Mean party commands across route |
| --- | --- | ---: | ---: |
| No shops | 0 / 0 / 0 | 848 | 126.84 |
| Save for Meridian | 2 / 1 / 1 | 263 | 125.22 |
| Weapons first | 5 / 2 / 0 | 263 | 122.06 |
| Armor first | 5 / 2 / 0 | 263 | 125.06 |
| Balanced | 10 / 0 / 0 | 298 | 123.09 |
| Focus on early roster slots | 3 / 2 / 0 | 263 | 124.44 |
| Explorer | 3 / 7 / 0 | 293 | 120.00 |

Saving still bought one Starforged piece under lower prices. Balanced purchases were identical under all three schemes. The explorer gained one Moonsteel upgrade with either alternative, saving 0.375 commands on average. These sample strategies provide little reason for a general price cut.

Exploration adds 1,080 gold beyond battle rewards, including 145 from two quests, 50 from the ferry and 885 from chests. Each new seal adds 25 gold once. The three story bosses grant 42, 71 and 120 gold. Compare ending balances only after accounting for purchases and whether optional rewards were collected.

### Supplies

Across 32 balanced coordinated journeys, enemies dropped 72 Potions, 50 High Potions and 15 Dawn Feathers. These parties used none. Frequent item use consumed 199 Potions and 78 High Potions across 32 runs. The policies represent different spending choices, not player usage predictions.

The emergency tests use Voltara with the party at 21% HP rounded up and no starting barrier. In down trials Keanu and Suspense start fallen. In locked trials Field Lunch and Banana Toss start with one turn of cooldown. At level 6 with both healers down the initial mixed bag won 32/32 versus 0/32 empty. With both moves cooling down, four Potions won 32/32 versus 23/32 empty. Keep the starting safety margin.

CSV columns use item indices 0, 1 and 2 for Potion, High Potion and Dawn Feather. Buy, drop and use totals are per row. Use counts attempts spent in battle, including on defeat where the original inventory is restored. Tier columns count equipped slots at battle entry summed across trials. Plan labels aggressive and defensive prioritize weapons and armor respectively. Emergency trials are artificial stress cases.
