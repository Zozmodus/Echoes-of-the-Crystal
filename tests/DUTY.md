# Build 6B · The Weight of Duty

From level 5 (440 XP), with level 7 recommended, open Menu → Quests → Ability → Wolf. Record the invitation at any inn. A 6A save with the opening recorded can go straight to Frostpine. Use Walk to objective again after a map change. The HUD objective opens Wolf’s entry.

1. Meet the dismissed Guild member at Frostpine inn.
2. Go to the southern gate for Wolf’s memories. Replay the battle with Replay memory. Reduced motion holds the shield block.
3. Find the overturned wagon two tiles south of Frostpine. The Hollowfang Ravager marks a vulnerable target and ignores Taunt on Savage Pounce. Shaken Resolve halves gains, carrying fractions forward, and blocks counters until Wolf remembers the shield. The first intervention grants full Resolve and covers the marked ally automatically.
4. Win to earn Guardian’s Intercession. Normal use requires level 7 (820 XP). Defeat restores supplies. Escape spends used items. Both leave the encounter available. Victory consumes used items and grants the technique without spending SP or advancing the chapter. The journal can replay the inn meeting, gate and overlook.

Before 6J.1E.3c, the 18 casting cels and 12 interception cels used Wolf’s existing action atlas with discrete shield and impact effects. The flashback preserves the concealed shield bearer. Build 6J.1A uses a separate 5 × 4 atlas of complete 320 × 180 young Wolf cels including the axe, trails and snow. Build 6J.1B adds a 6 × 4 atlas of complete shield poses. Build 6J.1C replaces the live duel staging with the approved coordinated sequence. Reduced motion and the Ravager memory hold the block. The bearer counters and steps clear before Wolf strikes. Guardian’s Intercession holds Wolf’s own low brace for two frames. The farewell holds a still tableau pending the walking pass. The Ravager uses a separate palette and attack timing on the Rimefang atlas.

## Checks

Run `node tests/verify.cjs --smoke`. The duty suite checks journal navigation, autosaves, retries, escape, victory, casting, cooldown, combined damage, separate barriers, the Resolve cap and knockout cleanup. It plays 30 seeded fights each at levels 7 and 10 with ordinary ability rotations. These are scripted victories, not a player win-rate estimate.

In a browser, check the dialogue, both attack sequences, the protected ally crest and the ability picker. Upgrade an installed 6A build with update-duty.html, wait for offline readiness, then reload a legacy entry offline and compare saves. Run tests/mobile.html separately for layout coverage.

## Phase 6J.1C · Axe and Shield (archived)

The gate sequence plays 228 whole frames at 24 fps on a 384 × 216 canvas. Inspect zero-based frames 52 (fox hit), 115 (interception), 135 (counter), 154 (clearance), 183 (overhead) and 227 (hold). The conversation waits for manual advance. Confirm that Replay memory restarts the sound once, leaving stops it, and reduced motion displays a silent brace. Reload a Sentinel bookmark offline after installing the update.

The source is the approved Axe-and-Shield.html frame viewer and its companion sound mix. The PNG stores unique 8 × 8 tiles in its first 1,400 rows. Each frame has a 48 × 27 tile map in row-major order in the remaining pixels, with the tile index encoded in red and green, high byte first. Keep the map opaque and lossless. Changing the art requires repacking the tiles and checking decoded RGBA against the source frames. The MP3 is a 112 kbps stereo copy of the demonstration audio.

## Phase 6J.1D · Wolf’s Farewell v3

Use the southern gate conversation in The Weight of Duty and replay it through Quests → Ability → Memories. Inspect the five manual beats after the axe joke. Check the salute at frame 68, separate walking cycles at 132, shield contact at 232, empty hands at 242 and Wolf’s bowed posture at 321. His friend is missing. The name and fate remain unknown.

The 480 × 200 scene at 24 fps uses whole pixel poses. The game draws its own dialogue. The first 1,128 rows of farewell.png store lossless 8 × 8 tiles in the same format as Axe and Shield. The remaining rows encode 528 maps of 60 × 25 tiles each. All 528 decoded RGBA frames in sequence matched the approved scene source (SHA-256 212a2256c04589c2055434418970e5d7eed591f24bee9d0d2a366d86ab039f3f). Each clip uses the matching interval from farewell.mp3.

Run node tests/verify.cjs --checks-only. Check pause and resume, fast Next, Back, replay and silent stills on a landscape phone. Reopen a Duet bookmark offline. The mountain pass and awakening are the next legacy sequence for revision.

## Phase 6J.1E.1 · The Mountain Pass

The Mountain Pass uses a 480 × 200 stage at 24 fps. The original size of Wolf is retained. The 16 poses each for Wolf, the pair of travelers and the Ravager share a sheet with the background and one anonymous salute. Use the [visual reference](../Story-Scene-Standard.png) for body proportions, material shading and the friend’s smaller closed helmet. The original shield bearer appears as a held memory, with the fade applied to the entire image.

