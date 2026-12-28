# Phase 4F.4 · Combat timing

[Play](../turns.html) · [Update](../update-turns.html) · [Mobile checks](mobile.html)

Cooldowns count the acting hero’s turns. Tap a move on cooldown to inspect it. Defending, using an item or spending a turn asleep advances recovery. A KO pauses it. A missed Silk Pirouette removes one turn from its new timer. Target changes, inspection and counterattacks consume no turns.

The command handlers ignore detached controls and invalid item selections. Enemy selection is restricted to the main battle panel while input is available. Ending a fight clears stored effects on enemies, temporary defenses, cooldowns and pending choices. Rewards, remaining items and the IDs needed for retry follow the existing settlement rules.

## Reproduction

Run `node tests/verify.cjs --checks-only` for the regression tests. [Turn checks](turns.js) cover 19 standard casts including Lily’s misses, 640 mitigation combinations, simultaneous inputs, recovery, forced actions, counters, lingering damage, healing caps, KO and cleanup. The [mobile harness](mobile.html) includes all five heroes' cooldown labels and stale button clicks. Run `node tests/verify.cjs` for the seven balance comparisons.

## Timing sample

Run `node tests/balance.cjs --final` to reproduce these observations from the 18,841-battle acceptance suite. The observer samples once at entry to each enemy phase before ongoing damage and enemy actions. The sample includes scripted parties, equipment and play styles. It does not estimate the frequency in player sessions.

| Observation | Enemy phases |
| --- | ---: |
| Total | 39,955 |
| Keanu and Suspense both standing | 39,654 |
| Both standing and Field Lunch and Banana Toss both cooling down | 140 |
| Neither of those moves available due to cooldown, KO or sleep | 231 |
| Silverback Roar active | 20,709 |

The longest uninterrupted Roar coverage was six enemy phases. The healing measure excludes items, regeneration and awakened abilities. Roar counts an active timer even when Sanctuary takes priority. The benchmark supports keeping the current durations for this release. Review longer fights again as new abilities arrive.
