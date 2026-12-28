# Phase 4F.3 · Equipment and companions

[Game](../gear-review.html) · [Update](../update-gear-review.html) · [Layout checks](mobile.html)

Select gear in Equipment, the Forge or the Armory to compare it with the equipped piece. Open **Ability effects** on weapons to see damage, healing and applicable spell ticks with the current build and starting resources. Actual results vary with resources, missing HP, enemy effects and critical hits. Armor shows max HP and flat reduction before other mitigation. Wolf retains his shield details, including Resolve counters and Judgment.

Cancelling a preview leaves the journey intact. Confirming an owned piece costs nothing. Buying a new upgrade charges the displayed cost once. A companion already assigned to another hero swaps places with the current companion. The game rejects malformed IDs, combat swaps and confirmations for a changed selection.

## Verification

Run `node tests/verify.cjs --checks-only` for the automated checks including [equipment.js](equipment.js). Run `node tests/verify.cjs` to include all seven balance comparisons. The test harness uses temporary storage.

| Check | Coverage |
| --- | --- |
| Companion assignment and reversal | 4,000 changes across levels 1–10, four builds and four gear ranks |
| Affected character stats | 7,200 comparisons, including both sides of exchanges |
| Weapons and armor | 2,160 changes and comparisons against equipped results |
| Wolf | 240 changes covering shield stats, protection, counters and Judgment |
| Transactions | Cancellation, exact cost, insufficient funds, repeated confirmation, stale selection, re-equipping, saved ownership and practice isolation |

The mobile harness opens all 15 gear and companion dialogs at each viewport size. It expands weapon details and checks table widths and action targets. Physical phones and OS-specific lifecycle behavior require separate testing.
