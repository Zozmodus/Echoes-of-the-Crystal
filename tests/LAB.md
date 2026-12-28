# Phase 4F.5 · Battle Lab isolation

[Play](../lab-review.html) · [Update](../update-lab-review.html) · [Mobile checks](mobile.html)

Open Battle Lab from Developer Tools. Practice uses a temporary copy of the current journey, or the autosave when opened from the title screen. Equipment and companions start with that party. Practice supplies refresh each fight. Journey saves, imports, exports and recovery operations are blocked while testing.

| Action | Party level and skills |
| --- | --- |
| Test solo or group | Journey level and skills, or the active custom level 10 build |
| Watch move or Test at level | Enemy level with eligible journey skills only |
| Clear practice builds | Return to journey skills and level |
| Return to journey or title | Discard temporary builds and restore the original state |

## Verification

Run `node tests/verify.cjs --checks-only` to include [lab.js](lab.js). Run `node tests/verify.cjs` for balance comparisons. Simulations use disposable storage and skip animation delays.

- 100 repeated sessions across both entry points cover 1,000 scripted exits, 500 build changes, 500 armor changes, 500 companion changes and 100 enemy move previews.
- A separate 1,000 encounters use the turn engine across all ten levels and all ten enemy types. The fixed action script produced 836 victories and 164 defeats across 18,332 actions. This exercises settlement and isolation. Win rates depend on the scripted choices.
- The test monitors writes and removals for the autosave, three manual slots and recovery record. It also checks the original journey in memory, the party trail, practice levels, invalid inputs and repeated commands.
- Eleven simulated viewports cover the configuration panel, four enemies, practice return and button sizes. A separate Chromium check upgraded an active 4F.4 practice session to 4F.5, relaunched offline and compared the saved journey byte for byte. Physical device eviction and multi-tab synchronization remain outside these checks.
