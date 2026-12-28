# Suspense · Phase 4E.2E

Build 4D.5 · [Data](suspense-balance.csv) · [Reproduction](README.md#suspense-harmony-and-healing-comparisons)

**Keep the current Harmony rules for the party review.** Repeating a form restarts the chain and preserves accumulated points. An emergency Banana Toss can therefore postpone an awakening without taking Harmony away. Holding 20 keeps the Attack and healing bonuses. Awakening spends all 20 on the chosen effect.

The two masteries in the game are **Nature’s Bounty** and **King of the Jungle**. The latter improves Sanctuary’s barrier and physical protection. Its magical reduction stays at 50%.

## Reaching 20 versus getting a turn to use it

Each row pools 12 full-health trials per specialist at level 10, with Una, starting gear and unspent teammates. Reached means at least one crossing. Access requires another form decision at 20. A revival can take priority. Commands count the whole party. Attack uses only Briar Grip and holds at cap. The other three use Banquet at cap.

| Enemy | Policy | Reached / 24 | Access / 24 | Commands | Suspense damage | Effective healing | HP left |
| --- | --- | --- | --- | --- | --- | --- | --- |
| short | heal | 0 | 0 | 6.33 | 67.33 | 0.00 | 99.91% |
| short | chain | 0 | 0 | 6.92 | 0.00 | 0.00 | 99.90% |
| short | adaptive | 0 | 0 | 6.92 | 0.00 | 0.00 | 99.90% |
| short | attack | 0 | 0 | 6.17 | 75.00 | 0.00 | 99.91% |
| boss | heal | 0 | 0 | 17.38 | 145.25 | 84.79 | 94.80% |
| boss | chain | 18 | 0 | 18.08 | 48.50 | 77.50 | 97.03% |
| boss | adaptive | 18 | 0 | 18.08 | 48.50 | 77.50 | 97.03% |
| boss | attack | 0 | 0 | 16.67 | 231.75 | 0.00 | 90.79% |
| group | heal | 22 | 4 | 25.71 | 144.46 | 415.58 | 98.20% |
| group | chain | 24 | 24 | 27.62 | 71.67 | 242.75 | 97.33% |
| group | adaptive | 24 | 24 | 27.62 | 71.67 | 242.75 | 97.33% |
| group | attack | 0 | 0 | 25.62 | 343.58 | 4.00 | 79.02% |
| long | heal | 24 | 24 | 65.50 | 342.96 | 883.50 | 95.74% |
| long | chain | 24 | 24 | 65.79 | 197.96 | 771.50 | 92.87% |
| long | adaptive | 24 | 24 | 65.79 | 197.96 | 771.50 | 92.87% |
| long | attack | 24 | 24 | 65.21 | 1060.42 | 20.00 | 71.16% |

### First crossing and recovery

Same level and party with half starting HP against extended Voltara. Thresholds average Suspense commands among trials reaching each threshold. Recharge averages commands between spending 20 and next reaching 20 when the interval completes. Repeats count form-chain restarts per fight, including deliberate repetition. Overflow counts potential points above 20.

| Tree | Policy | 5 | 10 | 15 | 20 | Repeats | Emergency repeats | Overflow | Recharge |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| healer | heal | 2.00 | 4.00 | 5.00 | 5.00 | 3.00 | 0.00 | 4.00 | 6.00 |
| healer | chain | 2.00 | 3.00 | 3.00 | 4.00 | 0.00 | 0.00 | 11.67 | 4.00 |
| healer | adaptive | 2.00 | 3.00 | 3.00 | 4.00 | 0.00 | 0.00 | 11.67 | 4.00 |
| guardian | heal | 2.00 | 4.00 | 5.00 | 5.00 | 3.00 | 0.00 | 3.00 | 6.00 |
| guardian | chain | 2.00 | 3.00 | 3.00 | 4.00 | 0.00 | 0.00 | 10.33 | 4.00 |
| guardian | adaptive | 2.00 | 3.00 | 3.00 | 4.00 | 0.00 | 0.00 | 10.33 | 4.00 |

## All 24 form orders

All 1,536 level 10 ordered trials completed the opening sequence and hit 20 in four form uses. Each row averages 16 seeds per specialist at half HP against extended Voltara. The first sequence follows the stated order. Later sequences take the next unused available form in that priority order. Banquet is used at cap. A sequence with less overhealing can still miss a critical moment.

| Order | Healer commands | Healer HP left | Guardian commands | Guardian HP left |
| --- | --- | --- | --- | --- |
| Toss → Grip → Howl → Roar | 71.25 | 97.83% | 67.81 | 92.50% |
| Toss → Grip → Roar → Howl | 71.88 | 96.63% | 69.94 | 89.50% |
| Toss → Howl → Grip → Roar | 70.94 | 97.88% | 68.81 | 93.70% |
| Toss → Howl → Roar → Grip | 70.94 | 97.53% | 68.50 | 94.04% |
| Toss → Roar → Grip → Howl | 71.06 | 93.20% | 67.50 | 92.75% |
| Toss → Roar → Howl → Grip | 70.25 | 95.53% | 66.12 | 92.06% |
| Grip → Toss → Howl → Roar | 68.69 | 95.47% | 67.62 | 93.76% |
| Grip → Toss → Roar → Howl | 71.12 | 96.68% | 71.31 | 96.84% |
| Grip → Howl → Toss → Roar | 68.62 | 96.13% | 70.25 | 95.76% |
| Grip → Howl → Roar → Toss | 70.81 | 98.42% | 71.31 | 99.27% |
| Grip → Roar → Toss → Howl | 67.62 | 95.06% | 67.38 | 93.31% |
| Grip → Roar → Howl → Toss | 69.12 | 99.46% | 68.50 | 93.77% |
| Howl → Toss → Grip → Roar | 70.00 | 94.46% | 70.00 | 91.16% |
| Howl → Toss → Roar → Grip | 70.06 | 94.94% | 70.81 | 94.54% |
| Howl → Grip → Toss → Roar | 68.69 | 94.14% | 69.94 | 92.34% |
| Howl → Grip → Roar → Toss | 71.94 | 99.30% | 71.44 | 99.18% |
| Howl → Roar → Toss → Grip | 67.75 | 93.16% | 67.25 | 93.12% |
| Howl → Roar → Grip → Toss | 69.12 | 94.91% | 68.25 | 92.80% |
| Roar → Toss → Grip → Howl | 68.50 | 91.74% | 70.38 | 90.53% |
| Roar → Toss → Howl → Grip | 68.62 | 92.75% | 69.94 | 91.68% |
| Roar → Grip → Toss → Howl | 68.31 | 91.87% | 70.50 | 91.17% |
| Roar → Grip → Howl → Toss | 71.44 | 97.08% | 70.50 | 94.97% |
| Roar → Howl → Toss → Grip | 68.31 | 91.95% | 69.75 | 91.37% |
| Roar → Howl → Grip → Toss | 71.06 | 96.52% | 70.38 | 94.55% |

## Awakening versus holding

Level 10 from half HP against extended Voltara. Each row uses the same 16 seeds and the guide’s opening chain. The hold policy continues normal forms at 20. Damage and healing are effective HP values per battle. Healing includes regeneration and drain. Waste is potential healing lost to HP caps. Ward savings compare the same incoming packets without Suspense’s reductions, retaining other protection and all existing barriers.

| Tree | Choice | Commands | Damage | Healing | Waste | Ward savings | HP left |
| --- | --- | --- | --- | --- | --- | --- | --- |
| healer | banquet | 67.75 | 186.12 | 1420.75 | 2588.38 | 320.00 | 93.16% |
| healer | judgment | 66.38 | 508.12 | 1149.38 | 1028.75 | 235.38 | 92.70% |
| healer | renewal | 69.38 | 192.69 | 1279.62 | 2579.38 | 250.12 | 94.84% |
| healer | sanctuary | 67.19 | 183.25 | 1182.62 | 936.88 | 615.19 | 99.26% |
| healer | hold | 68.94 | 204.88 | 1158.75 | 1628.75 | 223.00 | 93.59% |
| guardian | banquet | 67.25 | 246.69 | 1281.12 | 1728.88 | 338.00 | 93.12% |
| guardian | judgment | 67.75 | 667.75 | 993.00 | 753.38 | 185.38 | 97.54% |
| guardian | renewal | 69.56 | 296.94 | 1221.38 | 1847.75 | 188.38 | 98.50% |
| guardian | sanctuary | 67.25 | 246.69 | 995.00 | 665.62 | 467.00 | 98.83% |
| guardian | hold | 69.62 | 314.75 | 1039.88 | 1037.88 | 480.50 | 94.26% |

### Recovery timing

Controlled round two with Suspense acting last at 20 Harmony. Each row averages 12 trials. Columns accumulate only the initiating form’s effective healing, including subsequent regeneration. Later commands are Grip. Howl of Renewal has three activations, immediate and after each of two enemy phases. No extra pulses occur on phases three or four. Banquet also gives barriers. This snapshot covers healing alone.

| Tree | Starting HP | Form | Immediate | After 1 | After 2 | After 3 | After 4 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| healer | 25% | banquet | 885.00 | 885.00 | 885.00 | 885.00 | 885.00 |
| healer | 25% | renewal | 280.00 | 560.00 | 840.00 | 840.00 | 840.00 |
| healer | 75% | banquet | 378.00 | 378.00 | 378.00 | 378.00 | 378.00 |
| healer | 75% | renewal | 280.00 | 555.00 | 612.00 | 612.00 | 612.00 |
| guardian | 25% | banquet | 635.00 | 635.00 | 635.00 | 635.00 | 635.00 |
| guardian | 25% | renewal | 235.00 | 470.00 | 705.00 | 705.00 | 705.00 |
| guardian | 75% | banquet | 382.00 | 382.00 | 382.00 | 382.00 | 382.00 |
| guardian | 75% | renewal | 235.00 | 470.00 | 563.00 | 563.00 | 563.00 |

### Jungle Judgment and regeneration

Controlled Judgment against extended Voltara at 25% starting HP dealt and drained the following on average.

- Healer dealt 158.00 damage and recovered 32.00 HP.
- Guardian dealt 215.00 damage and recovered 43.00 HP.

Across the half-HP extended awakening comparisons, scheduled regeneration can be replaced, expire at battle end or disappear on KO. Lost amounts below are potential healing before HP caps. Effective healing per command includes all Suspense commands, including attacks.

| Choice | Effective HP per command | Effective regen per fight | Replaced | At end | On KO |
| --- | --- | --- | --- | --- | --- |
| banquet | 97.15 | 409.50 | 0.00 | 29.25 | 0.00 |
| judgment | 78.08 | 371.19 | 0.00 | 29.25 | 0.00 |
| renewal | 87.18 | 529.81 | 104.75 | 147.81 | 0.00 |
| sanctuary | 78.47 | 484.31 | 0.00 | 24.75 | 0.00 |
| hold | 77.31 | 457.94 | 0.00 | 151.06 | 0.00 |

## Emergency decision

Start at 7 Harmony after Toss and Grip, with Toss available and Ermagerd at each HP value from 1 through 64. Suspense acts last before Voltara’s magic. Now repeats Toss immediately. Later continues with Spring Howl on the weakest ally, then tries Toss on the next opportunity. Skip uses Grip. Regeneration occurs after damage and cannot revive a fallen hero. Later turns use Grip and standard party revival behavior. These deliberately dangerous states measure intervention timing, not ordinary player risk.

| Tree | Choice | First phase KOs | All KOs | Revival items | First heal | First phase HP lost |
| --- | --- | --- | --- | --- | --- | --- |
| healer | now | 0 | 0 | 0 | 439.00 | 201.00 |
| healer | later | 44 | 44 | 44 | 0.00 | 216.22 |
| healer | skip | 44 | 182 | 64 | 0.00 | 216.22 |
| guardian | now | 0 | 0 | 0 | 360.00 | 231.00 |
| guardian | later | 44 | 44 | 44 | 0.00 | 216.22 |
| guardian | skip | 44 | 136 | 64 | 10.00 | 216.22 |

## Protection overlap

Controlled level 10 trials against extended Voltara at half party HP. Partner acts first, then Suspense, then Voltara. Grip is the control. The first phase is party magic in round two or a single strike in round three. Prior Roar starts with two phases of Roar remaining. The Lunch comparison gives Keanu the first six Appetite nodes on both sides and targets Ermagerd. The physical control can hit a different hero because Bastion redirects the strike. Protection percentages use the stronger ward rather than adding together. Barrier points can still combine.

| Phase | Tree | Partner | Suspense | HP restored | Overheal | HP lost | Absorbed | Barrier excess |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| magic | healer | none | grip | 0.00 | 0.00 | 231.00 | 0.00 | 0.00 |
| magic | healer | none | roar | 0.00 | 0.00 | 121.00 | 0.00 | 0.00 |
| magic | healer | night | roar | 0.00 | 0.00 | 0.00 | 121.00 | 0.00 |
| magic | healer | night | grip | 0.00 | 0.00 | 41.00 | 190.00 | 0.00 |
| magic | healer | none | sanctuary | 0.00 | 0.00 | 3.00 | 93.00 | 0.00 |
| magic | healer | bastion | sanctuary | 0.00 | 0.00 | 0.00 | 96.00 | 60.00 |
| magic | healer | bastion | grip | 0.00 | 0.00 | 0.00 | 231.00 | 0.00 |
| magic | healer | none | toss | 390.00 | 0.00 | 200.00 | 30.00 | 0.00 |
| magic | healer | lunch | toss | 502.00 | 16.00 | 176.00 | 54.00 | 0.00 |
| magic | healer | meditation | roar | 39.00 | 0.00 | 119.00 | 0.00 | 0.00 |
| magic | healer | meditation | sanctuary | 39.00 | 0.00 | 3.00 | 91.00 | 0.00 |
| magic | healer | meditation | grip | 39.00 | 0.00 | 229.00 | 0.00 | 0.00 |
| magic | healer | priorRoar | sanctuary | 0.00 | 0.00 | 3.00 | 93.00 | 0.00 |
| magic | guardian | none | grip | 10.00 | 0.00 | 231.00 | 0.00 | 0.00 |
| magic | guardian | none | roar | 0.00 | 0.00 | 76.00 | 30.00 | 0.00 |
| magic | guardian | night | roar | 0.00 | 0.00 | 0.00 | 106.00 | 0.00 |
| magic | guardian | night | grip | 10.00 | 0.00 | 41.00 | 190.00 | 0.00 |
| magic | guardian | none | sanctuary | 0.00 | 0.00 | 0.00 | 96.00 | 0.00 |
| magic | guardian | bastion | sanctuary | 0.00 | 0.00 | 0.00 | 96.00 | 100.00 |
| magic | guardian | bastion | grip | 10.00 | 0.00 | 0.00 | 231.00 | 0.00 |
| magic | guardian | none | toss | 325.00 | 0.00 | 230.00 | 0.00 | 0.00 |
| magic | guardian | lunch | toss | 450.00 | 3.00 | 206.00 | 24.00 | 0.00 |
| magic | guardian | meditation | roar | 39.00 | 0.00 | 74.00 | 30.00 | 0.00 |
| magic | guardian | meditation | sanctuary | 39.00 | 0.00 | 0.00 | 94.00 | 0.00 |
| magic | guardian | meditation | grip | 49.00 | 0.00 | 229.00 | 0.00 | 0.00 |
| magic | guardian | priorRoar | sanctuary | 0.00 | 0.00 | 0.00 | 96.00 | 0.00 |
| physical | healer | none | grip | 0.00 | 0.00 | 128.00 | 0.00 | 0.00 |
| physical | healer | bastion | grip | 0.00 | 0.00 | 33.00 | 60.00 | 0.00 |
| physical | healer | none | sanctuary | 0.00 | 0.00 | 83.00 | 20.00 | 0.00 |
| physical | healer | bastion | sanctuary | 0.00 | 0.00 | 13.00 | 80.00 | 60.00 |
| physical | guardian | none | grip | 10.00 | 0.00 | 126.00 | 0.00 | 0.00 |
| physical | guardian | bastion | grip | 10.00 | 0.00 | 33.00 | 60.00 | 0.00 |
| physical | guardian | none | sanctuary | 0.00 | 0.00 | 65.00 | 30.00 | 0.00 |
| physical | guardian | bastion | sanctuary | 0.00 | 0.00 | 3.00 | 90.00 | 100.00 |

In the Guardian magic setup, Bastion alone and Sanctuary alone each blocked the full attack. Together they discarded 100 barrier points. Against the physical strike, adding Sanctuary to Bastion lowered damage from 33 to 3. The party study should compare simultaneous use with consecutive use over multiple phases.

## Dependence on healing and offensive cost

Each row pools five levels and 60 half-health trials against three Coalhearts. Attack trades away party healing and wards but keeps any Grip self-heal. KO and revival counts include defeats. Damage comparisons can reflect different fight lengths, so the strategy difference cannot be assigned to one spell.

| Tree | Policy | Wins / 60 | Fights with KO | KOs | Revivals | Damage per Suspense command | Healing per command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| healer | heal | 48 | 36 | 120 | 36 | 1.49 | 150.06 |
| healer | chain | 48 | 39 | 141 | 39 | 7.70 | 89.74 |
| healer | adaptive | 42 | 48 | 172 | 48 | 2.84 | 108.06 |
| healer | attack | 18 | 60 | 305 | 60 | 46.99 | 0.00 |
| guardian | heal | 42 | 36 | 162 | 36 | 0.00 | 129.64 |
| guardian | chain | 48 | 41 | 144 | 41 | 10.67 | 79.92 |
| guardian | adaptive | 36 | 48 | 208 | 48 | 1.43 | 96.52 |
| guardian | attack | 24 | 60 | 286 | 60 | 62.00 | 5.38 |

## Support swaps

Half-health extended Voltara with the adaptive policy at level 10. Each support has 24 trials per specialist. Swaps can also affect the displaced teammate.

| Tree | Support | Commands | Healing | Damage | HP left | KOs |
| --- | --- | --- | --- | --- | --- | --- |
| healer | Nell | 68.17 | 1448.67 | 189.88 | 95.39% | 0 |
| healer | Pip | 71.50 | 1479.12 | 195.92 | 96.97% | 0 |
| healer | Oro | 68.17 | 1425.54 | 205.21 | 93.69% | 0 |
| healer | Vey | 70.17 | 1455.75 | 193.33 | 95.25% | 0 |
| healer | Una | 68.00 | 1430.58 | 188.71 | 93.76% | 0 |
| healer | Tavi | 68.12 | 1544.12 | 194.08 | 94.81% | 0 |
| guardian | Nell | 67.96 | 1279.00 | 250.33 | 94.44% | 0 |
| guardian | Pip | 70.92 | 1300.12 | 300.79 | 95.05% | 0 |
| guardian | Oro | 67.92 | 1260.50 | 266.58 | 92.47% | 0 |
| guardian | Vey | 69.92 | 1283.00 | 290.33 | 94.04% | 0 |
| guardian | Una | 67.54 | 1286.17 | 247.62 | 93.18% | 0 |
| guardian | Tavi | 67.62 | 1355.38 | 268.79 | 93.02% | 0 |

## Mastery crossover

Same nine preceding nodes, one mastery changed. Suspense begins with 20 Harmony and acts last at 25% party HP before Voltara’s round-two magic. Each result averages 16 matched trials. The test isolates the opening effect. Switching to King of the Jungle increases Sanctuary barrier and physical protection, leaving the 50% magic reduction intact.

| Prior path | Mastery | Banquet HP | Sanctuary absorbed | HP lost after Sanctuary |
| --- | --- | --- | --- | --- |
| healer | Nature’s Bounty | 885.00 | 93.00 | 3.00 |
| healer | King of the Jungle | 760.00 | 96.00 | 0.00 |
| guardian | Nature’s Bounty | 740.00 | 93.00 | 3.00 |
| guardian | King of the Jungle | 635.00 | 96.00 | 0.00 |

## Individual passive checks at unlock

Each node compares the same prefix with and without its newest passive. Each side pools 64 extended Voltara trials with 25% and full health and two awakening priorities, Banquet and Sanctuary. Toss opens for nodes 2, 10 and 16, Howl for 6 and 14, Roar for 7 and 15. The remaining pairs use the guide order. Each opener is identical across the pair. Values are changes per fight, including defeats. Healing and barrier are effective healing and accepted barrier, respectively. A zero can reflect missing opportunities or capped healing. Use the crossover above for the masteries.

| Passive | Level | SP | Healing Δ | Barrier Δ | Damage Δ | Commands Δ | KOs Δ | HP Δ in points |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Natural Remedy | 1 | 1 | 31.20 | 0.00 | 0.00 | -0.17 | 0.00 | 1.11 |
| Thick Hide | 1 | 1 | 3.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.12 |
| Ripe Bananas | 2 | 1 | 56.30 | -5.08 | -0.02 | -0.88 | 0.38 | -1.08 |
| Powerful Grip | 2 | 1 | -6.77 | -1.17 | 53.92 | -0.84 | 0.00 | 0.55 |
| Quick Climb | 3 | 1 | 6.06 | 13.28 | 1.06 | -0.28 | 0.00 | 0.73 |
| Primal Strength | 3 | 1 | -2.17 | -2.73 | 15.66 | -0.27 | 0.00 | -0.13 |
| Soothing Song | 4 | 2 | 10.23 | 0.00 | 0.00 | 0.00 | 0.00 | 0.96 |
| Protective Instinct | 4 | 2 | -15.69 | 118.12 | -3.28 | -1.20 | 0.00 | -0.32 |
| Gentle Spirit | 5 | 2 | -1.12 | 0.00 | 0.00 | 0.00 | 0.00 | 0.08 |
| Dense Fur | 5 | 2 | -0.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Fruit Basket | 6 | 2 | -19.22 | 96.09 | -0.83 | -0.95 | 0.00 | -0.50 |
| Jungle Feast | 6 | 2 | 1.75 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Forest Wisdom | 7 | 3 | 32.09 | 0.00 | 0.00 | -0.11 | 0.00 | 0.36 |
| Alpha Presence | 7 | 3 | 0.30 | -0.47 | 18.75 | -0.27 | 0.00 | -0.36 |
| Lingering Melody | 8 | 3 | -7.53 | 0.00 | 0.00 | 0.00 | 0.00 | -0.55 |
| Territorial Roar | 8 | 3 | 1.91 | 2.50 | 0.00 | -0.09 | 0.00 | -0.57 |
| Emergency Care | 9 | 3 | 12.50 | 6.00 | 0.00 | -0.03 | 0.00 | 0.34 |
| Apex Predator | 9 | 3 | -2.44 | -2.34 | 33.62 | -0.28 | 0.00 | -0.10 |
| Nature's Bounty | 10 | 4 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| King of the Jungle | 10 | 4 | -19.75 | 37.41 | 0.00 | -0.03 | 0.00 | 0.07 |

## Review screen

Compare Wild Healer with Beast Guardian under the same policy, starting HP and encounter. Flag differences over 15% in the same direction at two or more of levels 1, 3, 5, 7 and 10, using only cells with all victories. Count each policy, HP and encounter combination once per direction. Damage and healing differences are expected for specialists. Zero denominators are excluded.

| Metric | Healer higher | Guardian higher |
| --- | --- | --- |
| actions | 0 | 0 |
| endHpPct | 0 | 0 |
| heroDamage | 2 | 22 |
| healing | 15 | 5 |

## Reproduction and limits

The [measurement script](suspense-balance.js) ran 17,032 fights in 1,248 cells with 1,034 defeats. Counts include low-level stress encounters, preloaded resources and shared controls. They do not estimate real player win rates. No player files, balance settings or save data change.

- Use the [baseline](BASELINE.md) party with starting gear, default partners and no teammate SP unless specified. Keep revival priority. Seed IDs start at 1000 per cell. Half and quarter HP round up. Short is Tollpincher, mixed is Coalheart with Vesperling, boss is Voltara, group is three Coalhearts and long is Voltara with quadruple HP. Group and long are synthetic. This study allows 90 rounds because some low-level defensive fights outlasted 30. No fight hit 90.
- Rotation covers the five checkpoints, both specialists, alternating starting left and unspent, full and half HP. Heal prioritizes Toss below 80%, Howl below 90% if regeneration is absent, then Roar for incoming magic and otherwise Grip. Chain uses Howl, Roar, Toss and Grip. Adaptive interrupts at 35% HP or lower with available Toss or Howl. Attack uses Grip. At cap the specified awakening takes precedence over normal forms unless holding.
- The CSV gives sums across trials except endHpPct, the mean final party HP percentage. Support IDs follow the order above. Order digits are 0 Toss, 1 Grip, 2 Howl and 3 Roar. Off and on suffixes are zero-based node IDs. Turn columns sum first crossings. Access counts fights with a form choice at 20. Full counts entries from below. Loaded openings are excluded from gains and do not represent natural progression. First fields cover the initial action or phase. Phase fields count regeneration by enemy phase.
- Effective healing includes direct heals, drain and regeneration. Waste covers capped heals and excludes future canceled regeneration. Barriers count form grants that fit. Absorbed covers the party from all sources. First waste is barrier discarded by both heroes at the first form. Ward savings use the same target and incoming attack without Roar, Sanctuary or Judgment’s weakening. They exclude future changes in targeting and ally actions.

