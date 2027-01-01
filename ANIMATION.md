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
