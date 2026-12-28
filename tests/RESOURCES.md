# 4E.4B · When do full gauges matter?

[Matched battles](resource-balance.csv) · [Journey replay](journey-4e4b.csv) · [Commands](README.md)

## Release decision

Silk Veil gives Lily **5 extra Rage on her first miss**, up from 3. The bonus applies to basic attacks and dances once per battle. A revival cannot renew it. The 20 cap, accuracy, cooldowns, damage scaling and all other skills stay the same. The skill description, forecasts, guide and combat use the revised amount. No new art, save fields or player-side telemetry.

In 672 paired Frustration battles per version using skills, full Rage was followed by a Lily action 113 times before and 143 after. Her effective damage rose from 444,979 to 447,730 (+0.62%). Both runs had 672 wins and 32 party KOs. These are the 14 non-basic Frustration rows per main plan, including the lower-level stress cases. The passive already helps before the cap. A full-Rage turn can still miss.

## Comparison

Each main plan has 1,248 battles with identical starting conditions and matched random draws. All won. Counts include repeated activations. The extra diagnostic rows at the end of the CSV are outside this comparison.

| Plan | Rule tested | Observation |
| --- | --- | --- |
| prior | 4E.4A | 185 full-Rage actions counted once per cap, 873 Wolf finishers, 1,062 releases, 401 Awakenings |
| wolf | +1 for shielding at least two allies, within six per phase | 874 finishers. The coordinated level 9 Vesper case still left Wolf without a turn after filling in 47/48 battles. A lethal ally save already earns six. |
| dance | +1 if the first miss is a dance | 210 full-Rage opportunities |
| basic | +1 per basic miss | 191 opportunities |
| frustration | Shipped Silk Veil | 215 opportunities, 189 KOs versus 190 before |
| mid | +2 percentage points of Attack at 5–14 Rage | 185 opportunities, less total Lily damage than the Silk Veil adjustment |
| arc | +1 once per enemy phase with Burn and Blight ticking together | 1,109 releases, but caps immediately stranded by victory rose from 208 to 243. Avoid forcing extra releases. |
| rescue / critical | +1 for a normal Banana Toss restoring HP at or below 35% / 20% | 50 / 9 credited points, no extra Awakening |
| repeat | Refund two points on a repeated emergency Toss, retaining the chain reset | No extra Awakening |
| ward | +1 once per Roar reducing magic damage to at least two recipients | 417 Awakenings, same KOs, one fewer intact win |
| combined | Silk Veil, rescue and ward | 418 Awakenings, 189 KOs, one fewer intact win than Silk Veil alone |

Keep the four-form sequence meaningful. At level 10 with Precision against Voltara, deliberate rotations produced 45 Awakenings in 48 trials versus zero for routine coordinated play. The ward bonus merits another look if players struggle with that rotation. It adds a conditional credit and bookkeeping to every cast for a small gain here.

## Other diagnostics

- With Oro, Caado Mastery and Field Lunch management, Keanu skipped no turns in 48 standard Voltara battles. The power policy skipped 48 and had 49 rested turns with 47 unused at victory. Bottomless Appetite had 63 rested turns and 33 unused with that policy. The Tavi swap and quadruple-HP cases are included. No Hunger change.
- In the release comparison, the prior rules produced 163 Cataclysms. No direct recoil KO or KO before the next Ermagerd action occurred. Recoil is limited to current HP minus one. In 48 Vesper fights without Burn, 4,800 HP rewound versus zero for each Burn-enabled release policy. Preserve the counterplay.
- The 45,808-battle journey changed only 26 of 1,096 rows, all Frustration or mixed builds. Win and KO totals matched in every row. The 30,576-battle HP sweep reproduced the previous CSV exactly.
- Next, compare branches under matched levels, gear, supports and action policies. Separate direct damage from survival, healing, barrier absorption and actions lost to sleep. At level 10 against Voltara, the coordinated starter party recorded 40,229 versus 33,558 Lily damage and 25,525 versus 16,671 Keanu damage across 48 battles per branch. Fight lengths differ, so compare output per action and party outcomes before changing talents.

## Reading the study

Run `node tests/balance.cjs --resource`. The VM uses the actual journey commands and reward checks with starter equipment and empty bags. Main rows use Vesper and Voltara at levels 9 and 10 respectively, two Lily paths and five policies, plus Voltara stress cases at levels 4 and 7. Each row totals 48 seeds. Extra rows cover release choices, double Voltara, Hunger policies, and earlier bosses. These are simulated choices, not estimates of player behavior.

Full counts transitions to 20. Divide Round, Actions, Enemies and HP by Full for means at the instant of the gain. Some on-hit gains precede the simultaneous damage deduction. Next records the first legal command at cap. Used counts spending, Lily's first passive opportunity or Keanu waking after automatic sleep. Held means a command was available but the gauge remained full at battle end. Victory and Lost mean the fight ended before a command, and KO records a reset while down. These categories describe observable outcomes, not intent. Sleeps counts actual skipped turns. Rage damage is all damage while charged, not the incremental bonus. Damage excludes overkill, healing excludes overheal and shields count accepted barrier, not later absorption. Ward prevention compares incoming damage with and without Roar up to its first qualifying strike, limited by HP plus barrier. After-blast KOs measure timing, not causality.
