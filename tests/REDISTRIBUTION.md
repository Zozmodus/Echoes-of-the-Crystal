# Phase 4F.2 · Skill learning and free redistribution

[Play](../skill-review.html) · [Update an installed copy](../update-skill-review.html) · [Mobile checks](mobile.html)

The review shows changed heroes, purchases, refunds, mastery changes and free SP before and after applying. A dependent refund lists the affected skills and counts the extra removals. Undo restores the group. Discard still asks for confirmation.

A truncated pending party previously passed the per-row check. Reconciliation could replace a missing hero’s allocation with an empty row. Apply now requires all five valid rows at the current level and checks the original selections against the current in-memory party. Story and practice each copy the accepted rows. This check does not synchronize browser tabs.

## Reproduce

Run `node tests/verify.cjs --checks-only` from the repository root. Use `node tests/verify.cjs` for the balance comparisons as well. All test saves use disposable storage.

- [Redistribution](redistribution.js) tests all 1,048,576 level 10 subsets against an independent cost and prerequisite calculation. It checks every single-skill removal from the 25,820 legal subsets, including alternate prerequisites. These combinations use the shared tree rules.
- Across levels 1–10, compare both branches, mixed and empty allocations for five heroes. Check HP, Attack and basic damage against applied values. Test rejected edits, cross-hero history, cancelled refunds, session-only saves, reloads and practice isolation.
- [Skills](skills.js), [builds](builds.js) and [matrix](matrix.js) cover all 100 nodes, forecast states, mastery swaps and 38,246 legal allocations summed across levels.
- The mobile page tests 11 viewport sizes, including rotation, repeated learning, party review and discard. Browser simulation does not measure a physical phone’s hardware back gesture or operating-system eviction.

Costs, progression, save format and combat formulas are unchanged.
