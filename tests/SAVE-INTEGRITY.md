# Phase 4F.1 · Save and progression integrity

The game keeps save format 1, AST1 journey codes, existing storage keys and three manual slots. Existing journeys can continue in the same browser. To move across browsers, export a journey code first. An import replaces the autosave after confirmation.

## Verification

Run `node tests/verify.cjs --checks-only` from the repository root. The Node harness runs the game script against temporary in-memory storage.

- [40 existing checks](saves.js) cover journey codes, refunds, Bellwater relocation, arrival recovery in eight zones, storage quotas, recovery swaps and Battle Lab isolation.
- [68 additional checks](integrity.js) cover all manual slots, repeat imports and level 10 builds with mixed branches, owned and equipped items, support assignments and quest history. Five synthetic journeys omit one character's tree marker at a time. Each affected hero receives the full level budget once. The other builds remain intact and the recovery record retains the original.
- Fault injection interrupts the verification read after writes to recovery, autosave, occupied manual and empty manual records. The game attempts rollback only while the written value is still present. Continued storage failure can prevent recovery. Export the in-memory journey before closing if saving fails.
- Incomplete start-only records, unsupported versions, duplicated companions and malformed progress lists are rejected. Repeating quest actions, collecting honey, delivering the loaf, selling the report or reopening a chest cannot pay twice in the tested sequence, including after a reload.

The fixtures are generated examples. They do not cover every historical player save, physical device storage failure or simultaneous edits in multiple tabs. The [mobile harness](mobile.html) uses separate, disposable storage.

## Balance comparison

Run `node tests/balance.cjs` separately with each flag below. All four matched the reference results. Counts include overlapping scenarios.

| Flag | Simulated battles |
| --- | ---: |
| --final | 18,841 |
| --journey | 45,808 |
| --roads | 27,097 |
| --economy | 39,168 |
