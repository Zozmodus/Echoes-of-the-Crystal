# Quest journal · Build 6B.1C

Open Menu → Quests. All shows eligible journal entries with the tracked entry first. Main story, Side, Ability and Special narrow the list by category. Completed collects finished quests across categories. Ability entries appear at level 5. Only Wolf’s full story is available in this build. The other four entries identify their opening conversations.

Tap an entry to see the current instruction, location, recommended level, known rewards and completed objectives. The journal uses the existing chapter, seal, inventory and conversation progress. It shows counts for collections and hunts and hides future story steps. Ability names stay hidden until earned. A completed Wolf entry includes the level requirement, remaining XP when applicable and replay buttons.

Track only selects an objective without walking. Track & walk selects the objective and walks to the next local destination. Tap the HUD objective to reopen the details after a change of area. Stop tracking keeps all progress. View map opens the current area map. A player who has visited the pass and started the encounter sees the rescue objective on retry.

The original tracking values 0–3 retain their meanings. Value 4 means no regular tracking. The optional passSeen flag records the encounter introduction. Old journeys without this flag show the general investigation instruction until the next encounter. The journal tab and scroll position are temporary.

Run `node tests/verify.cjs --smoke` for progression and release checks. Open tests/mobile.html to check all six filters and detail views. For an upgrade check, save in gold.html with Wolf’s quest complete and use update-journal.html online. Check the completed tab and replay controls, then reload a legacy entry offline. Verify both pace settings, stored gold, progress and technique availability.
