# Quest framework · Build 6B.1B

The journal derives nine entries from the existing save fields. Loading an old journey preserves side quest turn-ins, chapter progress, seals, hero openings, active tracking and completed stories. The four unfinished hero stories offer their openings only.

| Quest | Category | Earliest level | Recommended level | Normal ability use |
| --- | --- | ---: | --- | --- |
| Tea for the night watch | Side | 1 | 1 | — |
| A hole in the nets | Side | 1 | 1 | — |
| The borrowed hour | Main | 1 | 3, 5, then 9 | — |
| The two seals | Special | 1 | 6 for Glassroot, 10 for Stormglass | — |
| Each companion quest | Ability | 5 | 7 | 7 after completion |

The current story stage or remaining seal determines the recommendation. The journal compares that value to the party’s actual level. Enemy stats and rewards stay fixed. An ability quest can be locked, available, active, waiting for a future story update or complete. A completed quest and a usable move are separate checks.

Wolf’s scripted interception works at levels 5 and 6. The command stays locked until level 7. An early victory records completion, displays remaining XP and keeps memories accessible. Crossing level 7 activates earned abilities once in either pace. Reaching the level without completing the quest grants nothing.

Run `node tests/verify.cjs --smoke`. The quests suite covers both paces, save transfers, turn-ins, seal order and unlock boundaries. The duty suite plays 30 seeded encounters at each of levels 5, 6, 7 and 10. These scripted wins test feasibility and availability. They do not measure casual difficulty.

For a mobile check, use Menu → Quests → Personal quests at level 5. Accept Wolf’s invitation and record the opening. Test an early win, reload, then cross level 7. For upgrades, start in pace.html and open update-quests.html online. Reopen a legacy bookmark offline after setup and check the active slot and learned abilities.
