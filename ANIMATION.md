# Permanent animation standard

Reserve the detailed proportions and shading of Mountain Pass and Farewell Revision 1 for dedicated story cinematics. Cutscenes staged on a playable map, including the Copper Kettle inn introduction, keep the map’s chibi sprites. Combat retains its existing battle art, including scripted attacks and interventions. All three styles use frame-by-frame whole poses in pixel art. A transition between modes changes the art style with the scene.

Every new or revised animation in Sections of the Crystal follows the frame-by-frame pixel art standard. Use Wolf’s Farewell Revision 1 in The Weight of Duty (6J.1E.1b) as the full-body motion benchmark for all cutscenes and general sprites. See [the release notes and inspection frames](tests/DUTY.md). Match the crisp silhouettes, controlled pixel shading, expressive weight shifts, stable scale and grounded movement. Use the eagle in Suspense’s quest as a further reference for creature flight.

Each change in action requires an authored whole pose, including all visible clothing, equipment and held objects. This applies at source and at runtime. Do not assemble or animate isolated limbs, heads, mouths, wings or other moving sections, including via skeletal rigs, procedural joints or tweening baked into frames. A rendered sheet alone cannot demonstrate compliance. Check source cels side by side and in motion. Draw each non-character object, effect and interface animation as complete pixel frames at its own scale. Keep the simpler silhouettes of map sprites readable at their own scale.

The rule also covers existing assets. Track exceptions for staged replacement when reviewing older scenes. Reusing a legacy sprite in a new sequence requires checking it against this standard.

## How to draw motion

- Draw the entire visible pose for each change of action. Plan the line of movement from the planted foot through hips, shoulders, hands and face. For creatures, follow the spine, paws, wings and tail. A still pose can hold for several frames.
- Keep the silhouette, anatomy, palette, pixel size and anchor consistent across frames. Draw changes of angle, foreshortening and expression directly into the cel. Never pivot, stretch, warp or interpolate separate body parts. For portraits, swap complete expression cels.
- Keep props in the grip from anticipation through contact and recovery. Draw the weapon angle and hand placement together. Animate released props, shadows and effects on the same discrete timeline.
- Place art on whole pixels at the native scene resolution with nearest-neighbor rendering. Keep the pixel grid stable during camera movement and resizing. Use discrete pixel frames for light, motion trails, impacts and scenery. Whole sprites may travel between positions with poses appropriate to the motion.
- Give each ability original character-specific poses. Shared idle and transition frames are fine. Choose frame counts for clarity, personality and timing. Holds, still illustrations and quiet pauses are intentional tools.

## Coverage and checks

| Area | Review at game scale |
| --- | --- |
| Cutscenes, dialogue, flashbacks, memories and previews | Check entrances, reactions, expression changes, prop transfers, framing and the final pose while awaiting input. |
| Combat, transformations and summons | Check attacks, defense, items, abilities, hit reactions, knockouts, revivals and victory poses. Match hits and healing to the visible contact frame. |
| Enemies, mini-bosses and bosses | Check full silhouettes through idle, telegraph, attack, stagger, phase change and defeat. Keep warnings readable and large sprites in bounds. |
| Party leaders, followers and every walking map sprite | Test every supported direction, starts, stops, turns, stairs and transitions. Match stride to travel so planted feet stay grounded. |
| Every NPC, animal and companion | Check idle, work, interaction and travel loops. Draw complete gait or wingbeat poses, including takeoff and landing where applicable. |
| Towns, interiors, dungeons, overworld and every other map | Check doors, chests, traps, puzzles, water, fire, foliage, weather and moving scenery. Verify loop seams, layering, collision and interaction timing. |
| Effects and animated game art throughout the UI | Check slashes, roses, spells, particles, markers, icons and transitions for discrete pixel frames and clean transparency. |

## Before release

1. Inspect the full sequence frame by frame, then at normal speed. Check contact, weight, grip, foot planting, recovery and the loop boundary. Catch stray pixels, clipping, unwanted backgrounds and detached parts.
2. Test in context on a small landscape phone layout and at other supported sizes. Check camera movement, foreground overlap and dialogue panels. Confirm equivalent rendering wherever the animation is replayed.
3. Test reduced motion, manual advance and skip where supported. Preserve readable key poses, battle cues, timing, controls and quest outcomes.
4. Record the scenes checked, representative frames, remaining exceptions and the next repair in the phase review. Resolve regressions in changed sequences before release.

