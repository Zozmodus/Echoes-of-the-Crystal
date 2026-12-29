# Build 5H · Party synergies

At level 5, inspect a support before assigning it. A swap compares both affected heroes. Gear previews show the effect of each weapon and the healing available to the armor wearer. Comparisons assume normal hits. Check the in-battle ability details for current conditions, criticals and cooldowns.

| Hero | Interaction to check |
| --- | --- |
| Wolf | Compare Bastion Breaker with no barrier and at the current level’s barrier cap. When Canopy Rescue targets Wolf, the preview shows his damage if the barrier remains intact. Breaker spends 5 Resolve and retains the barrier. A counter uses Resolve after the incoming hit and can fire once per round. |
| Lily | Compare the chance of all three hits with and without Pip. The fourth hit requires three successful strikes. On an early knockout, skipped misses no longer grant Rage or Fan Guard, and skipped criticals cannot heal. A real miss before the knockout still counts. |
| Keanu | Compare the sword and burst separately. Vey’s spell bonus affects the burst. Oro reduces Hunger at the end of even rounds while Keanu is awake. Starting at 14 or more still puts him to sleep. |
| Ermagerd | Compare direct damage with a target carrying both Burn and Blight. Vey boosts the combined extra tick once. The cast preserves durations, adds 5 Instability once and respects forced release. |
| Suspense | The recipient’s max HP determines healing. Armor comparisons show healing before the missing HP limit at zero Harmony. Using Rescue after Spring Howl restarts the Gibbon chain and keeps stored regeneration. |

## Regression coverage

Run `node tests/verify.cjs --smoke` to run the regression suite and sample the twelve balance studies. The additional [interaction tests](synergy.js) include 5,166 assertions, 240 unlocked support comparisons and 360 rescue sequences. The sequences vary level, gear, Harmony, Resolve and existing barrier, then simulate two incoming strikes. The first-hit knockout case awarded 9 unearned Rage on 5G and awards zero on 5H.

For a manual mobile check, open [the viewport harness](mobile.html) over HTTP. It checks support comparison visibility, equipment details and dialog controls. The local Chromium update check uses three 5G saves at 439, 440 and 1570 XP, then restarts offline through an older bookmark.

The update keeps existing save fields, ability coefficients, cooldowns, animation frames and equipment tiers. Full comparisons against the frozen reference reports remain in Phase 5I.
