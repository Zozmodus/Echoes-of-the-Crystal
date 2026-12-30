# Build 6B · The Weight of Duty

From level 5 (440 XP), with level 7 recommended, open Menu → Quests → Ability → Wolf. Record the invitation at any inn. A 6A save with the opening recorded can go straight to Frostpine. Use Walk to objective again after a map change. The HUD objective opens Wolf’s entry.

1. Meet the dismissed Guild member at Frostpine inn.
2. Go to the southern gate for Wolf’s memories. Replay the battle with Replay memory. Reduced motion holds the shield block.
3. Find the overturned wagon two tiles south of Frostpine. The Hollowfang Ravager marks a vulnerable target and ignores Taunt on Savage Pounce. Shaken Resolve halves gains, carrying fractions forward, and blocks counters until Wolf remembers the shield. The first intervention grants full Resolve and covers the marked ally automatically.
4. Win to earn Guardian’s Intercession. Normal use requires level 7 (820 XP). Defeat restores supplies. Escape spends used items. Both leave the encounter available. Victory consumes used items and grants the technique without spending SP or advancing the chapter. The journal can replay the inn meeting, gate and overlook.

The 18 casting cels and 12 interception cels use Wolf’s existing action atlas with discrete shield and impact effects. The flashback preserves the concealed shield bearer. Build 6J.1A uses a separate 5 × 4 atlas of complete 320 × 180 young Wolf cels including the axe, trails and snow. Build 6J.1B adds a 6 × 4 atlas of complete shield poses. The bearer intercepts the monster as Wolf recovers from the overhead strike. Reduced motion and the Ravager memory use pose 15. Pose 21 delivers the counter. Guardian’s Intercession holds Wolf’s own low brace for two frames. The farewell holds a still tableau pending the walking pass. The Ravager uses a separate palette and attack timing on the Rimefang atlas.

## Checks

Run `node tests/verify.cjs --smoke`. The duty suite checks journal navigation, autosaves, retries, escape, victory, casting, cooldown, combined damage, separate barriers, the Resolve cap and knockout cleanup. It plays 30 seeded fights each at levels 7 and 10 with ordinary ability rotations. These are scripted victories, not a player win-rate estimate.

In a browser, check the dialogue, both attack sequences, the protected ally crest and the ability picker. Upgrade an installed 6A build with update-duty.html, wait for offline readiness, then reload a legacy entry offline and compare saves. Run tests/mobile.html separately for layout coverage.