## Phase 6J · Level 7 cinematic review

| Order | Scene | Proposed work |
| --- | --- | --- |
| 1 | Wolf · The Weight of Duty | Wolf’s 20 axe poses shipped in 6J.1A. The shield bearer’s 24 poses shipped in 6J.1B. 6J.1C coordinates both fighters against the fox and beetle. 6J.1D sets the benchmark with the farewell, walks, full clerk handoff and Wolf’s reaction. 6J.1E.1 adds the Mountain Pass v6 rescue and memory. See the [Wolf scene review](tests/DUTY.md#wolf-scene-review) before the attack pass. |
| 2 | Lily · A Dance Unfinished | Replace separate limbs and mouth changes. Keep the full stumble and feet within the red-cord scene. |
| 3 | Keanu · A Recipe for Disaster | Add distinct takeoff, tuck, apex and landing poses to the mill leap. |
| 4 | Ermagerd · Forbidden Ink | Show strain and recovery at the crate and a deliberate turn toward the document. |
| 5 | Suspense · The Call of Frostpine | Redraw the Hollow Warden’s reach and bottle handoff. Retain the complete eagle wingbeat. During this review also revise the Golden Chimpanzee’s Miracle Banquet. Use combat-scale whole poses for transformation, fruit throws, follow-through and recovery. Check each fruit landing against the healing and barrier cues. |

Review each proposed revision before replacing the corresponding game art. The table distinguishes completed and planned repairs.

## Story scene art direction

Mountain Pass v4 is the approved reference for human proportions and for the level of sprite detail across heroes, supporting characters, NPCs, creatures and bosses. See [Story-Scene-Standard.png](Story-Scene-Standard.png). Wolf’s Farewell Revision 1 remains the reference for complete frame-by-frame acting.

- Compare characters at the same camera scale. Use Wolf’s standing and walking poses with the travelers to judge head size, face, shoulder span, torso and legs. Account for posture, clothing and armor. Preserve each character’s intended build and height.
- Compare all roles with the travelers and Hollowfang Ravager for pixel density, colored outlines, grouped shading, highlights, material texture and lighting. Keep each subject readable on a phone. Preserve the simpler map style outside story scenes.
- Check held props, feet, silhouettes and faces at native size and in the actual wide shot and close-up. Keep the shield bearer unidentified, with closed visor, silver armor, cobalt cape and gold-cross shield. The v6 memory uses the first silver-armored salute sprite, with the smaller helmet and longer limbs.

## Wolf across story scenes

Use [Wolf’s reference sheet](Wolf-Story-Master-v2.png) for his face and build. Farewell and Axe and Shield establish his younger appearance. Frostpine Overlook sets his present-day Black Paladin armor, gold trim, cobalt cape and shield. Brace the shield from behind. Show the armored forearm meeting the shield at mid-height, with the gripping hand hidden. Use 86 pixels of standing height in the pass. Compare the stop and memory frames in Mountain Pass v8 to the Overlook dialogue at equal scale. Keep chibi map and battle art separate.

## Hollowfang Ravager

Use [Version C](Ravager-Reference.png) throughout the pass and battle. Scale all eight full poses against the standing cel at 1.6 times Wolf’s standing height. Preserve the paw line and allow the crouch to lower the head naturally. Use the combat atlas and its existing tint in both scenes. The ordinary frost wolves keep their original size and colors.

## Ermagerd across story scenes

Use Ermagerd’s detailed Frostpine Overlook appearance in Wolf’s The Weight of Duty as the master for dedicated story scenes. The source is [overlook.png](overlook.png), entries 8–15 of overlookRects. Pose 9 sets his standing silhouette and face. Match his build, wide curved violet hat, gold edging, clasp, cape embroidery, tunic, belt and boots. Use whole poses, including the hat and cloak, at the scene’s pixel scale. Draw new full-body poses for actions missing from the set. Keep combat and map sprites in their existing styles.

### Sprite references by scene

Choose one category per shot for the whole cast, including NPCs. Keep that scale and style through reactions, entrances, exits and camera changes. Dialogue portraits and backgrounds are independent. Use the same rules for exported previews. Look up the file and cell with resolve(scene, name) in tests/sprite-masters.cjs. Add new scenes there before production.

- Map scenes use chibi sprites even during important dialogue. Frostpine Inn uses lodge poses 8–11 on the second strip for Ermagerd and walk-v6 row 2 for his exit.
- Dedicated story cinematics use detailed actors. The Frostpine Overlook references are Wolf pose 0 and Ermagerd pose 9. Leave missing references pending until selected. Never substitute another category.
- Combat uses battle poses throughout attacks, reactions and interceptions. Keep Ermagerd’s stable idle pose 1.

Run node tests/sprite-masters.cjs and node tests/actual.cjs before approving a preview. Review the full cast at game scale.

## Quest benchmark · The Weight of Duty · 6J.1F

For every new or revised quest, name the scene category before drawing the cast. Use the same master for a character across scenes of that category. Use the whole quest as the comparison set, including entry, reaction, action, recovery and exit. Compare matching poses side by side at gameplay scale.

| Reference shot | Category | What to match |
| --- | --- | --- |
| Frostpine Inn | Chibi map | Match Wolf and Ermagerd to the seated guests and the room. Keep head scale, hat, clothing and height consistent from conversation to walking. |
| Southern Gate, Farewell, Mountain Pass and Overlook | Detailed story | Use Wolf, Ermagerd, the shield bearer and travelers as human references. Compare head size relative to torso, shoulder width, hip height, reach, knee position and full leg length at the same depth. Keep each character’s build and silhouette. Preserve younger Wolf’s black and crimson armor. |
| Ravager battle, first interception and Guardian’s Intercession | Combat | Use battle bodies, held props, planted feet, contact shadows and a shared snow surface. Leave the floor only during authored airborne actions. Match the Ravager’s eight poses and palette across shots, with standing height 1.6 times Wolf’s at equivalent depth. |

The remembered shield cuts from battle to a dedicated story memory and back. Switch the cast together at the cut. Keep each dialogue cue on manual advance. Time the interception to the actual hit and resume the player’s battle. Keep previews, reduced-motion poses and journal replays consistent with the corresponding scene.

Before integration, record each master sheet and cell in tests/sprite-masters.cjs. Review missing story references separately. Compare a full-height neutral pose, a reach and a stride against the benchmark cast before adopting any new story master. Check the feet and hands against the environment and held objects, including during camera changes. Preserve individual body types and age differences.

Run node tests/verify.cjs --smoke, node tests/actual.cjs and node tests/quest-render.cjs. The last two use @napi-rs/canvas. Set QUEST_REVIEW to an existing output directory for battle and gate inspection frames. Check touch controls on a landscape device separately.

## Lily · A Dance Unfinished · 6J.2A

Use lily-story-v6.png for detailed story scenes. The 4 × 2 sheet uses 144 × 144 cells. In reading order the poses are neutral, conversation, plié, arabesque, frustration, embarrassment, remorse and resolve. Match cell 0 for height, build, gold glasses, fine mustache, separate goatee and soft highlights. Lily is the shortest party member. Match the pixel scale of Wolf and Ermagerd at equal depth.

Seven steps uses still full-body reactions for Young Lily in live dialogue and replay. Keep the existing manual Next control. Preserve map art in Meridian and combat art for Encore. 

## Meridian Dance Academy · 6J.2B

Use meridian-academy.png as the staging and cast reference for the instructor, Young Vela and the students. Keep the teal curtains and clear floor. The approved rehearsal uses Revision 6 cells 0, 1, 2 and 3. Hold cell 3 for both final lines. Keep the supporting shoe at y=509 in the 1280 × 720 composition, above the panel at y=554. Check the raised toe, extended arm and shoe after each cut.

Manual Next advances five stills inside act 2, cue 7. Keep the cue numbers stable for saved retorts. Check live play and journal replay, then return to the existing narrated stumble. A physical landscape phone check remains open. Review the pianist and full-body eighth step before adding motion.

## Cinematic dialogue illustrations · 6J.2D

Use this fourth category for selected reveals, emotional turns and character comedy in the main story and character quests. Keep routine conversations in their existing format. Stage physical action with discrete full poses. Cut to a complete illustration for the expression or detail that changes how a line reads. Hold for manual advance. Check live and journal playback, long pauses, reduced motion, small landscape text and missing media.

The Gilt Card is the reference. In gilt-art.webp the seven plates follow giltPanels in reading order. Plate 3 establishes young Lily’s plum hair, gold glasses, slight mustache, build and coat. Plate 5 establishes young Vela’s auburn bun, ribbon and teal dress. Plate 2 establishes the stranger’s hat, teal coat and the ballet card. Check plates 4 and 7 for continuity. Keep illustrated masters separate from sprites. Leave other characters pending until approved.

Review all 16 whole-frame handoff poses starting at y=1260, in two rows of eight with a 320 by 312 stride and 312 square frames. Check the closing door, bow, both hands meeting at the card, release and raised card. Reduced motion uses frame 10 (zero-based). The four original memory rows each have two manual stops. The score follows the stops. The following evening stays in its existing presentation.

## Wolf · Master D and The Shield That Came Home · 6J.1G.1

[Wolf across both eras](wolf-illustration.webp) sets the facial angles, build, axe, cape and shield. [Wolf’s expressions](wolf-expressions.webp) uses four columns with younger Wolf in the top two rows and the present-day paladin below. These are reference sheets only. The game caches the [three finished panels](wolf-home.webp). Use those panels as the final color reference for younger Wolf, with black metal beneath deep crimson plates at the collar, arms and waist. Keep the friend’s visor closed and leave their fate open.

At the southern gate, retain the full farewell walk, then hold on the remembered smile. Play the clerk's complete placement clip before the dented rim and Wolf's face. Use the original speech text and manual advance for each cut. The original score and story poses back the two reaction shots if art is unavailable. The farewell plate falls back to the mutual salute. Keep the journal sequence identical.

Run node tests/shield-return.cjs alongside tests/actual.cjs and tests/quest-render.cjs. Use WOLF_REVIEW for a local contact sheet. Review cue order, frame 232 at contact, late art after Next, saved quest state and reduced motion. Physical phone verification is pending.

## Wolf · The Dent · 6J.1G.2

After the Guild close-up, hold four illustrated panels on manual advance. The quiet bench, axe on its hooks, first morning of shield practice and present-day thumb on the dent replace the single narrated gate cue. Retain the original three sentences. Keep the last shot until a player chooses to continue, replay or go back. The following line belongs to Ermagerd at the gate.

Use the approved Wolf illustration masters for both eras. Test with node tests/dent.cjs and node tests/shield-return.cjs. DENT_PREVIEW accepts a contact sheet output path. Check that the axe and boots fit, and the dent remains visible. Confirm the player can return to the preceding close-up without changing quest state.

## Wolf · Axe and Shield · 6J.1G.3

Keep the original sparring action through the block and the animated salute and departure after the exchange. Between them use the five approved Guild illustrations for six manual cues. Back returns to the previous line, Replay begins the exchange again, and Next after the last line continues to the two assignments. Keep the existing score boundaries and the unidentified speaker label.

Use banter-1.webp as the closed-visor reference for the shield bearer. Match the proportions, silver armor, cobalt cape and gold-rimmed shield in banter-3.webp and banter-4.webp. In banter-2.webp use the final enlarged double axe, with the shaft, ruby and spike on the same axis. The knight steps in front of Wolf for the last line.

Run node tests/banter.cjs with the quest, shield-return, dent and offline checks. Confirm full art fits, the shared fourth panel carries two speakers, and the exchange doesn't alter quest or journal progress. Verify touch targets on a physical landscape phone separately.

## Wolf · The Mercenary’s Accusation · 6J.1G.4

Keep Frostpine Inn in chibi poses through Wolf’s reply about the Guild firing the mercenary. Use four manual illustrations for the accusation, shield grip, Ermagerd’s silent reaction and Wolf’s reply. The mercenary speaks over the first three panels. Hold until the player advances, then return to the chibi walkout at frame 693. The four cuts share the inn score. Verify both quest and journal paths with node tests/accusation.cjs.

## Wolf · Frostpine Overlook · 6J.1G.5

Keep frames 0–143 of the original overlook opening. Follow with nine manually advanced illustrations, summit-0.webp through summit-8.webp, using the original dialogue and music cues. Wolf stands ahead of Ermagerd in the final panel, recalling the shield bearer in banter-4.webp. Preserve the ability reveal after the last line, the story checkpoint and read-only Journal playback. Run node tests/summit.cjs and node tests/offline.cjs. Check touch targets and dialogue fit on a landscape phone.
