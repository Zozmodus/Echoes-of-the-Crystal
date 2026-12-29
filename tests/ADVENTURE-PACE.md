# Adventure Pace · Build 6B.1A.1

Select a pace at New journey or use Menu → Options → Adventure Pace outside combat. Standard gives the original XP and gold. Story multiplies total enemy XP and gold by 1.5, rounding half points up once per victory. Two Rimefangs give 255 XP together. One gives 128. The victory panel separates the bonus and shows progress toward the next level.

Both modes share enemies, ability requirements, equipment, prices, drops and SP per level. The encounter frequency setting is independent. Practice, defeat, withdrawal and the zero-XP Wolf quest battle do not grant bonus XP or gold. Seal bonuses, chests and quest payments remain fixed.

Run `node tests/verify.cjs --smoke` from the repository root. The gold checks cover all ten enemies, group rounding, both seal encounters and rematches, save totals, fixed rewards and independent rates. The pace checks cover selection, legacy defaults, malformed settings, import, independent slots, battle locks, reward rounding, duplicate victory calls and multi-level advancement. The chapter tests run minimal and optional routes in both modes.

For browser checks, open an older quests.html installation with a completed Wolf save. Use update-gold.html online. Confirm the previous pace, balance and retained ability. Change the autosave to Story, go offline and reopen time-bandit.html. Compare against an unchanged manual slot. Check portrait and landscape controls and tests/mobile.html.

This release establishes a pacing option. Measure actual time and economy across full routes during Phase 8 before final tuning.
