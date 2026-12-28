# Ermagerd · Phase 4E.2D

Build 4D.5 · [Measurements](ermagerd-balance.csv) · [Reproduction](README.md#ermagerd-instability-releases-and-effect-timing)

**Keep the current release rules.** In extended fights Arcane Destruction clears fastest with Cataclysm and Forbidden Knowledge with Arcane Discharge among the fixed releases tested. On standard Voltara the two offensive choices take the same number of commands at level 10. Discharge avoids recoil. Overlap with party protection deserves another look in 4E.3.

**Correction to the planning notes.** Arcane Discharge adds a bonus based on active effects. It never consumes a round of Burn or Blight. The runner checks duration before the regular enemy countdown. Vesper checks for Burn before the countdown too.

## Level 10 releases

Full HP, starting gear, Vey and 12 paired seeds per row. Commands count the party. Damage is actual HP Ermagerd removed. HP left is the mean party share after battle. Pressure is three Coalhearts. Long is Voltara with four times the usual HP. All these rows had 12 wins. Each entry uses the same release whenever forced.

| Encounter | Tree | Release | Commands | Damage | Releases | Recoil | HP left |
| --- | --- | --- | --- | --- | --- | --- | --- |
| boss | destruction | blast | 16.42 | 622.00 | 0.42 | 22.08 | 94.75% |
| boss | destruction | shot | 16.42 | 622.00 | 0.42 | 0.00 | 96.20% |
| boss | destruction | meditate | 17.17 | 579.17 | 0.42 | 0.00 | 96.20% |
| boss | knowledge | blast | 16.67 | 602.58 | 0.67 | 36.00 | 93.87% |
| boss | knowledge | shot | 16.67 | 602.58 | 0.67 | 0.00 | 96.22% |
| boss | knowledge | meditate | 17.75 | 534.75 | 0.67 | 0.00 | 96.22% |
| pressure | destruction | blast | 24.75 | 814.50 | 1.00 | 53.00 | 92.04% |
| pressure | destruction | shot | 25.17 | 717.67 | 1.00 | 0.00 | 95.70% |
| pressure | destruction | meditate | 26.50 | 561.50 | 1.00 | 0.00 | 97.18% |
| pressure | knowledge | blast | 25.00 | 700.83 | 1.00 | 54.00 | 91.44% |
| pressure | knowledge | shot | 25.67 | 640.50 | 1.00 | 0.00 | 95.75% |
| pressure | knowledge | meditate | 26.58 | 512.83 | 1.00 | 0.00 | 96.90% |
| long | destruction | blast | 56.42 | 2734.92 | 2.92 | 154.58 | 89.51% |
| long | destruction | shot | 57.58 | 2569.42 | 3.00 | 0.00 | 92.28% |
| long | destruction | meditate | 64.25 | 2136.00 | 3.00 | 0.00 | 92.73% |
| long | knowledge | blast | 60.50 | 2498.58 | 3.00 | 162.00 | 87.87% |
| long | knowledge | shot | 56.25 | 2666.75 | 3.00 | 0.00 | 88.20% |
| long | knowledge | meditate | 63.50 | 2129.08 | 3.00 | 0.00 | 88.69% |

### Controlled first release

The level 10 short, pack and mixed fights ended before a release at full HP. To isolate scaling, another set starts on Ermagerd’s last command of round one at 20 Instability, half party HP and no active effects. Opening hit values exclude later ticks. Waste is the amount exceeding enemy HP. These are synthetic opening states.

| Encounter | Tree | Blast damage | Blast waste | Blast HP cost | Discharge damage | Meditation HP |
| --- | --- | --- | --- | --- | --- | --- |
| short | destruction | 162.00 | 90.00 | 53.00 | 162.00 | 39.00 |
| short | knowledge | 162.00 | 13.00 | 54.00 | 138.00 | 54.00 |
| pack | destruction | 249.00 | 507.00 | 53.00 | 83.00 | 39.00 |
| pack | knowledge | 249.00 | 276.00 | 54.00 | 83.00 | 54.00 |
| mixed | destruction | 473.00 | 31.00 | 53.00 | 168.00 | 39.00 |
| mixed | knowledge | 350.00 | 0.00 | 54.00 | 138.00 | 54.00 |
| boss | destruction | 252.00 | 0.00 | 53.00 | 168.00 | 39.00 |
| boss | knowledge | 175.00 | 0.00 | 54.00 | 138.00 | 54.00 |
| pressure | destruction | 756.00 | 0.00 | 53.00 | 168.00 | 39.00 |
| pressure | knowledge | 525.00 | 0.00 | 54.00 | 138.00 | 54.00 |

## Instability and effect duration

Extended Voltara at level 10 with full HP and Discharge. Each threshold shows average personal commands to first crossing among fights that reached it. Gains include only accepted Instability. Tick gain counts once per effect type per enemy phase. Overflow is discarded at 20. End is measured before cleanup.

| Tree | 5 | 10 | 15 | 20 | Ink gain | Star gain | Eclipse gain | Tick gain | Overflow | End |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| destruction | 1.00 | 2.00 | 3.00 | 3.00 | 12.67 | 16.00 | 21.00 | 11.50 | 8.00 | 1.17 |
| knowledge | 1.00 | 2.00 | 3.00 | 3.00 | 12.00 | 12.00 | 21.00 | 15.33 | 12.00 | 0.33 |
| mixed | 1.00 | 2.00 | 3.00 | 3.00 | 12.67 | 14.00 | 21.00 | 13.83 | 10.00 | 1.50 |
| empty | 1.00 | 2.00 | 3.00 | 3.00 | 16.00 | 16.00 | 22.75 | 13.17 | 8.00 | 7.92 |

| Tree | Stable turns | Charged | Unstable | Critical | Overloaded | Burn damage | Blight damage | Burn rounds left | Blight rounds left |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| destruction | 3.17 | 3.00 | 1.00 | 2.00 | 3.00 | 256.17 | 333.33 | 0.42 | 0.58 |
| knowledge | 3.00 | 3.00 | 1.00 | 2.00 | 3.00 | 374.33 | 490.67 | 0.83 | 1.83 |
| mixed | 3.17 | 3.00 | 1.00 | 2.00 | 3.00 | 306.67 | 400.67 | 1.25 | 0.58 |
| empty | 4.00 | 3.25 | 1.00 | 2.00 | 3.00 | 262.17 | 348.25 | 2.00 | 0.58 |

### Time to match Dark Star

Across the standard rotation matrix, compare a fresh application against an available noncritical Dark Star at the same starting Instability. Count the marginal first tick at the post-cast meter, assuming the enemy survives. The two-tick bucket also checks that the minimum second tick covers the remaining gap. These are damage forecasts and ignore the cost of waiting, later actions and the chance of an early kill.

| Effect | Immediately | One tick | Two ticks | Effective tick damage | Unused rounds on defeat |
| --- | --- | --- | --- | --- | --- |
| burn | 0 | 19905 | 1481 | 1312103 | 29905 |
| blight | 0 | 15429 | 0 | 1417565 | 14373 |

At unlock, the extra round of Burn changed the fastest fixed release from Cataclysm to Discharge in the half-health extended test. With and without the Blight extension, Discharge was fastest. This is sensitive to release timing and should be checked again with other party builds.

| Passive | State | Blast commands | Discharge commands | Meditation commands |
| --- | --- | --- | --- | --- |
| Lingering Embers | off | 82.12 | 83.00 | 91.19 |
| Lingering Embers | on | 82.12 | 80.12 | 89.75 |
| Endless Night | off | 79.06 | 75.94 | 84.81 |
| Endless Night | on | 78.12 | 73.50 | 82.81 |

## Vesper and the rewind window

Each policy pools both specialists at levels 1, 5 and 10, with 24 seeds each. Rewind opportunities depend on how long Vesper survives. Delayed Burn avoids Cinder Ink through round three. Blight first prioritizes Slow Eclipse before Cinder Ink. Refresh repeatedly casts Cinder Ink. All use Discharge.

| Opener | Rewinds blocked | Checks | HP restored | Party commands | Active Burn rounds replaced |
| --- | --- | --- | --- | --- | --- |
| standard | 103 | 103 | 0 | 16.65 | 0 |
| delay | 0 | 105 | 10500 | 18.35 | 0 |
| blightFirst | 99 | 99 | 0 | 16.61 | 0 |
| refresh | 113 | 113 | 0 | 18.53 | 889 |

A refresh resets duration. Replaced rounds do not stack, so this count does not represent a corresponding number of lost hits. No current tick is sacrificed by Discharge. To verify this in isolation, start round three at 1,100 Vesper HP, one round of each listed effect, and Discharge as the last command. Both branches retained every listed duration until the enemy phase. The bonus is a component of the hit, not additional damage on top of the displayed total.

| Effects at release | First rewind blocked | Destruction bonus | Knowledge bonus |
| --- | --- | --- | --- |
| none | 0/16 | 0.00 | 0.00 |
| burn | 16/16 | 30.00 | 53.00 |
| blight | 0/16 | 42.00 | 75.00 |
| burn+blight | 16/16 | 72.00 | 128.00 |

## Defense and forced choices

The first table covers the 11,520 rotation battles. Extra HP lost uses the same incoming packet with the Instability penalty temporarily removed, keeping HP, barrier and protections fixed. This measures the immediate cost, not an alternate battle. Healing includes all effective calls to the normal healing function on Ermagerd. Shield absorption includes the entire party’s barrier sources on him. Ward hits count magical hits during Roar or Sanctuary.

| Tree | Extra HP lost | KOs from penalty alone | KOs at 15+ | Effective healing | Shield absorbed | Ward hits | HP saved by Meditation defense |
| --- | --- | --- | --- | --- | --- | --- | --- |
| destruction | 1512 | 0 | 10 | 209433 | 136545 | 6093 | 833 |
| knowledge | 1609 | 0 | 44 | 204349 | 131158 | 6209 | 838 |
| mixed | 1631 | 0 | 44 | 203052 | 130096 | 6145 | 834 |
| empty | 1632 | 0 | 13 | 212848 | 144393 | 6420 | 837 |

Of 11,893 forced releases, 0 coincided with a fallen ally and available revival stock. In 161 cases a ready noncritical spell could have finished the target immediately when the chosen release did not. This depends on policy, particularly a commitment to Meditate. Other releases might still have secured a kill. It does not establish player intent.

### Emergency Meditation

At level 10, start Ermagerd at each integer HP from 1 through 64, immediately before Voltara’s round-two magic attack. Leave the other heroes at full health. Each release uses the same 64 states per branch. The HP range deliberately tests danger and is not a prediction of ordinary play.

| Tree | Immediate KOs with Discharge | Immediate KOs with Meditation | Fewer KOs | Revival items with Discharge | With Meditation |
| --- | --- | --- | --- | --- | --- |
| destruction | 44 | 3 | 41 | 44 | 3 |
| knowledge | 41 | 0 | 41 | 41 | 0 |

## Support swaps

Extended Voltara, half starting HP, level 10 and Discharge, 24 trials per cell. Changing an occupied support also changes the displaced teammate. Vey produced the quickest victories on both paths in this sample.

| Tree | Support | Damage | Commands | Magic HP lost | Party HP left |
| --- | --- | --- | --- | --- | --- |
| destruction | Nell | 2382.00 | 64.25 | 17.00 | 89.53% |
| destruction | Pip | 2534.21 | 68.92 | 24.00 | 94.62% |
| destruction | Oro | 2342.46 | 64.04 | 24.00 | 87.24% |
| destruction | Vey | 2644.00 | 62.04 | 22.00 | 87.98% |
| destruction | Una | 2443.67 | 63.38 | 24.00 | 88.84% |
| destruction | Tavi | 2398.21 | 65.38 | 24.00 | 88.65% |
| knowledge | Nell | 2485.46 | 62.62 | 0.00 | 89.64% |
| knowledge | Pip | 2621.54 | 67.25 | 20.00 | 91.38% |
| knowledge | Oro | 2440.12 | 62.38 | 20.00 | 88.75% |
| knowledge | Vey | 2754.58 | 60.25 | 19.00 | 87.92% |
| knowledge | Una | 2548.33 | 61.75 | 20.00 | 89.23% |
| knowledge | Tavi | 2512.79 | 64.00 | 20.00 | 88.36% |

## Masteries

Hold the first nine nodes fixed, then select either Apocalypse or Final Chapter. Each column reports average party commands over 32 full-health wins per setup. A lower number is faster.

| Path | Mastery | Long blast | Long shot | Group blast | Group shot |
| --- | --- | --- | --- | --- | --- |
| destruction | Apocalypse | 56.75 | 57.84 | 24.53 | 25.19 |
| destruction | Final Chapter | 57.50 | 57.41 | 24.88 | 25.19 |
| knowledge | Apocalypse | 59.59 | 57.59 | 24.69 | 25.53 |
| knowledge | Final Chapter | 60.44 | 56.44 | 24.91 | 25.53 |

## Passive value at unlock

Each specialist prefix is measured with and without its newest node. Each side pools 16 seeds per release policy including adaptive, with half HP against extended Voltara. Falling Star opens with Dark Star. Forbidden Text, Explosive Ink and Endless Night open with Eclipse. Negative command changes are faster. Defensive or situational effects may provide no direct damage in this sample.

| Passive | Level | SP | Damage Δ | Damage Δ per SP | Commands Δ | Magic loss Δ | Party HP Δ in points |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Arcane Initiate | 1 | 1 | 90.38 | 90.38 | -2.39 | -6.78 | 1.01 |
| Studious Mind | 1 | 1 | 0.00 | 0.00 | 0.00 | -10.97 | -0.22 |
| Burning Quill | 2 | 1 | 50.84 | 50.84 | -0.98 | -0.62 | -0.12 |
| Smoldering Pages | 2 | 1 | 65.75 | 65.75 | -1.53 | -0.41 | 2.02 |
| Unstable Formula | 3 | 1 | 19.36 | 19.36 | -0.14 | 0.00 | 0.31 |
| Forbidden Text | 3 | 1 | 89.72 | 89.72 | -1.88 | 0.00 | 0.78 |
| Falling Star | 4 | 2 | 90.81 | 45.41 | -2.75 | 0.00 | -0.44 |
| Reinforced Robes | 4 | 2 | 0.00 | 0.00 | 0.00 | 0.00 | 0.08 |
| Quick Casting | 5 | 2 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Lingering Embers | 5 | 2 | 110.02 | 55.01 | -1.80 | 0.00 | 0.26 |
| Explosive Ink | 6 | 2 | 41.02 | 20.51 | -0.86 | 0.00 | -1.28 |
| Endless Night | 6 | 2 | 128.03 | 64.02 | -1.95 | 0.00 | 0.89 |
| Grand Magus | 7 | 3 | 85.77 | 28.59 | -1.19 | 0.00 | 0.51 |
| Ancient Wisdom | 7 | 3 | 85.55 | 28.52 | -0.84 | -5.00 | 0.17 |
| Dangerous Experiment | 8 | 3 | 14.47 | 4.82 | -0.30 | 0.00 | -0.40 |
| Controlled Chaos | 8 | 3 | 2.27 | 0.76 | 0.06 | 0.25 | -1.35 |
| Uncontrolled Power | 9 | 3 | 21.78 | 7.26 | -0.48 | 0.00 | -0.32 |
| Tranquil Mind | 9 | 3 | 3.38 | 1.12 | -0.08 | 0.00 | 1.30 |
| Apocalypse | 10 | 4 | 20.59 | 5.15 | -0.19 | -0.23 | 0.15 |
| Final Chapter | 10 | 4 | 44.47 | 11.12 | -0.44 | 0.00 | -0.26 |

## Screening and reproducibility

Compare Destruction against Knowledge for the same policy, encounter and starting HP at levels 1, 3, 5, 7 and 10. Only use cells with all victories and a positive denominator. Flag relative differences exceeding 15% in the same direction at two or more levels. Review flags are descriptive. Results in very short fights are sensitive to initiative and overkill.

Only the three-Dewdrop pack crossed this screen. The repeated policy rows share opening commands and seeds. Check initiative and which hero gets the last hit in 4E.3 before attributing these differences to a skill.

| Enemy | Release | Starting HP % | Measure | Destruction | Levels |
| --- | --- | --- | --- | --- | --- |
| pack | blast | 100 | heroDamage | higher | 3, 7 |
| pack | blast | 50 | heroDamage | lower | 3, 5 |
| pack | blast | 50 | actions | lower | 3, 5 |
| pack | shot | 100 | heroDamage | higher | 3, 7 |
| pack | shot | 50 | heroDamage | lower | 3, 5 |
| pack | shot | 50 | actions | lower | 3, 5 |
| pack | meditate | 100 | heroDamage | higher | 3, 7 |
| pack | meditate | 50 | heroDamage | lower | 3, 5 |
| pack | meditate | 50 | actions | lower | 3, 5 |
| pack | adaptive | 100 | heroDamage | higher | 3, 7 |
| pack | adaptive | 50 | heroDamage | lower | 3, 5 |
| pack | adaptive | 50 | actions | lower | 3, 5 |

The [study](ermagerd-balance.js) measured 16,880 fights in 1,250 cells. All 121 defeats occurred in the three-Coalheart stress encounter. Controls and seeds repeat. These are scripted comparisons, not player win rates.

- The [baseline](BASELINE.md) party has starting equipment and unspent teammate trees. Use the same lowest-HP targeting and revival priority outside mandatory releases. Start at seed 800 per cell. The rotation matrix uses both branches, alternating starting right, and unspent. Mixed duplicates Knowledge at level 1. Starting HP is 100% or 50%. Short is a Kilnfox, pack is three Dewdrops, mixed is Coalheart and Vesperling and boss is Voltara. Long, pressure and preloaded states are synthetic.
- Priority is missing Burn, missing Blight if available, then Dark Star or Ink. Blast is Cataclysm and shot is Arcane Discharge. Adaptive uses Meditation below 33% HP, otherwise Cataclysm for groups or Discharge for one enemy. A release resets the meter before later ticks. Stage counts use command starts. Threshold counts exclude preloaded points.
- The CSV sums counters and values across trials. EndHpPct averages final party health. Support IDs follow the table above. Opening damage, waste, recoil and healing isolate the first preloaded release. Bonus columns sum Discharge bonus values by active effect count. Combined ticks apply Vey rounding once. For attribution Burn receives its standalone rounded damage first, Blight the remainder, with both capped at remaining HP. Refresh counts active rounds replaced, renewal counts casts that replace them and left counts future rounds on dead targets.
- The measurement VM checks release effects, damage totals, stage counts, Instability input and reset totals, and first rewind outcomes. Simulation skips rendering, audio, saves and rewards. No balance, story, player asset or save changes.