Inspect the wreck at frame 35, the rescue at 112, the warning at 340, the salute at 381 and the hesitation at 497. Compare the final briefing with frame 497. There are 528 uncaptained frames. A local Canvas render matched the v6 source across all frames. The concatenated RGBA SHA-256 was 8c300870db5039d717c5def39c694ffc2d85df917aaf70c9dff35d909ecf5190. The game supplies its own dialogue and controls. Check Next, Replay memory, Back, tab changes, reduced motion, and reloading a Farewell bookmark offline. The phone layout still needs a device check.

## Wolf scene review

These are proposals for visual revisions. Keep existing story beats and character identities. Review each scene before replacing its art.

1. **Southern gate and Guild hall · Revision 1 shipped in 6J.1E.1b.** Compare the salute at frame 68 with the pass memory, the departures at 132, shield contact at 232, release at 242 and Wolf’s held reaction at 360. All 528 game frames matched the source at 480 × 200. The new farewell-poses.png cache key prevents stale artwork on upgrade. The Guild confirms a disappearance. Physical phone verification remains open.
2. **Axe and Shield · Revision 2 shipped in 6J.1E.1c.** The 480 × 200 gate scene uses partners.png and shared Farewell poses. All 588 frames matched the preview before captions. Inspect frames 52, 115, 135, 154 and 183. The six dialogue clips begin at 228, 308, 350, 390, 450 and 496. Test manual advance into Farewell, interrupted audio, silent stills and replay. The battle memory retains the original 384 × 216 block below the new poses. Physical phone testing remains open.
3. **Frostpine Inn · Revision 3, 6J.1E.1d.** All 816 game frames across seven manual beats matched the preview before captions. Check seated patrons at 30 and 110, opaque hat and robe at 211 and 581, and the exit at 740. Only Frostpine uses the lodge map. Physical phone testing remains open.
4. **Frostpine Overlook and Mountain Pass v8 · 6J.1E.1e.** Compare the shield grip at pass frames 315, 381 and 497 to overlook frames 104, 268 and 783. Use the same bowed pose at the pass and the overlook. Verify all 528 and 816 frames against the demo hashes in tests/actual.cjs. Review the separate finale and Memories paths. Physical phone checks remain open.
5. **Copper Kettle opening and shared scenes.** Keep the chibi map style. Check Wolf beside Ermagerd and the rest of the cast, particularly the stairs, shield placement and closet reveal. Preserve the camera, seating, actor positions and manual dialogue. Review the opening independently to avoid changing its timing during the personal quest pass.

Use size-matched contact sheets and short previews at phone scale. Check the witness flags, Memories, interrupted playback and quest rewards after each approved revision.

### Hollowfang Ravager · 6J.1E.2

Review the bounds at frames 174 and 186, the low warning at 237, the crystals at 268, Wolf entering at 312, memory at 381 and the final hold at 497. The wider warning shot preserves the travelers and the full crystal silhouette. The five clips still total 528 frames. The 36-step battle attack reaches the marked lane at step 18 and returns to its anchor at 35. Test all five lanes, party-wide strikes, reduced motion and the separate interception shot. The next review covers Guardian’s Intercession. Physical phone testing remains open.

### The Remembered Shield · 6J.1E.3a

On the first Ravager attack, show 480 frames at 24 fps. Check the crouch at 39, southern gate at 93, young Wolf at 175, the shield bearer passing Wolf at 277, raised shield at 306, matched crosses at 316 and 343, Wolf looking up at 419 and his brace at 448. The sequence uses the existing story atlases and remembered.mp3. Its caption timings are independent of the map dialogue controls.

Run node tests/actual.cjs to check the artwork, pause, visibility, audio offset, double skip and unavailable music. With reduced motion, check the silent key poses. Completing or skipping leads back to the same enemy turn. The protected ally, trial unlock, Resolve and damage rules remain unchanged. Physical phone verification and low-storage installation remain open. Review the first shield impact next.

### First interception · 6J.1E.3b

Run node tests/actual.cjs with @napi-rs/canvas. The 96 frames of the combat area must match revision 2 with Ermagerd marked. Check all four ally sizes. At 24 fps, frame 40 applies the 40% split before personal barriers. A 100 damage hit with 5 barrier on Wolf and 7 on the ally costs them 35 and 53 HP. Check a double skip, a skip after contact, a dropped animation frame and reduced motion. Repeat interceptions keep the short block.

### Guardian’s Intercession · 6J.1E.3c

Check the gold shield over the selected ally and the return to formation. The four scenes run at 30 fps for 45, 27, 30 and 33 frames. Test Rimefang, Vesperling and Voltara against all four allies. The spell animation on Vesperling preserves the original damage and counter types. Only the linked ally shares damage with Wolf. Multiple packets on one target still count as a single target. Barriers apply to each recipient after the split. Run node tests/actual.cjs to check the four reference sequences and hit times.

### Complete quest review · 6J.1F

Check five Southern Gate exchanges, two before the Guild memory and three after it. The 648 frames use the Overlook actors with manual holds and a separate score. Confirm replay starts from the chosen exchange. Check the snow beneath both ranks, Lily’s landing and spins, and Wolf’s lane during the attack. Test the first interception and subsequent cover for each marked ally. Preserve the defeat, escape, retry and permanent victory unlock paths. The quest is the three-category benchmark in ANIMATION.md.
