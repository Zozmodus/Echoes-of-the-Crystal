# Phase 5F · Canopy Rescue

Party level 5 unlocks Suspense’s rescue automatically at 440 XP. Select Ability → Canopy Rescue. The button previews the living recipient with the lowest HP percentage, using party order for exact ties. Suspense can rescue himself. At full health the barrier can still help.

The Gibbon delivers 20% of recipient max HP, multiplied by 1 + 0.015 × starting Harmony and rounded once. At 20 Harmony this is 26%. The 15 barrier is capped separately. Rescue leaves Spring Howl regeneration alone. The two moves share one Gibbon entry in the four-form chain and have independent cooldowns. Rescue gives 3 base Harmony, follows the existing chain rules and recharges after three other turns. It does not spend Primal Awakening.

## Animation

One urgent 30-frame sequence takes 2.80 seconds. The double alert, transformation, vine swing, fruit and shield use discrete poses. Healing lands on frame 18 and the barrier on frame 21. The recipient changes the landing position. HP does not select a different animation. Reduced motion limits lift and removes speed streaks. The Battle Lab uses Wolf as the example recipient.

## Checks

Run `node tests/verify.cjs --checks-only` for [1,260 casts and frame checks](canopy.js) plus save, release, chapter, cooldown and offline coverage. The mobile harness checks all five commands. In [randomized battles](journey-balance.js), Awakening choices now follow the entire normal move list so Canopy Rescue and Miracle Banquet no longer share a test command.

Run `node tests/balance.cjs --canopy` for the [paired study](canopy-balance.js). Each policy used 2,304 matching encounters without items at levels 5, 7 and 10. All finished without a party knockout. The original rotation takes priority at full Harmony.

| Policy | Rescue casts | Total rounds | Awakenings |
|---|---:|---:|---:|
| Original rotation | 0 | 11,965 | 413 |
| Below 30% HP | 56 | 11,962 | 413 |
| Below 75% HP | 770 | 11,979 | 413 |
| Whenever ready below full Harmony | 3,414 | 12,253 | 657 |

The emergency policy saw limited use. These battles establish turn cost but give little evidence about deaths prevented. Retain the current tuning and test more pressured scenarios during the party review.
