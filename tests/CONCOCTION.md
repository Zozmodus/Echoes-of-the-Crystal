# Phase 5E · Volatile Concoction

Party level 5 unlocks Ermagerd’s spell in existing saves and new journeys. The direct hit uses 120% of Magic Attack and can critically hit. Cast with both Burn and Blight active to trigger both again. The spell adds 5 Instability and requires three other turns before reuse. A forced release at 20 takes priority.

## Resolution

- Capture the selected enemy’s effects and Ermagerd’s Magic Attack at the start of the cast.
- Apply direct spell talents only to the initial hit. Use normal lingering damage for the extra ticks, rounding Vey’s combined tick bonus once. Discharge-specific bonuses stay exclusive to Discharge.
- Skip remaining hits after a knockout. Preserve effect durations, avoid secondary triggers and charge the meter once. Scheduled enemy ticks still follow the normal rules.
- Keep the same 24-frame, 2.70-second sequence across casts. The Erlenmeyer flask shatters on frame 16. Burn and Blight resolve on frames 19 and 20 when active. The Battle Lab previews all four combinations.

## Checks

Run `node tests/verify.cjs --checks-only` for release and regression checks. [Spell tests](concoction.js) cover 960 casts, duration and target isolation, level and Overload gates, cooldowns, knockouts, sprite selection, integer placement and frame holds. [Offline tests](offline.cjs) include the upgrade from 5D.

Run `node tests/balance.cjs --concoction` to repeat the [paired comparison](concoction-balance.js). Each strategy played 2,304 battles with the same seeds, enemies and party configurations at levels 5, 7 and 10. All won without party knockouts.

| Cast policy | Total Ermagerd damage | Total rounds | Releases |
|---|---:|---:|---:|
| Original rotation | 2,089,616 | 12,209 | 2,094 |
| Wait for both effects | 2,152,093 | 12,056 | 2,044 |
| At least one effect | 2,001,718 | 12,402 | 2,150 |
| Whenever available | 1,915,214 | 12,624 | 1,432 |

Waiting for both effects produced about 3% more damage from Ermagerd and 1.3% fewer rounds than the original rotation in these encounters. Keep the current values for playtesting.
