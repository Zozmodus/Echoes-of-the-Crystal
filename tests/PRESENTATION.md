# Build 5G · Advanced abilities

Open Battle Lab and select **Advanced ability previews**. Pick a hero and an example. Replay repeats the same example without taking a turn, spending resources or writing to a save. These previews can reveal level-five abilities before the journey unlocks them. Journey guides keep the unlock at 440 XP.

| Ability | What to check in battle | Preview choices |
| --- | --- | --- |
| Bastion Breaker | Resolve remaining and damage from the preserved barrier | 0, 30, 60, 90 or 100 barrier |
| Crimson Roulette | Per-roll accuracy, chance of reaching the finale and damage before criticals | Zero through three hits |
| Sizzling Caado | Combined damage, Hunger after use and Food Coma risk | One flame slash at every Hunger level |
| Volatile Concoction | Direct hit, active status ticks and the release requirement | Plain Erlenmeyer flask impact, Burn, Blight or both |
| Canopy Rescue | Automatic target, effective healing and barrier | Each ally with the same urgent 30-frame, 2.80-second sequence |

The five moves share their icons across guides, commands, details and replays. New action effects use discrete pixel frames, including slashes and petals. Older unrelated animations remain scheduled for a separate review.

## Verification

Run `node tests/verify.cjs --smoke` for regressions and sample balance runs. The presentation tests check 105 live forecasts against combat calculations, guide visibility, replay isolation, and the held frames of Wolf’s effects. The Roulette regression also checks the damage report against an enemy with one HP.

For browser checks, serve the game at a local origin and run tests/mobile.html. The Chromium pass covered 11 viewport sizes from 320 × 568 to tablet layouts. Additional checks covered 400 battle frames in four formations, including a mixed boss group and 388 preview frames per motion setting. Journey state and browser storage stayed unchanged after the previews. Three local 5F test saves at 439, 440 and 1570 XP survived the 5G update and an offline restart through time-bandit.html.

No combat tuning or save format changes. Phase 5H will examine interactions with passives, equipment and party members. Full baseline comparisons follow in 5I.
