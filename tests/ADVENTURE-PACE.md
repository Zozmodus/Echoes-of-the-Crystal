# Adventure Pace · Build 6B.1A

Select a pace at New journey or use Menu → Options → Adventure Pace outside combat. Standard gives the original XP. Story multiplies total battle XP by 1.5, rounding half points up once per victory. Two Rimefangs give 255 XP together. One gives 128. The victory panel separates the bonus and shows progress toward the next level.

Both modes share enemies, ability requirements, equipment, gold, drops and SP per level. The encounter frequency setting is independent. Practice, defeat, withdrawal and the zero-XP Wolf quest battle do not grant bonus XP.

Run `node tests/verify.cjs --smoke` from the repository root. The pace checks cover selection, legacy defaults, malformed settings, import, independent slots, battle locks, reward rounding, duplicate victory calls and multi-level advancement. The chapter tests run minimal and optional routes in both modes.

For browser checks, open an older duty.html installation with a completed Wolf save. Use update-pace.html online. Confirm Standard and the retained ability. Change the autosave to Story, go offline and reopen time-bandit.html. Compare against an unchanged manual slot. Check portrait and landscape controls and tests/mobile.html.

This release establishes a pacing option. Measure actual time and economy across full routes during Phase 8 before final tuning.
