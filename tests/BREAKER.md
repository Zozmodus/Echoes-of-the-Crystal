# Build 5B · Bastion Breaker

At party level 5 (440 XP), open Wolf’s Abilities. Tap the move with insufficient Resolve or during cooldown to inspect it. Hold to inspect when it is ready. Target a living enemy before casting.

Spend 5 Resolve once. Round 140% of current Shield Bash damage to the nearest integer, then add one damage per four barrier points, up to 25 extra. Apply the normal physical critical rules to the total. The strike keeps the barrier and generates no Resolve, Taunt or Shield Bash on-hit effects. The existing Last Bastion protection continues if active. Three other Wolf turns must pass before reuse.

At 15 Resolve, Wolf keeps the 10-point counter after using the move. At 10, he falls below that threshold. Counter damage and the level guide follow the remaining points.

## Animation

The game reuses the original Wolf battle sheet. The 12 poses last 1,250 ms and the hit lands at the start of the eighth pose (630 ms). The visual effect uses barrier strength at cast time.

| Barrier | Effect |
| --- | --- |
| 0 | Gold sparks |
| 1–30 | Blue accents |
| 31–60 | Blue trails and an afterimage |
| 61–90 | Shield emblem and shockwave |
| 91+ | Additional afterimage and denser blue and gold burst |

## Verification

Run `node tests/verify.cjs --checks-only` for direct combat checks. [The move tests](breaker.js) cover all 20 passive nodes across two complete paths, no passives, four shield ranks, level and Resolve thresholds, the bonus cap, cooldowns, duplicate inputs, critical damage, targeting, guide labels and animation timing.

Run `node tests/balance.cjs --breaker` to replay 5,184 battles. The same seeds cover three levels, two equipment ranks, three Wolf builds, no items and six scenarios including a double boss. The spending policy uses Bastion Breaker when available with a barrier and 5–19 Resolve. The holding policy saves for finishers. A third policy chooses randomly among legal actions.

| Policy | Wins | Battles | Rounds | Party member KOs |
| --- | ---: | ---: | ---: | ---: |
| Hold | 1,728 | 1,728 | 9,012 | 31 |
| Spend | 1,728 | 1,728 | 9,174 | 0 |
| Random | 1,707 | 1,728 | 11,071 | 363 |

The two deliberate policies tied on wins. Spending took about 0.09 more rounds per fight. The KO totals reflect these scripted strategies and encounters only. The seven older reference studies retain the original move pool for like-for-like comparison. The full verification command runs those comparisons and the new study separately.

Browser check on localhost: upgrade from 5A using update-breaker.html, open an older entry point offline and compare all four save records before loading. Inspect the guide at 439, 440 and 1,570 XP, tap the locked move at 4 Resolve, then cast at 20 with full barrier. Check 15 Resolve, unchanged barrier, no new Taunt and a three-turn cooldown. Inspect all frames at 0, 5, 45, 85 and 110 barrier. Run tests/mobile.html for the 11 viewport sweep.
