# Sections of the Crystal

## Character progression and skill development

### Wolf expansion backlog

Explore Packmaster and spectral wolves, Perfect Guard for predicted hits, limited barrier overflow, rare shield mastery, support affinity with Nell and Oro, partial Resolve spenders and combined techniques. Check counter loops and the value of holding 20 Resolve before introducing these.

### Lily expansion backlog

- Explore Scarlet Cyclone for multiple enemies, Thousand Roses as a Rage spender, Dance of Misfortune for accuracy penalties after misses, Royal Masquerade as a temporary stance and coordinated attacks with other heroes. Keep these separate from Encore.

- Explore Treasure Hunter as a third specialization with stealing, rare drops, Luck and evasion.
- Reward specific dance sequences and consecutive successes with dance combinations and Perfect Performance.
- Reserve Encore for the character quest. Explore partial and full Rage finishers.
- Animate Curtain Call as an original frame-by-frame finishing flourish on a defeating blow.
- Explore affinity bonuses with Pip, Oro and Tavi, plus weapon mastery for future weapons.

### Release plan

| Phase | Status | Work and acceptance checks |
| --- | --- | --- |
| 1 | Implemented | Award each hero SP from shared party levels. No repeatable SP from battles. Show exact level rewards and next threshold. |
| 2 | Implemented | Free individual refunds, full resets, prerequisite previews, stat and ability comparisons, Apply and Cancel. Test high-level allocations in Battle Lab. |
| 3 | Implemented | Unlock every existing core combat ability permanently. Migrate old saves and imported journey codes. |
| 4A | Implemented | Show Attack and Magic Attack separately for passive skills and weapons. Use actual totals in equipment summaries. Preserve level growth, shields, combat scaling, saves and SP costs. |
| 4B.1 | Implemented | Wolf · Bastion and Retaliation. Refund previous Wolf allocations once per legacy save. Keep 24 SP and mixed paths. |
| 4B.2 | Implemented | Lily · Precision and Frustration. Preserve 50% base accuracy, miss-only Rage and the 20-point cap. Return Lily’s prior SP once per legacy build. |
| 4B.3 | Implemented | Keanu · Caado Mastery and Bottomless Appetite. 20 passives, one-time Keanu refund, targeted meals and intentional sleep. |
| 4B.4 | Implemented | Ermagerd · Arcane Destruction and Forbidden Knowledge. One-time refund for old builds. |
| 4B.5 | Implemented | Suspense · Wild Healer and Beast Guardian. One-time SP refund for previous Suspense builds. |
| 4C.1 | Implemented | Mobile skill layout, branch filters, tier markers, inspect before spending, per-hero scroll positions and pending changes. |
| 4C.2 | Implemented | Explain every unmet requirement, highlight either qualifying skill, jump to missing tiers and preview the minimum SP needed. |
| 4C.3 | Implemented | Show immediate stat and ability changes with 0, 10 and 20 resource comparisons for all five heroes. |
| 4C.4 | Implemented | Add undo, redo, branch resets and unsaved change warnings. Explain dependent refunds before applying. |
| 4C.5A | Implemented | One release with hidden Developer Tools, isolated Battle Lab and optional local preference. |
| 4C.5B | Implemented | Show full current skills, hint at the next tier and conceal distant skills and undiscovered capstones. Keep respecs free. |
| 4C.5C | Implemented | Preserve the complete character guides, permanent abilities, free respecs and 0/10/20 forecasts. Hide future moves and forms until unlocked. Restrict animation and formation viewers to the Battle Lab. |
| 4C.5D | Implemented | Keep 0/10/20 accessible. Compare combat against forecasts across thresholds. Show capped barriers, cooldowns, Defend outcomes, wake HP, first ticks after casting and drain limits. |
| 4C.5E | Implemented | Save format 1, legacy migration, per-hero repair, recovery save, import review, storage warnings and practice guards. |
| 4C.6A | Implemented | Reuse two refined glyphs per hero, with text indicators, thin gold mastery accents and no separate capstone art. |
| 4C.6B | Implemented | Show remaining XP and SP arithmetic, jump to new or affordable skills, keep 48px primary controls and offer side-by-side inspection when space permits. |
| 4C.6C | Implemented | Shorten purchase and single refund flows, confirm dependent refunds, group combat details and support system or reduced interface motion. |
| 4C.6D | Validation | Verify real phone layouts, orientation changes and offline updates alongside the regression pass. |
| 4C.7A | Implemented | Validate the 100 nodes, 10 tiers, discovery, SP, dependencies, individual refunds, mastery swaps and permanent moves. |
| 4C.7B | Implemented | Compare both specializations, mixed builds and an unspent baseline across five heroes and five checkpoint levels. |
| 4C.7C | Device validation | Run [the browser checks](tests/mobile.html) and test touch, installed launch and resume on Android and iOS. |
| 4C.7D | Implemented | Run the [dependency-free test suite](tests/README.md) before deployments. It stays outside the player download. |
| 4D.1 | Implemented | Wolf · Check all 20 passives, active and passive barriers, Resolve, counters, cooldowns and finishers against combat. See [Wolf checks](tests/wolf.js). |
| 4D.2 | Implemented | Lily · [Combat checks](tests/lily.js) cover accuracy, Rage, Prima Donna, crits, healing, barriers, KO, revival and cooldowns. |
| 4D.3 | Implemented | Keanu · [Combat checks](tests/keanu.js) cover effective Hunger, Field Lunch, sleep, wake, rested stats, turn order, support bonuses and cooldowns. |
| 4D.4 | Implemented | Ermagerd · [Combat checks](tests/ermagerd.js) cover direct spells, ordered effect damage, Instability, Overload releases, enemy groups and Vesper’s rewind. |
| 4D.5 | Implemented | Suspense · [Combat checks](tests/suspense.js) cover all 24 form orders, four awakenings, regeneration, healing, barriers, ward overlap and party interactions. |
| 4E.1 | Implemented | [Combat baseline results](tests/BASELINE.md) cover encounter baselines at levels 1, 3, 5, 7 and 10. Compare unspent, specialist and mixed builds with identical equipment, supports and encounter inputs. |
| 4E.2A | Implemented | [Wolf measurements](tests/WOLF.md) cover all 20 passives, Resolve income, counters, barriers, hold and both finishers at full and reduced HP. |
| 4E.2B | Implemented | [Lily measurements](tests/LILY.md) · Compare Precision, Frustration and mixed paths. Measure time to 15 and 20 Rage, misses, critical damage and turns available after activation. |
| 4E.2C | Implemented | [Keanu measurements](tests/KEANU.md) cover Hunger, skipped and rested turns, Field Lunch, support swaps and 20 passives. Recheck the level 7–10 damage gap against survival gains in 4E.3 and 4E.4. |
| 4E.2D | Implemented | [Ermagerd measurements](tests/ERMAGERD.md) cover all 20 passives, repeated Overload, effect duration, Vesper’s rewind and emergency Meditation. |
| 4E.2E | Implemented | [Suspense measurements](tests/SUSPENSE.md) cover all 24 chain orders, holding Harmony, four awakenings, emergency healing, protection overlap and all 20 passives. |
| 4E.3A | Implemented | [Party defense study](tests/DEFENSE.md) compares protection timing, individual barriers, incapacitated allies, cooldowns and the cost of defensive actions. |
| 4E.3B | Implemented | [Recovery study](tests/RECOVERY.md) covers recovery sources, healer pairs, intervention thresholds, emergency coverage, regeneration and item use across consecutive battles. |
| 4E.3C | Implemented | [Party offense study](tests/OFFENSE.md) compares all 32 specialist combinations, kill order, lingering damage, burst timing, overkill and recovery trade-offs. |
| 4E.3D | Implemented | [Shared vulnerabilities](tests/VULNERABILITY.md) covers concurrent restrictions, sleep and wake timing, forced releases, cooldowns, KO recovery and player mistakes. |
| 4E.3E | Implemented | [Customization study](tests/BUILDS.md) compares 243 skill paths, 720 support assignments, gear scaling, recovery, shopping budgets and finalists on fresh seeds. |
| 4E.3F | Implemented | [Encounter and journey review](tests/JOURNEY.md) covers the roster, progression, shop routes, boss timing, player decisions, stress cases and priorities for 4E.4. |
| 4E.4A | Implemented | [Boss pacing](tests/PACING.md) adjusts Tollpincher, Hushwing, Vesper and Voltara HP. Keep the 4D.5 comparisons as historical controls. |
| 4E.4B | Implemented | [Gauge timing](tests/RESOURCES.md) measures readiness, opportunities and realized effects. Silk Veil grants 5 extra Rage once per encounter. Keep the other four gauges unchanged. |
| 4E.4C | Implemented | [Specialization comparison](tests/PATHS.md) covers all heroes, Growing Appetite, Five-Star Feast and Last Dance. |
| 4E.4D | Implemented | [Road groups and accessibility](tests/ROADS.md) adds mixed Glassroot and Stormglass formations plus Battle Lab practice. |
| 4E.4E | Implemented | [Economy review](tests/ECONOMY.md) covers gear, upgrade credit, rewards and emergency items. Added purchase and HP previews. |
| 4E.4F | Implemented | [Live acceptance benchmark](tests/FINAL.md), historical comparisons, item tap guards, escape and retry checks. |
| 4F | Implemented | Check progression and release stability across the single mobile build. |
| 4F.1 | Implemented | [Save integrity](tests/SAVE-INTEGRITY.md), old skill refunds, interrupted writes and one-time rewards. |
| 4F.2 | Implemented | [Skill learning and free redistribution](tests/REDISTRIBUTION.md). Party review, dependent refunds, validation and SP persistence. |
| 4F.3 | Implemented | [Equipment and support integration](tests/EQUIPMENT.md). Weapon and armor previews, purchase confirmation, companion swaps and saved ownership. |
| 4F.4 | Implemented | [Combat timing](tests/TURNS.md), cooldown inspection, defensive stacking, input guards and cleanup. |
| 4F.5 | Implemented | [Battle Lab isolation](tests/LAB.md), practice levels, save protection, direct return and session cleanup. |
| 4F.6 | Implemented | [Phase 4 Stable](tests/PHASE4.md), final readiness, mobile layouts, offline updates and regression checks. |
| 4 overall | Stable | Review all 100 passive nodes for cost, accuracy, prerequisites, scaling, redundancy and tooltip accuracy. Test a specialist, hybrid and defensive path for each hero. |
| 5 | Implemented | One advanced ability per hero at party Level 5. |
| 5A | Implemented | [Permanent eligibility](tests/ADVANCED.md), guide milestones and Battle Lab level checks. |
| 5B | Implemented | [Wolf · Bastion Breaker](tests/BREAKER.md). Spend 5 Resolve for 140% of Shield Bash plus 25% of current barrier, capped at 25 extra damage. Retain the barrier. |
| 5C | Implemented | [Lily · Crimson Roulette](tests/ROULETTE.md). Three 75% strikes with independent 50% base accuracy, 2 Rage per miss and a bonus strike if all hit. Limit repeated passive triggers. |
| 5D | Implemented | [Keanu · Sizzling Caado](tests/CAADO.md). Combine 80% physical and 80% magical scaling, gain 6 Hunger and test the 10 Hunger threshold before casting. |
| 5E | Implemented | [Ermagerd · Volatile Concoction](tests/CONCOCTION.md). 120% Magic Attack and 5 Instability. Trigger one extra tick of each existing affliction without shortening it. Respect forced Overload. |
| 5F | Implemented | [Suspense · Canopy Rescue](tests/CANOPY.md). Restore 20% of the lowest-percentage living ally’s max HP before Harmony bonuses and grant up to 15 barrier. Share the Gibbon form with Spring Howl. Use one urgent sequence at all HP levels. |
| 5G | Implemented | [Guides, icons, forecasts and Battle Lab replays](tests/PRESENTATION.md) across the five advanced abilities. |
| 5H | Implemented | [Ability interactions, equipment and support comparisons](tests/SYNERGY.md). |
| 5I | Implemented | [Phase 5 balance reference](tests/PHASE5.md), emergency healing, mobile layouts and offline upgrades. |
| 6 | In progress | Add five optional personal quests and their signature techniques, journal entries and character scenes. |
| 6A | Implemented | [Personal quest journal](tests/PERSONAL.md), inn invitations, inn conversations, saves and reward eligibility. |
| 6B | Implemented | [Wolf · The Weight of Duty](tests/DUTY.md) and Guardian’s Intercession. |
| 6B.1A | Implemented | [Adventure Pace](tests/ADVENTURE-PACE.md). Standard 100% and Story 150% battle XP in a shared world. |
| 6B.1A.1 | Implemented | Story awards 150% of enemy gold and battle XP. Keep fixed bonuses and noncombat rewards at face value. |
| 6B.1B | Implemented | [Shared quest categories](tests/QUESTS.md), minimum and recommended levels, and distinct ability requirements. |
| 6B.1C | Implemented | [Unified journal](tests/JOURNAL.md) with spoiler-free current steps and completed objectives. |
| 6B.1D.1 | Implemented | Tappable 24 px quest markers, status badges and natural inn discovery for Wolf. |
| 6B.1D.2 | Implemented | Compact, expanded or hidden tracker and current-step directions on local maps and the atlas. |
| 6B.1D.3A | Implemented | Silent counting, one live tracker and grouped pixel quest notices after play resumes. |
| 6B.1D.3B | Implemented | Acceptance options, previous quests and tracking resumption. |
| 6B.1D.3C | Implemented | Six quest chimes, device preferences, extended banners and reduced motion. |
| 6B.1D.4 | Implemented | Shared quest selection, stationary + badge and spoiler-free inn conversations. |
| 6B.1E | Implemented | Natural triggers, deliberate introductions and optional rumors. Allow discovery from level 5 near level 7 regions. |
| 6B.1F | Implemented | Earned ability cards, preview playback, locked inspection and grouped activation results. Preserve automatic activation and scripted exceptions from 6B.1B. |
| 6B.1G | Implemented | Migrate Wolf and existing quests. Preserve earned rewards, old progress and replay access. |
| 6B.1H | Implemented | Test both paces, early battles at levels 5–6, later completion, saves and mobile navigation. |
| 6C | Implemented | Lily · A Dance Unfinished and Encore. |
| 6D | Implemented | Keanu · A Recipe for Disaster and Second Serving. |
| 6E | Implemented | Ermagerd · Forbidden Ink and Arcane Siphon. |
| 6F | Implemented | Suspense · The Call of Frostpine and Raise These Children. |
| 6G | Implemented | Five checkpointed finales, portrait expressions, learning sequences and victory memories. |
| 6H | Implemented | Paired quest ability trials, skill forecasts and combat guide corrections. See TEAMWORK.md. |
| 6I | Implemented | Chapter routes, checkpoint recovery, mobile layout and offline migration. See HOMECOMING.md. |
| 6J | In review | Apply the [permanent animation standard](ANIMATION.md) to the five Level 7 quest cinematics, beginning with Wolf. |
| 6J.1A | Implemented | Younger Wolf · 20 complete axe poses, timed impacts, offline upgrade and replay. |
| 6J.1B | Implemented | Concealed shield bearer · 24 full-body poses for interception, brace, counter and recovery. |
| 6J.1C | Implemented | Axe and Shield · 228 full frames, two enemies, timed effects, shield interception and coordinated finish. |
| 6J.1D | Implemented | Wolf’s Farewell v3 sets the game-wide whole-pose pixel art benchmark. Five manual beats, full-body departures, clerk handoff and unresolved disappearance. |
| 6J.1E.1 | Implemented | Mountain Pass v6. Five scenes, with the v4 proportions and detail and v6 shield bearer as [story art references](Story-Scene-Standard.png). |
| Wolf scene review | Proposed | [Review earlier scenes](tests/DUTY.md#wolf-scene-review) against the benchmark. Keep every existing quest trigger and the unresolved disappearance. |
| 6J.1E.1b | Implemented | Farewell Revision 1. |
| 6J.1E.1c | Implemented | Axe and Shield Revision 2. Seven manual beats and the original battle flashback. |
| 6J.1E.1d | Implemented | Frostpine Inn, Revision 3. Carry the carved pine beams, winter blues, evergreen textiles and amber hearth light into the town redesign. |
| 6J.1E.1e | Implemented | Mountain Pass v8 and Frostpine Overlook share the present-day Wolf reference. |
| Suspense story review | Deferred | Bring Miracle Banquet (Golden Chimpanzee) up to the full-pose combat standard during The Call of Frostpine revisions. Preserve Harmony, healing, barriers and cleansing. |
| 6J.1E.2 | Implemented | [Version C](Ravager-Reference.png) at 160% of Wolf’s standing height in Mountain Pass and combat. The 36-frame pounce preserves targeting, damage timing and the mark. |
| 6J.1E.3a | Implemented | The Remembered Shield. The southern gate memory matches the gold cross to Wolf’s shield before the first pounce. |
| 6J.1E.3b | Implemented | First interception, revision 2. Wolf protects the marked ally and the hit resolves at shield contact. Ermagerd holds a steady stance before and after reacting. |
| 6J.1E.3c | Implemented | Guardian’s Intercession. A 1.5-second activation and three shorter blocks share the same protection and damage rules. |
| 6J.1E.3d | Implemented | Manual dialogue, remembered shield holds and separate map, cinematic and combat references. |
| 6J.1F | Implemented | The Weight of Duty sets the quest benchmark. Southern Gate conversations, playable Ravager footing, replay, reduced motion, saves and offline upgrade. Physical phone verification remains open. |
| 6J.2A | Implemented | Lily · A Dance Unfinished. Revision 6 is the detailed story master for Young Lily in the academy flashback and replay. |
| 6J.2B | Implemented | Meridian Dance Academy. Three camera angles and five manual rehearsal beats in Seven steps and its replay. |
| 6J.2C | Next | Review the pianist and eighth-step stumble as whole poses, followed by reactions. Later review red-cord timing and combat-scale Encore. |
| 7 | Review | Design one Level 10 chapter mastery ability for each hero. Reward mastery of the character mechanic without replacing existing finishers. |
| 8 | Planned | Balance XP pacing, loot, enemy groups and bosses using both quest-free and completionist parties. Test mobile menu size, healing gaps, burst damage and endgame difficulty. |
| 8A | Planned | Measure battles and minutes between levels, ability use, travel, menus and animation time. Identify repeated fights needed for progression. |
| 8B | Planned | Test XP and gold independently using the paired rates below. Evaluate 8–12 Story and 11–17 Standard encounters between levels 5 and 7. |
| 8C | Planned | Compare equipment quality, supplies and purchasing power at levels 5, 7 and 10. Review guaranteed rewards and quest XP separately. |
| 8D | Planned | Compare normal, half and disabled wild encounters. Track regional entry and boss levels. |
| 8E | Planned | Compare main-only, casual, optimized, completionist, frugal, frequent-spending and grinding routes in both modes. |
| 8F | Planned | Validate Chapter 1 without required grinding. Preserve optional overleveling and fixed enemy stats. |

### Phase 8 economy trials

Use the same enemies and routes across configurations. Compare Standard (100% XP and gold), the previous Story baseline (150% XP and 100% gold), and the following internal combinations. Keep the two public pace options.

| Battle XP | Battle gold rates to test |
| --- | --- |
| 125% | 125% |
| 150% | 125%, 150% |
| 175% | 150%, 175% |
| 200% | 150%, 200% |

Track purchases and treasure separately, extra fights needed to afford upgrades, consumable shortfalls and surplus gold after the finale. Aim for comparable purchasing power at equivalent levels and close to zero gold farming on the Story route. Repeat after adding dungeon equipment.

### Future dungeon and equipment design

Place region-appropriate gear in standard chests and stronger or specialized choices in hidden chests. Give unique mini-bosses guaranteed equipment, optional guardians specialized gear and major bosses meaningful guaranteed rewards. Limit repeat rewards and prevent duplicate unique gear. Support return visits or alternate recovery for important missed items.

Distribute guaranteed gear across all five heroes. Keep shops useful for reliable upgrades. Explore equipment effects that support different builds, including barrier effectiveness and Resolve gain. Show eligible heroes and stat comparisons before purchase, and offer immediate equipping on discovery. Review rare enemy drops, side quest gear and endgame rewards separately.

### Skill menu regression checks

Keep the two specialization marks per hero. Reserve individual artwork for active techniques, transformations, combat feedback and story content. Recheck scrolling and filters per hero, new and affordable jumps, unread markers, direct refunds, cascading refunds, swaps, undo and redo, pending SP, review and cancel. Exercise levels 1 through 10 and all three meter previews. Check short landscape screens and large text. Measure first open, switching heroes and repeated inspections on phones. Verify an installed update and offline relaunch with an existing journey.

### Journey protection and future saves

Keep AST1 codes readable across save upgrades. Validate imports before showing a preview. Keep manual slots independent. Preserve the previous readable autosave before replacement or migration. Review the recovery copy from Load game. Practice must never write to story or recovery storage. Recheck storage failure, legacy refunds, map arrivals and recovery on installed phones.

Future options include cloud sync, downloadable backups, party portraits and location thumbnails for slots, playtime, multiple profiles, chapter selection and New Game Plus.

### Developer tools and discovery

Maintain one installation. Developer Tools are hidden by default to avoid casual spoilers. The preference stays outside story data. The public client is not an access control boundary.

| Stage | Scope |
|---|---|
| DEV.1 · Implemented | Hidden activation, confirmation, optional persistence, build indicator and disable control. |
| DEV.2 · Implemented | Lab integration, temporary party, save guards and test labeling. |
| DEV.3 | Animation viewer with replay, speed, frame stepping, effects and sprite bounds. |
| DEV.4 | Levels, meters, invincibility, repeated abilities and cooldown controls. |
| DEV.5 | Formations, frozen AI, skip intros, replay encounters and force outcomes. |
| DEV.6 | Damage breakdown, status controls and event logs. |
| DEV.7 | Character and party presets, scenario slots, one-way story copies and comparisons. |
| DEV.8 | Automated balance simulations. |
| DEV.9 | Frame time and rendering diagnostics. |

Future adventures can reward discovery through bounties, an in-world arena, a bestiary, rematches after victory, a postgame gallery of witnessed animations, New Game Plus and challenge mode. Reserve optimized party templates and automatic suggestions for playtesting.

### Future character introductions

Keep the guides available throughout. Introduce one decision in a real encounter when a character joins. Use only abilities available at that point. Skipping and replaying must preserve progression and avoid duplicate rewards.

| Track | Event | Focus |
| --- | --- | --- |
| TUT.1 | Introduction framework | Skippable 1–3 minute events. Guided, Standard (default) and Minimal prompts with identical rewards. Scripted results apply only in tutorials. |
| TUT.2 | Wolf — A Shield Is a Promise | Protect an ally, build barriers, counter and spend Resolve. |
| TUT.3 | Lily — A Perfectly Intentional Miss | Turn scripted misses into Rage and choose a follow-up. |
| TUT.4 | Keanu — Just One More Bite | Manage Hunger, lunch, sleep and waking. |
| TUT.5 | Ermagerd — A Minor Miscalculation | Build Instability, observe damage over time and choose a release. |
| TUT.6 | Suspense — The Rhythm of the Wild | Chain forms and decide when to spend Harmony on Awakening. |
| TUT.7 | Archive | Replay completed introductions without affecting the journey. |
| TUT.8 | Developer testing | Verify skipping, replay, outcomes, mobile input and save isolation. |

Revisit unknown, discovered, learned and witnessed states only when recruitment and story skills need them. Defer notifications, combat journals, mastery, advanced training, side quests, bestiary entries, boss rematches, a postgame animation gallery and New Game Plus preferences. No new discovery data is required for 4C.5C.

### Skill menu and Battle Lab

4C.5B reveals ten passives per party level. The next tier shows individual hints. At levels 1–8 the final tier shows a crown and branch theme, at 9 its name and hint, and at 10 full comparisons. Story victories mark newly revealed skills until inspected. Older saves start with their earned tiers visible and no backlog. Refunds preserve discovery, and practice keeps all tiers available without clearing story badges.

Keep the Chapter I budget and flexible prerequisites. One selection in either branch opens the next tier at the required level. A direct route to a capstone costs 22 SP. Both capstones would require at least 26 SP.

4C.2 shows level, missing tiers, both qualifying skills, first missing tier, remaining path costs and projected refunds. The Chapter I cap is 24 SP. Both capstones together need at least 26 SP. Preview the swap, confirm it as pending, then apply or cancel. Lower tiers remain intact.

4C.3 previews compare Wolf’s barrier and counters, Lily’s accuracy and Rage, Keanu’s Hunger and Well Rested, Ermagerd’s ticks and releases, and Suspense’s healing, wards and awakenings. Expand all values to see unchanged abilities. Locked skills show their isolated effect. Refunds include dependent skills. At full Hunger show recovery, and at full Instability show releases.

4C.4 keeps 50 undoable actions across the party per editing session. Branch and character resets are free. Each refund shows affected dependencies, SP and combat changes. Revert restores the selected hero’s last applied build. Applying or discarding closes history. Story and Battle Lab remain separate.

Future build tools under consideration include restoring applied builds from history, marking favorites, importing and exporting build codes, suggesting skills by role and identifying gaps or synergies across the party.

For DEV.7 only, offer three editable examples per hero. Use Immovable Fortress, Avenging Knight and Balanced Paladin for Wolf. Use Precision Dancer, Furious Performer and Elegant Assassin for Lily. Use Spellblade, Sleeping Giant and Traveling Chef for Keanu. Use Archmage, Affliction Scholar and Battle Wizard for Ermagerd. Use Wild Healer, Beast Guardian and Feral Fighter for Suspense.

Later ideas include named builds, build sharing codes, recommended builds, skill mastery, hidden nodes, branch-specific animations, advanced specializations, favorites, party synergy previews and performance reports.

### Chapter I budget

| Party level | Cumulative XP | SP awarded to each hero | Total per hero |
| ---: | ---: | ---: | ---: |
| 1 | 0 | 2 | 2 |
| 2 | 54 | 1 | 3 |
| 3 | 150 | 1 | 4 |
| 4 | 285 | 2 | 6 |
| 5 | 440 | 2 | 8 |
| 6 | 620 | 2 | 10 |
| 7 | 820 | 3 | 13 |
| 8 | 1040 | 3 | 16 |
| 9 | 1290 | 3 | 19 |
| 10 | 1570 | 5 | 24 |

Each hero has a separate budget. Include fallen heroes, award every crossed level and carry unspent points forward. Cap Chapter I at 24 per hero. No purchases with gold. Keep XP, gold and loot in battles. First-time seals grant 25 extra gold and the Old Ferry rings grant 50 gold once. Consider unique boss equipment or treasure. Test rare, strictly capped chapter bonus SP only after the 24-point balance pass.

Each hero has two choices per tier. Tiers 1–3 cost 1 SP per node, 4–6 cost 2, 7–9 cost 3 and tier 10 costs 4. A full path costs 22 of 24 SP. Both branches cost 44. Spend the spare points on an early alternative or skip a high tier for a broader build.

Reallocate outside battle and cutscenes without a fee, NPC or consumable. Preview changes for all edited heroes before committing. Retain the next tier if either preceding skill remains. Confirm dependent removals and show the full refund. Never heal a combatant through a reset. Keep Battle Lab allocations separate from the journey.

On load or import, derive each budget from XP. Preserve valid builds. Refund only an invalid or unaffordable build and notify the player. Normalize unspent SP without adding legacy balances. Preserve level, XP, equipment, inventory, gold, supports, story and quests. Leave manual slots alone until explicitly saved.

### Permanent abilities and chapter milestones

All core commands are available from the beginning. Resetting passives leaves combat commands, unique mechanics and finishers intact.

| Hero | Starting abilities |
| --- | --- |
| Wolf | Iron Oath, Night Wall, Gate Crash |
| Lily | Rose Jeté, Ribbon Waltz, Silk Pirouette |
| Keanu | Ruby Flash, Field Lunch, Caado Flare |
| Ermagerd | Cinder Ink, Dark Star, Slow Eclipse |
| Suspense | Banana Toss, Briar Grip, Spring Howl, Silverback Roar |

Plan roughly ten levels per chapter. Add advanced abilities at 5, 15, 25 and so on. Offer one permanent signature technique per hero during a personal quest around 7, 17, 27 and so on. Grant chapter mastery abilities at 10, 20, 30 and so on. Each chapter adds three moves per hero. Keep quests available across chapters, track them in the journal and show an Ability Learned pixel animation with character dialogue. Balance the main story without requiring optional moves.

### Phase 6 quest concepts for The Time Bandit

All five personal quests are live. Compare the five-turn revival cooldown and three-turn companion rewards alongside the Level 5 and 10 moves.

| Hero and quest | Story hook | Reward |
| --- | --- | --- |
| Wolf · The Weight of Duty | A dismissed Guild member in Frostpine taunts Wolf about the loss of a friend. | Guardian’s Intercession redirects 40% of one ally’s damage to Wolf for two enemy phases. Gain 2 Resolve per interception, up to 4 per round. Keep normal counter limits. |
| Lily · A Dance Unfinished | An abandoned theatre brings back a memory. | Encore repeats the last offensive dance at 70% power with a fixed three-turn cooldown, retains the 50% base hit chance and earns reduced Rage on a miss. Prevent recursive repeats. The passive name was retired in 4B.2. |
| Keanu · A Recipe for Disaster | He recreates a legendary dish using Caado magic. | Second Serving removes up to 6 Hunger, restores 10% of maximum HP and raises Attack and Magic Attack by 15% for two actions. Three-turn cooldown. Keep Field Lunch valuable for team recovery. |
| Ermagerd · Forbidden Ink | Professor Aldren stole Ermagerd’s research. An unsafe demonstration puts everyone at risk. | Arcane Siphon deals 125% MATK, removes up to 4 Instability and extends the shortest active Burn or Blight by one round. Burn wins ties. Three-turn cooldown. Unavailable during forced Overload. |
| Suspense · The Call of Frostpine | Three children need help finding their father, who left to buy milk four days ago. | Raise These Children revives one fallen ally at 30% max HP. The ally returns to initiative next round with cooldowns intact. Five-turn cooldown, no critical or healing bonuses. The Siamang summons an eagle in a frame-by-frame animation. Gain 3 base Harmony. Only the ape counts toward the four-form chain. |

### Wolf’s future quests

Wolf fought in black and crimson with a great axe. Two separate Guild assignments ended a long partnership. Only the shield came back. Wolf carried it for years before meeting Ermagerd. Keep the friend unnamed and gender ambiguous, including in portraits, dialogue and flashbacks. Preserve the dent.

Future quest idea · The Shield Left Behind. The Guild confirmed a disappearance. The shield and its dent are evidence, and the friend’s identity and fate remain open. Do not reveal survival or death in this quest.

Leave the last assignment and the history of the axe for later ability quests. Revisit the friends’ argument about offense and defense through a possible return to the axe. Review stance switching and its interaction with protection before introducing a playable axe.

### Future build and loadout options

Explore three player-created loadouts per character in midgame, freely switchable outside combat. Validate costs and dependencies after every balance change.

Consider custom names, favorite skills, side-by-side comparisons, shareable build codes, guide presets and usage statistics. Test optional gear links separately. Keep character tutorials and discovery for future introductory scenes. Keep free redistribution and the 24 SP chapter limit during the current stability pass.

| Hero | Preset 1 | Preset 2 | Preset 3 |
| --- | --- | --- | --- |
| Wolf | Fortress | Counter Guardian | Battle Commander |
| Lily | Rage Assassin | Reckless Dancer | Treasure Hunter |
| Keanu | Caado-mancer | Arcane Warrior | Battle Chef |
| Ermagerd | Elementalist | Arcane Overlord | Master of Affliction |
| Suspense | Wild Healer | Beast Guardian | Feral Fighter |

Chapter I would end with six regular abilities per hero, seven for Suspense. Chapter II would reach nine and ten respectively. From Chapter II, prototype eight reorderable equipped abilities. Retain all learned moves, allow free changes outside combat and reserve access to essential commands and at least four distinct ape forms. Keep Attack, Defend, Items, Escape, unique commands and finishers separate. Test landscape phones and integrate equipment, passives, support pairings, expanded trees and future Support Affinity.

## Future update — Support Affinity

Planned for a later release. Equipping a companion currently grants the complete standard stat package and passive immediately.

Explore five ranks earned through continued use.

| Rank | Reward |
| --- | --- |
| ★ | Starting attributes and passive |
| ★★ | Small attribute increase |
| ★★★ | Improved passive |
| ★★★★ | Additional attribute bonus |
| ★★★★★ | Unique mastery ability |

Consider unlockable dialogue and side quests. Decide whether progress belongs to each companion or each hero–companion pair. Before release, test balance across every pairing, extend the comparison and status views, and migrate old saves without changing assignments. Keep practice battles free of permanent rewards.

## Keanu — Phases 4B.3 and 4D.3

Inspect Hunger for normal and rested stats, wake healing and the last action. Field Lunch shows capped gains for each diner. The command hints show the immediate change and the guide preserves nominal costs. Oro’s relief follows separately on even rounds while awake.

For 4E, compare damage and healing across complete sleep cycles including the skipped turn. Compare Oro with other supports for both paths. Track unused Field Lunch healing and barrier, turns spent below 10 Hunger, and whether short fights favor Caado Mastery.

Caado Mastery rewards low Hunger. Grand Caado checks before paying the action cost, so a cast at 9 gets the bonus and a cast at 10 does not. Royal Flush adds ten percentage points to Flare's critical chance within the game's 50% limit.

Bottomless Appetite rewards timed sleep. At 20 Hunger, skip one turn and wake at zero. Well Rested lasts two active turns (+20% to six stats, or +25% with Five-Star Feast). Breakfast of Champions heals 15% of the rested maximum on waking. Field Lunch feeds one living ally and Keanu, or Keanu alone when all allies are down.

Test mixed paths with the 24 SP budget, Oro's even-round relief, a knockout during sleep, reloading after a refund and HP limits when rest expires.

### Keanu expansion backlog

- Explore Master Chef as a third branch, recipe collection through exploration, regional cuisine and campfire cooking before fights.
- Add rare Caado cards and test Food Fight as an offensive technique.
- Consider Dream Casting as a minor passive during sleep. Preserve the skipped action.
- Second Serving is the quest reward. Keep All-You-Can-Eat as a future option.
- Explore support affinity and weapon mastery without making a specific pairing mandatory.

## Future Character Guide expansion

The current guides focus on combat. The following ideas remain for later updates.

- Reveal character biographies as the story progresses, with spoiler protection for earlier chapters.
- Describe relationships between party members and how they change.
- Add support affinity history once the affinity system ships.
- Unlock advanced combat strategies through play.
- Offer individual combat challenges and interactive tutorials.
- Track highest damage, enemies defeated, total healing and critical hits.
- Add character-specific records, including Lily’s misses and Keanu’s Food Comas.

Plan save migration and separate practice encounters from permanent records before enabling tracking.

## Future equipment visuals — Wolf

Keep the current battle sprite for the initial shield system. In a dedicated art pass, show the equipped shield in idle, attack, ability, defense, damage and victory frames. Match dark steel for Oathkeeper, bronze for Brass Bulwark, silver blue for Moonsteel Aegis and black, gold and crystal for Starforged Bastion. Check pivots, occlusion, timing, effects and mobile download size across the full animation set.

## Future optional shields

Explore side quests, crafting, hidden treasure, optional bosses and Wolf’s personal story as sources. These are proposals for a balance pass.

| Shield | Proposed effect |
| --- | --- |
| Thornwall | Reflect 10% of physical damage received. |
| Mirror of Dusk | Give single-target spells a 15% chance to reflect. |
| Wolfheart | Increase wolf-themed ability damage by 20%. |
| Guardian’s Promise | Increase party-wide shield generation by 25%. |
| Bloodstained Bulwark | Increase Attack below half HP. |
| Sleeping Giant | Trade Agility for a large Vitality bonus. |
| Crystal Sanctuary | Prevent one fatal attack per battle. |
| Eclipse | Convert some absorbed damage into offensive power. |

## Combat development plan

Wolf’s Resolve and Ermagerd’s Arcane Instability are in the game. Suspense’s Natural Harmony and Primal Awakening are implemented. Include meter and guide updates with each hero. Follow with a party balance and mobile interface pass, then expand skill trees, equipment and Support Affinity.

### Wolf · Resolve · implemented

4D.1 verified the two paths, mixed allocations and unspent points against real actions. The combat forecast shows HP at risk after current barriers. Open Resolve to see the most recent strike, including absorption and any counter. Party totals exclude fallen heroes. Protector’s Instinct counts HP actually recovered toward its phase limit.

For 4E, compare holding 20 with Iron Oath against Judgment in single-target fights and enemy groups. Holding keeps the boosted counter against one attacker per phase. Judgment hits each enemy and consumes Wolf’s barrier. Track unused Last Bastion protection after Night Wall, especially when allies approach 65. Check how often the taunt matters when the next phase is party magic. No balance changes in 4D.1.

The BLACK Paladin protects allies to earn Resolve. His shield and Bastion Plate let him stay in front. Prefer Nell for durability, Oro for offensive pressure or Una for sustained recovery.

| Source | Resolve |
| --- | ---: |
| Shield Bash | 1 |
| Iron Oath or Night Wall | 2 |
| Gate Crash or Defend | 3 |
| Wolf's barrier absorbs damage | 2 |
| Taunt redirects a strike away from a living ally | 3 |
| Another ally's barrier absorbs damage | 1 each |
| A barrier prevents an otherwise fatal hit on an ally | 5 |

Award action points once on use. Count absorption once per recipient per enemy action, regardless of hit count. Cap all incoming gains together at 6 per enemy phase. Require actual absorption. Compare damage after mitigation to HP immediately before the hit to detect a save.

**Level scaling.** Replace the fixed 65 cap for Wolf with 65 + 5 × (level − 1). Keep allies at 65 initially. Keep the existing level growth of +3 Attack and +1 Vitality per level in active barriers. Night Wall starts at 24 and Gate Crash at 28 with Oathkeeper and Nell. Add 30% of Attack above 21 and 70% of Vitality above 30, rounding the combined adjustment as today. Include gear, supports and talents once. Apply +2.5% per Resolve to active barriers using the meter before the action, round to nearest, then limit by remaining capacity. High Guard adds a flat 5 barrier on Shield Bash. Iron Oath taunts without granting barrier. Keep starting, passive, item and other heroes' barriers at their listed amounts. Preview effective gain and cap in combat, gear comparisons and status.

**Shield Reprisal.** Once per enemy phase, Wolf automatically counters the first eligible enemy that damages his HP or barrier while he survives at 10+ Resolve. Check after awarding that action's Resolve. No stance requirement. Taunt still redirects eligible hits and Defend still mitigates damage. Include physical and magical attacks, single and multiple targets, full barrier absorption and future enemy damage ticks with a living source. Finish the incoming action before retaliating. Count a multi-hit sequence once. Only strike the attacker. Skip misses, zero damage, lethal hits, recoil, environmental damage and defeated sources. No turn cost, Resolve change from the counter itself, miss, critical hit, on-hit triggers or reaction chains. Resolve attacker defeat before continuing the queue or awarding victory.

| Resolve | State | Meter cue | Guaranteed physical counter damage |
| --- | --- | --- | --- |
| 0–4 | Steadfast | Dark blue | Locked |
| 5–9 | Determined | Royal blue shimmer | Locked |
| 10–14 | Defiant | Silver edges and lit crossed shields | 50% of Shield Bash |
| 15–19 | Unyielding | Gold highlights and particles | 75% of Shield Bash |
| 20 | Oath Unbroken | Gold sweep and glowing wolf emblem | 100% of Shield Bash |

Round to nearest. Use a short shield lunge for physical hits (about 0.75 s) and a ranged spectral wolf for magical hits (Spectral Reprisal, about 0.85 s). Both use Shield Bash damage. Emphasize the wolf and shockwave at 20. Show the reaction name and return to stance before the next enemy acts.

**Oath Unbroken at 20.** Blue and gold shield glow and spectral wolves signal a choice. Hold for +50% barriers and full counters, or spend the turn and 20 points on one finisher.

- Last Bastion grants 40 barrier to each living member before Resolve (+50% makes 60). Reduce physical damage by 25% and draw eligible strikes for two enemy phases including this one. Respect individual caps. Show a spectral fortress and five wolves.
- Judgment of the Pack strikes all enemies for 175% of Gate Crash damage (already scaled with 60% Attack and 40% Vitality) plus half Wolf's current barrier. Snapshot once, then spend his entire barrier. Show a flying shield and charging pack. Tune base damage against groups and bosses.

#### Resolve meter, guide and previews · first release

- Put a tappable 20-plate meter below Wolf's HP and barrier on his command panel. Use a steel rim, gold wolf-head shield, dark empty plates and markers every five points. Keep green HP and cyan barrier distinct. Show the numeric count, state and counter readiness in text. Keep a miniature meter on Wolf's party card during other turns.
- Show actual gains beside Wolf during existing animations. Signal thresholds, play a brief cue with spectral wolves on entering Oath Unbroken and disperse gold energy when spending it. Respect audio and motion settings. Avoid extra waits.
- Tap to inspect current bonus, barrier capacity, counter availability (locked, ready or used), remaining uses, predicted damage, next threshold and gain table. Block commands while open and restore the previous selection on dismissal.
- Show guaranteed changes separately from conditional gains on abilities. Preview raw and effective barrier, overflow, Taunt duration, counter strength and finisher costs. At level 5 with Oathkeeper, Nell, no talents, 16 Resolve and 64/85 barrier, Night Wall produces 42, adds 21 to Wolf and moves Resolve to 18.
- Show temporary resource meters only during combat. Use the standard gold divider on Wolf’s out-of-combat Status overview and keep the guide available between battles. Cover generation, level growth, thresholds, reaction rules, both finishers, equipment and Nell, Oro and Una builds in the Character Guide. Explain when to hold Resolve, defend the party or spend barriers on damage.
- Test crossing 10 on a hit, short and long battles, multi-enemy spells, final-enemy counter kills, KO, barrier overflow, menu cancellation and mobile readability. Compare damage and time per round with and without counters.

#### Future Wolf skill paths · later balance pass

| Path | Proposed talents |
| --- | --- |
| Guardian | Shield Mastery (+15 personal cap), Fortress (+2 cap per level), Guardian's Blessing (+15 ally cap while Wolf lives), Reinforced Wall (+15% Night Wall), Undying Oath (once per battle spend 10 Resolve to survive at 1 HP). |
| Retribution | Retaliation (35% counter at 8–9 Resolve), Vengeful Shield (+15% counter damage), Relentless (second counter at 20 for half damage), Spellbreaker (countering magic lowers caster Magic Attack 10% for one round), Perfect Guard (+15% counter damage on full absorption), Fang and Steel (allow counter crits), Alpha Predator (Judgment spends half the barrier). |
| Pack | Unwavering Will (+5 starting Resolve), Guardian Instinct (+1 per redirect), Pack Mentality (+2 once per round when an ally drops below 25% HP), Eternal Oath (retain 5 after a finisher), Call of the Alpha (extra wolf and damage on Judgment). |

Test Wolfheart with Judgment, Guardian’s Promise with party barriers, Bloodstained Bulwark at low HP and Eclipse and Thornwall alongside counters.

#### Future equipment and meter art

At maximum Resolve, give Oathkeeper blue and gold spectral flames, Brass Bulwark bronze and amber sparks, Moonsteel Aegis silver-blue moonlight and Starforged Bastion gold stars and crystal fragments. Explore spectral thorns for Thornwall, black and violet energy for Eclipse and white and gold angelic light for Guardian's Promise.

All five heroes have miniature party meters and larger active meters. Lily’s large meter uses rose petals and a blooming rose. Keanu’s uses rice grains and an emptying bowl. Both respect reduced motion. Suspense uses green leaves and four numbered ape portraits alongside Ermagerd’s violet runes. Keep the shared tap controls and numerical labels while using each hero's own thresholds and rules.

### Ermagerd · Arcane Instability

4D.4 adds selected enemy durations, ordered tick forecasts and release breakdowns. Forecasts assume no intervening changes or knockouts. The first enemy to trigger each effect type charges Instability after damage. Later enemies can take stronger ticks. Vey applies once to the combined damage. Release damage is calculated at full Instability and surviving effects can charge the next cycle.

Phase 4E.2D verified that Discharge preserves Burn and Blight, including the last round of Burn before Vesper’s rewind. In 4E.3 check short-pack initiative and last hits, then compare Meditation against Wolf’s barriers and Suspense’s magic protection. No numerical changes in this study.

**Implemented.** The Kind Wizard uses Inkstaff and Star Robes. Choose Vey for spell damage and magic resistance, Nell for survival or Una for sustain. Reward maintaining Burn and Blight, timing Dark Star against Burn and managing overload.

- Cinder Ink adds 4, Dark Star 6 and Slow Eclipse 7. Each ticking effect type adds 1 per round, capped at 2 across enemies. Attack removes 3 and Defend removes 5.
- Each point adds 2.5% Magic Attack to direct spells and lingering damage. Stable (0–4) and Charged (5–9) keep normal Magic Defense. Unstable (10–14), Critical (15–19) and Overloaded (20) reduce it by 5%, 15% and 20% respectively.
- At 20, flicker the staff, lift the hat and emit sparks. Require one release next active turn. Resolve the effect before resetting to zero.
- Cataclysm hits all enemies at full power, applies both effects for two rounds and costs 20% max HP, leaving at least 1 HP. Animate an expanding orb, explosion and crooked hat.
- Arcane Discharge deals moderate single-target damage and triggers one extra tick of each active effect without shortening it or adding recoil.
- Meditation restores 15% max HP and boosts Magic Defense by 20% for two rounds without dealing damage.

**Phase 4B.4** gives Ermagerd 20 passive skills. At 15+ Instability, Dangerous Experiment and Uncontrolled Power affect direct spells only. Controlled Chaos softens the defense penalty by five points, to a minimum of zero. Falling Star raises the unburned Dark Star base once. Apocalypse increases Cataclysm to 165%. Final Chapter multiplies only the extra Discharge tick by 1.5. Tranquil Mind increases Meditation healing to 20%. Cinder Ink and Slow Eclipse can each last four rounds with their respective skills.

**Base release rules.** Releases take one turn, advance active cooldowns once and cannot crit. Cataclysm deals 140% and Discharge deals 110% of Dark Star against a non-burning enemy, using the full meter and equipped bonuses once. Apply Discharge’s extra tick separately. Cataclysm preserves effects with more than two rounds left. Meditation protects through the next two enemy phases. Its +20 percentage points stack additively with the Instability defense modifier.

The normal rotation is Cinder Ink → Slow Eclipse → Dark Star → release. With a surviving target and no interruptions, the first three rounds end at 5, 14 and 20. At 20, Cataclysm can block Vesper’s rewind when Burn has expired. Review release choices in short encounters and multi-enemy fights before changing the existing cooldowns.

#### Future expansions for Ermagerd

Keep Arcane Echo as a later cooldown experiment alongside the new spells, gear and talents below. Test whether the three-spell sequence into a forced release already gives enough recovery.

Explore Ritual Magic, grimoire collection, elemental mastery, spell combinations and Forbidden Research. Test Mana Barrier and Chain Reaction against multi-enemy encounters. Explore support affinity and weapon mastery. Keep the 20-point cap, mandatory release and Cataclysm recoil intact. Reserve Arcane Discipline for later testing.

| Future spell | Effect | Instability |
| --- | --- | ---: |
| Frost Script | Magic damage and lower enemy Agility | +4 |
| Meteor Manuscript | Heavy damage to all foes | +9 |
| Spellbinding | Extend both effects by one round | +3 |
| Black Hole | Single-target damage scaling with Instability | +6 |

Explore Scholar's Quill for slower buildup, Volatile Inkstaff for power and faster buildup, Staff of Equilibrium for stronger stabilization on Attack, Robes of the Cosmos for less recoil and Forbidden Grimoire for stronger lingering damage at the cost of Magic Defense.

### Suspense · Natural Harmony

4D.5 shows immediate party totals in Primal Awakening. Inspect Harmony for per-hero gains, unused protection, the active chain, stored healing and the last regeneration results. Jungle Judgment previews drain from HP the target can actually lose, capped by missing HP. Miracle Banquet resolves immediately.

Phase 4E.2E confirmed all 24 opening orders can reach 20 in four forms. Against standard Voltara at level 10, reaching 20 often left no further action to awaken. Repeated forms restart the chain and retain points. Both branches kept comparable party outcomes in the all-win review screen. In 4E.3 compare staggered and simultaneous Wolf and Suspense protection across consecutive physical and magical phases, then test how Keanu’s meals and Ermagerd’s Meditation change emergency healing needs.

The Healorilla uses Briar Crook and Canopy Mantle. Una favors healing, Nell favors survival and Oro strengthens physical forms. Use four ape portraits to track distinct consecutive forms. Keep the chain length at four as new animals arrive.

- Attack earns 1 and Defend 2. Both preserve the chain, as do items. Chimpanzee Banana Toss earns 2. Orangutan Briar Grip, white-handed gibbon Spring Howl and Silverback Roar each earn 3.
- Add 2 for changing forms, another 3 for reaching three distinct forms and another 4 for completing four. A repeated form starts a new chain with base gain. Example progression for gibbon, silverback, chimpanzee and orangutan is 3, 8, 15 and 20.
- Each point adds 1.5% healing and 1% physical Attack. At 20 unlock Primal Awakening. Spend a turn, Harmony and the chain on one enhanced form. Apply the bonuses once.

| Form and command | Effect | Animation |
| --- | --- | --- |
| Golden Chimpanzee · Miracle Banquet | 150% Banana Toss healing, cleanse one removable ailment and grant 15 barrier per living ally | Bananas, purple grape bunches, whole and sliced watermelons |
| Ancient Orangutan · Jungle Judgment | 250% Briar Grip damage, reduce target physical output 20% for two rounds, heal self for 20% dealt | Uproot and slam |
| Moonlight Gibbon · Howl of Renewal | Party regeneration at 60% Spring Howl for three rounds, first tick immediate, refresh without stacking | Moon, eight gibbon frames and five healing streams |
| Elder Silverback · Sanctuary of the Wild | 20 party barrier, reduce magic 50% and physical 20% for two rounds, supersede Roar during overlap | Chest beat and forest canopy |

Awakening is optional at full Harmony. Sample power before spending. It takes one turn, advances existing cooldowns independently and cannot crit. Spring Howl is permanent. Howl of Renewal requires only full Harmony. Regeneration stores power at casting. Renewal heals immediately and after two enemy phases. Recasting replaces the previous effect. Judgment drains actual HP removed. Sanctuary supersedes Roar on magic and the stronger physical ward applies with Bastion. Guard and weakening the source remain independent. Banquet removes one explicitly removable ailment per living ally. Current enemies do not yet inflict such ailments. Never clear Food Coma or other class mechanics.

#### Phase 4B.5 — Wild Healer and Beast Guardian

The 20 passives share a 24 SP budget at level 10. Test specialist and mixed paths. Keep all eight forms accessible. Emergency Care checks each living ally before normal Banana Toss, strictly below 30% HP. Apex Predator checks Harmony before normal Briar Grip. Jungle Feast heals a flat 10 HP. Primal forms use the underlying stat and flat move upgrades once, with their own barrier, healing and damage rules.

Nature’s Bounty raises Miracle Banquet from 150% to 175%. King of the Jungle raises Sanctuary to 30 barrier and 25% physical protection. Magic protection stays at 50%. Territorial Roar raises the standard ward to 45% for three rounds. Use the strongest ward during overlap. Spring Howl lasts up to four rounds and never stacks.

#### Future talents and ape forms

- Explore Feral Fighter as a third branch, Ancient Ape Forms and Animal Companions. Keep transformations exclusive to apes.
- Test Seasonal Fruits, Harmony Combinations and Ancestral Memory as exploration and mastery rewards.
- Evaluate Extended Primal Awakening separately from the current single action. Reserve Forest Sanctuary for future testing.
- Explore support affinity with Una, Nell and Oro, and weapon mastery for crooks and nature-themed weapons.

Future talents include Animal Whisperer (+1 on change), Deep Roots (+4 starting Harmony), Nature's Memory (preserve chain on one repeat per battle), Evergreen (more healing) and Circle of Life (retain 5 after awakening).

Only apes are playable transformations for Suspense. A companion may appear during an animation and earns no additional Harmony or chain slot. Keep four distinct forms as the chain cap. Explore these pairings in the skill tree.

| Form | Companion | Possible skill |
| --- | --- | --- |
| Mountain Gorilla | Bear | Bear Hug grants one ally a barrier and physical protection |
| Siamang | Eagle | Raise These Children revives one fallen ally |
| Bornean Orangutan | Viper | Venom Fang inflicts Poison |
| Western Lowland Gorilla | Tortoise | Ancient Shell raises party Vitality |
| Bonobo | Butterflies | Gentle Rebirth revives an ally with partial HP |
| Golden-cheeked Gibbon | Hummingbirds | Healing and cooldown recovery |
| Bonobo | Sloth | Restful Embrace restores HP and reduces Hunger |
| Spectral Ape | Spirit animals | Advanced nature magic |
| Great Forest Spirit in ancestral ape form | Unlocked ape spirits | Personal quest unlocks Genesis |

Test cleanse against the first removable ailment, track fourth-form completion from Level 1, and compare holding Harmony at 20 against spending it. Review regeneration overwrites, Una synergy and physical protection stacking in longer boss battles.

### Animation standard for all new work

Reserve the detailed proportions and shading of Mountain Pass and Farewell Revision 1 for dedicated story cinematics. Cutscenes staged on a playable map, including the Copper Kettle inn introduction, keep the map’s chibi sprites. Combat retains its existing battle art, including scripted attacks and interventions. All three styles use frame-by-frame whole poses in pixel art. A transition between modes changes the art style with the scene.

Apply this to every layer of each new animation, including weapon trails, spell impacts, rose blooms, petals, glints, auras and afterimages. Use discrete pixel frames with explicit holds and integer placement. Author anticipation, contact and follow-through. Change the pixels only on frame boundaries. Use nearest-neighbor scaling. Avoid smooth vector sweeps, tweened trails and particle motion between poses. The [Crimson Roulette tests](tests/roulette.js) check every hold in all four endings.

Schedule a separate later review of existing inconsistent animations. Preserve them until that pass.

Use frame-by-frame pixel art for every new or revised animation, including combat, enemies, bosses, spells, effects, NPCs, map walking, cutscenes, idle gestures, props and environmental motion. Reference Suspense’s eight-frame ape transformations and the Copper Kettle opening. Use as many distinct authored frames as the action needs. Walks need readable contacts, passing poses and idle holds in every direction.

- Author full silhouettes with stepped outlines, controlled palettes and consistent pixel scale. Animate faces, hands, clothing and props in the same resolution. Avoid stretching, interpolating limbs or rotating individual body parts to simulate new poses.
- Align each frame to a stable pivot and ground line. Move the assembled sprite for travel, leaps and knockback. Match frame holds, impact, sound and gameplay events. Keep gameplay timing independent of display refresh.
- Review frame sheets and full-speed playback on light and dark backgrounds. Check alpha edges, green spill, duplicate limbs, sliding feet, hit flashes, collisions, camera clipping and return to idle. Verify single foes, crowded groups, bosses, landscape phones, fullscreen and reduced motion.
- Add atlases to the offline cache. Update the cache version and test existing saves and fallback entries. Review older animations when those assets are next revised.

### Lily · 4D.2 combat integration

A KO clears Rage and Prima Donna. The first miss bonus stays spent until a fresh encounter. Inspect Rage to review the last attack. Inspect an action to see accuracy sources, healing and barrier gains within current limits. A landed dance renews Prima Donna. Attacking or dancing spends the charge even on a miss. Defend and items preserve it.

For 4E, measure turns to reach 15 and 20 Rage alongside total damage in short encounters and boss fights. Compare Pip’s higher accuracy with Oro and Tavi, check Ribbon Waltz against direct damage, and compare the mutually exclusive critical and Rage masteries. Keep the existing values until those comparisons are complete.

### Shared combat interface and balance

Keep Lily's miss-driven Rage and Keanu's Hunger, Food Coma and Well Rested distinct. Use 20-point meters under HP. Start at zero unless a talent overrides it, clamp gains, persist between enemies in the same battle, clear on KO for that hero and reset on victory, escape or defeat. Charge a turn for finishers. Preserve saves, equipment, skill points and support assignments.

| Hero and suggested support | Meter and visual cue | Peak |
| --- | --- | --- |
| Wolf and Nell | Blue and gold shield fragments | Oath Unbroken |
| Lily and Pip | Intensifying red Rage effects | Maximum Rage |
| Keanu and Oro | Orange exhaustion and sleep indicators | Food Coma |
| Ermagerd and Vey | Violet sparks turning crimson | Arcane Overload |
| Suspense and Una | Emerald leaves and gold animal spirits | Primal Awakening |

Keep Tavi available for Agility and treasure hunting. Test Wolf covering Lily's misses, Keanu's sleep and Ermagerd's vulnerability while Spring Howl sustains Wolf. Pair Lily with targeted Field Lunch or Suspense's healing and Siamang revival. Let Keanu cover damage during stabilization or healing during form chains. Combine Silverback Roar and recovery with Ermagerd's defense penalty and recoil.

Make meters tappable. Preview current and projected points, effective bonuses, chain rewards and next-turn risks before commitment. Show temporary commands with icons, descriptions and animations. Expand Status guides with live bonuses, generation tables, builds, support pairings and finishers. Check small screens, reduced effects, short encounters, groups, bosses, multi-hit limits, overlapping protection, KO, resets and practice isolation. Verify bonuses apply once and that previews match combat.

## Cutscene standard · Chapter I, The Time Bandit

Use the Copper Kettle introduction in [cinema/inn.html](cinema/inn.html) as the reference for future story scenes. Launch a scene through playCutscene(url, done). Keep the previous save until the handoff completes. Continue and Load restore play directly.

- Use the 960 × 540 scene coordinate system, a 178 × 178 portrait and the shared dialogueLayout spacing. Keep all expressions aligned, use up to three 22 px lines per page, and test the longest text with both landscape orientations.
- Default to Manual. Reveal text, wait at each completed line, and allow explicit Auto, history, pause, hide UI and confirmed skip. The game owns fullscreen. Return to gameplay on completion or confirmed skip.
- Keep the interiorScale reference of 57 units standing, 42 from hip to crown, 12 for seats, 24 for tables and 31 for counters. Match sprite palette and pixel density. Replace resting limbs when animating a gesture. Use distance-based walk cycles, pause at rest and keep floor contact through all exits.
- Draw scenery in depth order. Test clearances with the whole sprite, place props relative to hands and surfaces, and anchor reactions above the character. Review at gameplay size and zoomed in.
- Add each scene and all assets to the offline cache. Test media seeking, missing assets, interaction in fullscreen, manual stops, continuation, skip and save preservation before release.

## Status menus and temporary combat resources

Keep live Rage and Hunger meters on the battle commands and held move inspections. In Status → Abilities and Character Guide, show the rules, per-action gains or costs, thresholds and calculated effects without the meter, even when opened during combat. Apply the same separation to future battle-only resources. Check switching heroes, selecting another move and returning from a guide so a combat meter never carries over into a Status page.

## Selective ability cooldowns

The current system uses personal turns and each hero’s unique mechanics. There is no MP cost. A one-turn cooldown means using a move on turn 1, taking another action on turn 2 and regaining the move on turn 3. Two turns means it returns on turn 4.

| Hero | Unrestricted core skills | One turn | Two turns |
| --- | --- | --- | --- |
| Wolf | Iron Oath | Night Wall, Gate Crash | — |
| Lily | Rose Jeté, Ribbon Waltz | Silk Pirouette on hit | — |
| Keanu | Ruby Flash, Caado Flare | Field Lunch | — |
| Ermagerd | Cinder Ink | Dark Star | Slow Eclipse |
| Suspense | Briar Grip | Banana Toss, Spring Howl | Silverback Roar |

Always leave one signature skill usable without a cooldown. Attack, Defend and items spend a turn and advance earlier timers. Resolve finishers still require 20 Resolve. A missed dance reduces its own new cooldown by one. Cinder Ink remains free of cooldowns outside Overload. During Overload, Cataclysm can apply Burn against Vesper. Target selection, cancellation, inspection, counters and Agility changes do not advance timers. A sleep turn counts. KO pauses recovery until the revived hero takes another turn. Keep timers across targets and any future waves within an encounter. Reset on escape, victory, defeat and a fresh fight.

### Future experiments · not enabled

- **Encore** — At maximum Rage, give Lily’s critical hits a chance to reset Silk Pirouette.
- **Arcane Echo** — Casting three different spells consecutively reduces each of Ermagerd’s active cooldowns by one turn.
- **Chronos Ring** — Shorten the first two-turn cooldown in a battle by one turn.
- **Hourglass Pendant** — Once per battle, Defend takes one extra turn off one cooldown.
- **Shield of Yesterday** — Wolf’s first Night Wall each battle skips its cooldown.
- **Dancer’s Encore** — Lily’s first successful Silk Pirouette each battle skips its cooldown.
- **Pocket Sundial** — Shorten the first healing cooldown each battle by one turn.
- **Haste** and **Slow** — Accelerate or delay cooldown recovery independently of initiative.
- **Rewind** — Make the last ability available again.
- **Time Theft** — Let an enemy steal a turn of recovery.
- **Temporal Reset** — Clear the party’s cooldowns once per battle.
- **Stasis** — Freeze recovery temporarily. Introduce these effects gradually through the Time Bandit and later encounters.

### Balance checks for future releases

Track situations where both party healing options are unavailable, recovery in three-round encounters, and continuous Silverback Roar coverage. Check staggering Banana Toss with Field Lunch before raising enemy damage. Review Ermagerd’s cooldowns after release playtesting and review Suspense’s after Natural Harmony playtests. Avoid layering unnecessary restrictions and keep standard durations at two turns or less.


## Economy expansion backlog after 4E

Keep these proposals separate from the current shop rules. Review each against starter, saving and exploration routes before implementation.

- Test partial trade-in discounts, including whether the old gear is surrendered and how to prevent duplicate credit after changing equipment.
- Consider rare optional-boss equipment and character-specific weapons. Keep the story viable without rare drops.
- Explore accessories with specialized passives and the cost of an additional equipment slot.
- Evaluate crafting, enhancement and any new currencies together with material availability and mobile inventory space.
- Consider merchant reputation, discounts and additional merchants. Compare against the existing Meridian Provisioner.
- Find optional uses for surplus gold after essential upgrades are affordable.
- Review Lily’s Treasure Hunter specialization alongside enemy drops, stealing, Luck and repeatable reward limits.

## Battle Lab expansion backlog after 4F.5

Keep one installable game with optional Developer Tools. Test future experiments in temporary sessions with no story rewards or journey writes.

- **Encounter setup** — Build custom enemy formations, adjust party levels and equipment tiers, and select boss behavior patterns. Validate levels, ownership and target limits before starting.
- **Training** — Add a training dummy and an optional unlimited enemy HP setting. Provide a clear way to stop long sessions.
- **Results** — Break down attacks, abilities, counters, lingering damage, effective healing, overhealing, protection and resource use by hero. Keep detailed statistics in the lab initially.
- **Reproduction** — Explore turn history, repeatable battle replays and automatic simulations with consistent random draws across builds.
- **Future combat rules** — Test environmental effects and custom status effects as those systems arrive. Clear all overrides on exit.

## Future quality-of-life work after Phase 4

Evaluate adjustable text size, combat speed, independent music controls, named saves, local profiles, controller navigation, in-game release history and localization. Cloud sync needs a separate plan for accounts, storage and conflicting saves. Keep the single game build and offline saves usable independently.

## Later chapters · Wolf proposals after 5B

Explore Shattering Bastion for temporary Defense reduction, Spectral Bastion for a spectral wolf follow-up, Last Stand for stronger barrier conversion at low HP, Guardian’s Momentum for timed Resolve spending, and combined party techniques. Test against Shield Reprisal and the two 20-Resolve finishers before increasing burst damage. These are proposals without assigned unlock levels.

### Keanu · Phase 5D art and future ideas

Use a single 18-frame Sizzling Caado sequence at every Hunger level. The bowl and number communicate Hunger. Keep the normal sleep transition after resolution. Condition-specific animation remains an option for other techniques.

Keanu earns Second Serving at Saffron Mill. Explore Caado Fusion, Elemental Cuisine, Overcooked, Midnight Feast, Master Chef’s Gambit and joint techniques with Lily or Ermagerd in future expansions.

### Quest options for future chapters

Consider archiving and favorites as the journal grows. Explore quest chains, prerequisites, regional completion, Guild boards and optional repeatable monster contracts. Review warnings for missable story content and a key item inventory during dungeon design. Keep character ability quests recoverable.

Follow the [permanent animation standard](ANIMATION.md) across the game. Use Second Serving as the full-body pose reference. Review older sequences in stages and record remaining exceptions.

Suspense is the oldest and most cautious companion. He follows procedure until someone needs help, speaks plainly about right and wrong, and lets a deadpan joke pass without explanation. He loses interest in little curiosities but stays focused on a rescue. Keep Iona’s story for later. Use complete pixel poses for companions, including each of the eagle’s twelve wingbeat frames.

Ermagerd helps people even when the physical work is difficult. Let his generosity cost him something, let him push back, and have him ask his friends for help when diplomacy fails. He can rescue a person and still insist on restitution. Keep the dry humor and his quiet support for friends.

Keep Lily’s crush on Keanu one-sided. He can exasperate Lily and still be the one Lily listens to. Show mutual friendship, respect refusals and let Lily learn to listen to others. Keanu is athletic, distractible, playful and easily tempted by money. Give him time to focus, work hard and quietly help people. Keep short sword, Caados and rice consistent.

Every new ability needs original character-specific pose frames in addition to any shared idle or transition frames. Keep weapon trails, roses and effects on discrete pixel cels.
