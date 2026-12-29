# Build 6A · Personal quests

Open **Menu → Quests → Personal quests**. At party level 7 (820 XP), each hero has an invitation. Select one in town to walk to the inn, or open the journal inside an inn and choose **Talk**. From a dungeon or the overworld, the first walk leads toward town. You can visit any town’s inn. If a journey is interrupted, tap the tracked objective to resume.

Choose **Maybe later** to leave the invitation open. Choose **Record in journal** to save the opening. You can reread it, pick another companion and finish the main story in any order. Each opening is independent. Tracking an ordinary quest preserves accepted invitations.

## Release boundary

The five introductions are playable. Individual objectives, technique animations and usable signature moves are scheduled for 6B–6F, starting with Wolf. The opening never spends SP or grants a move. Character guides and the journal distinguish the opening from the eventual reward.

Each future story supplies an ordered list of events, objective text, locations and completion conditions. The final stage grants a permanent move only when its skill, move card and cooldown are registered. The completed stage is the entitlement. There is no separate claim or SP purchase. The test suite registers a temporary technique only inside the test VM.

## Verification

Run `node tests/verify.cjs --smoke` for regressions and samples of the thirteen balance studies. [Personal quest tests](personal.js) exercise 819 and 820 XP, all four towns, interrupted conversations, independent progress, chapter completion, manual and automatic saves, export and import, rejected progress, practice isolation, one-time completion and retention after skill reconciliation. A journal confirmation uses eight discrete pixel frames and a still final frame with reduced motion.

Old journeys need no new fields. Accepting the first invitation creates a five-entry progress array. The optional pin is stored separately from the original quest tracker. Existing saves can be loaded directly. Once personal progress is recorded, use build 6A or later to import that backup.

The local Chromium pass uses 5I saves at 819, 820 and 1570 XP. It upgrades, restarts offline through an old bookmark, compares all slots, walks to the Copper Kettle, saves all five openings and checks another offline reload. The mobile harness covers eleven viewport sizes. Physical phone performance remains unverified.
