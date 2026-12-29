# Build 5C · Crimson Roulette

At party level 5 (440 XP), choose Lily → Ability → Crimson Roulette. A long press shows current strike damage, accuracy, critical damage, finale probability, maximum noncritical damage and potential Rage. Existing saves and simulated levels use the same gate.

## Mechanics

Roll three independent hits at the current dance accuracy. Each strike deals 75% of current basic attack damage, rounded to the nearest integer. Three landed strikes guarantee a fourth at 100%. Each landed strike rolls its own critical chance. All calculations use the starting Rage. Keep a single target through the sequence and credit defeat once.

Gain 2 Rage per miss after the sequence. Silk Veil adds 5 once on the first miss of the encounter. Fan Guard grants up to 8 barrier once if any strike misses. Critical healing and Dramatic Exit each trigger at most once. Prima Donna applies to the sequence and renews if any strike lands. Take three other turns before reuse, or two after a full miss.

## Animation checks

Battle Lab → Animation preview → Lily offers all four endings. The 16 poses use the existing character sheet. Fixed pixel patterns define the blade wind-up, impact, broken edge, individual petals, opening rose, critical sparks and gestures. Full Rage adds darker petals and longer afterimages. Reduced motion suppresses travel echoes and extra blade fragments.

| Frames | Timing | Action |
| --- | --- | --- |
| 1–4 | 0–479 ms | Stance, crossed blades, gather, dash |
| 5–10 | 480–1069 ms | Strike at 480, 670 and 960 ms with a spin, pivot and leap |
| 11–16, imperfect | 1070–1699 ms | Land, react, retreat, reset |
| 11–16, perfect | 1070–1899 ms | Land, offer the rose, bloom, strike at 1450 ms, flourish, reset |

Run `node tests/verify.cjs --checks-only`. The [focused suite](roulette.js) checks level gating, all eight hit patterns, both passive paths, mixed builds, critical rolls, double taps, cooldowns, capped gains, defeat attribution and all 64 frame holds. The renderer test compares drawing commands at the beginning and end of every hold and rejects fractional pixel placement. It also catches unexpected drawing APIs in this effect.

Serve the project locally. Upgrade a 5B save using update-roulette.html on the same origin. Disconnect and check time-bandit.html, all four records, the guide at 439, 440 and 1570 XP, and the actual button in battle. Check both single and crowded formations. Run tests/mobile.html for the layout sweep.

## Paired study

Run `node tests/balance.cjs --roulette` or the full `node tests/verify.cjs`. The study compares the earlier rotation with using Roulette whenever ready. Matched seeds cover three levels, two equipment ranks, three builds and two supports across six encounter scenarios.

| Rotation | Wins | Battles | Rounds | Lily damage |
| --- | ---: | ---: | ---: | ---: |
| Earlier | 2,304 | 2,304 | 12,420 | 1,500,955 |
| Roulette | 2,304 | 2,304 | 12,280 | 1,554,764 |

The highest dance accuracy observed was 89%. Across 3,891 casts there were 124 full misses, 568 single hits, 1,502 double hits and 1,697 finales. Damage rose 3.6% and total rounds fell 1.1%. Both strategies won all scripted encounters, so this sample cannot establish an improvement in win rate. The seven frozen Phase 4 studies still use the original action pool.
