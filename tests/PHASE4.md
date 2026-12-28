# Phase 4 Stable · Build 4F.6

The single installable game retains save format 1, combat tuning and historical launch links. The update guards against repeated story transitions and taps on removed controls. Narrow hero tabs accommodate the longer names. The Level 5 moves remain in design.

## Reproducible checks

Run `node tests/verify.cjs --checks-only` from the repository root. This includes save recovery, equipment, skill and Lab checks, both chapter routes, worker and launch file consistency, manifest icons, stale releases, failed cache writes and the seven [reference hashes](phase4-reference.json).

[Chapter routes](chapter.js) use deterministic rolls, suppressed random encounters, immediate timers and simulated cutscenes. Both reached the ferry. One skipped gear purchases, passives and optional bosses. The other covered both optional bosses, eight chests and both side quests. This tests progression and recovery under controlled conditions.

Run `node tests/verify.cjs` for the full comparison. Seven studies matched their stored CSVs across 195,730 simulated battles, including overlapping scenarios. These are reference results for future tuning. See [acceptance results](FINAL.md) for interpretation.

## Browser checks for this release

Serve the repository on localhost and open tests/mobile.html. Chromium passed 11 viewport sizes with 48 px controls and no harness timing failures. Additional menu checks included 320 px width and larger text at 360 and 640 px. The opening reached Bellwater offline.

For the upgrade check, start with 4F.5 on the same origin, populate the autosave and three slots, equip gear and a support, then enter Battle Lab and modify practice supplies and gold. Serve 4F.6, visit update-phase4.html, wait for readiness and disconnect. Launch the manifest start URL. All four stored records survived unchanged, practice gold stayed isolated and all 42 entry points served the same game offline. The cache list covers 43 resources. After three batches of 15 menu and battle escape cycles the page returned to 56 elements each time, with about 2.5 MB of used JS heap after collection. These observations are from emulated mobile Chromium. Physical device installation and OS eviction behavior remain untested.

## Passive reference

The following descriptions reflect the release game at default state. See the in-game forecasts for conditional effects.

### Wolf

| Skill | SP | Effect |
| --- | --- | --- |
| Reinforced Guard | 1 | Vitality +3 |
| Shield Training | 1 | Attack +4 |
| High Guard | 1 | Shield Bash grants Wolf 5 barrier |
| Battering Ram | 1 | Shield Bash damage +6 |
| Runic Plating | 1 | Magic Defense +4 |
| Watchful Eye | 1 | Luck +3 |
| Guardian’s Presence | 2 | Defend grants 5 barrier to each living hero |
| Challenger | 2 | Iron Oath damage +15 |
| Fortification | 2 | Night Wall and Gate Crash barrier +15% |
| Reprisal | 2 | Counter damage +20% |
| Breakwater | 2 | Vitality +4 · Magic Defense +3 |
| Gatebreaker | 2 | Gate Crash damage +18 |
| Unyielding | 3 | Vitality +5 · Magic Defense +4 |
| Fighting Spirit | 3 | First hit on Wolf per enemy phase grants +1 Resolve within the limit of 6 |
| Protector’s Instinct | 3 | Heal Wolf for 5 HP when another hero’s barrier absorbs damage, up to 15 HP per enemy phase |
| Vengeful Knight | 3 | Attack +6 · Luck +3 |
| Lodestar | 3 | Each living hero gains 5 barrier at round end while Wolf stands |
| Black Sunrise | 3 | Counters at 15+ Resolve grant Wolf 8 barrier |
| Living Fortress | 4 | Start battle with 10 + level barrier each. Last Bastion heals each living hero for 15 HP |
| Retribution | 4 | At 20 Resolve, add 50% of Shield Bash damage to counters |

### Lily

| Skill | SP | Effect |
| --- | --- | --- |
| Perfect Posture | 1 | Agility +3 |
| Sharpened Edge | 1 | Attack +4 |
| Catstep | 1 | Basic Attack hit chance +5 percentage points |
| Bruised Ego | 1 | Basic Attack miss grants 2 extra Rage |
| Lucky Step | 1 | Luck +3 |
| Thick Skin | 1 | Vitality +3 |
| Opening Night | 2 | Rose Jeté damage +15 |
| Silk Veil | 2 | First miss of the encounter grants 5 extra Rage |
| Perfect Line | 2 | Dance hit chance +5 percentage points |
| Temper Tantrum | 2 | Ribbon Waltz miss grants 3 extra Rage |
| Heel Turn | 2 | Any critical dance heals Lily for 10 HP |
| Wild Waltz | 2 | Ribbon Waltz damage +22 |
| Graceful Execution | 3 | Agility +4 · Luck +3 |
| Seeing Red | 3 | Attack +6 · Luck +3 |
| Prima Donna | 3 | Landing a dance adds 5 percentage points to the next attack or dance’s critical chance. Does not stack. |
| Fan Guard | 3 | Miss an attack or dance to gain 8 barrier, even at full Rage |
| Final Bow | 3 | Silk Pirouette damage +20 |
| Dramatic Exit | 3 | At 15+ Rage, each successful attack or dance heals Lily for 8 HP |
| Standing Ovation | 4 | Critical hits deal 180% damage instead of 150% |
| Last Dance | 4 | Each Rage grants +4% Attack, up to +80% |

### Keanu

| Skill | SP | Effect |
| --- | --- | --- |
| Apprentice Dealer | 1 | Magic Attack +4 |
| Hearty Appetite | 1 | Vitality +4 |
| Sharpened Edge | 1 | Attack +4 |
| Second Helping | 1 | Field Lunch heals the chosen ally for 12 more HP |
| Ruby Resonance | 1 | Ruby Flash damage +15 |
| Comfort Food | 1 | Field Lunch heals Keanu for 10 more HP |
| Quick Draw | 2 | Agility +3 |
| Iron Stomach | 2 | Magic Defense +4 |
| Lucky Hand | 2 | Luck +4 |
| Midnight Snack | 2 | Basic attacks restore 6 HP, even on a miss |
| Arcane Deck | 2 | Caado Flare damage +25 |
| Family Recipe | 2 | Field Lunch grants each diner 12 barrier |
| Spellblade Training | 3 | Attack +4 · Magic Attack +4 |
| Growing Appetite | 3 | Vitality +4 · Magic Attack +4 · Ruby Flash and Caado Flare deal 15% more damage when cast at 10+ Hunger |
| Perfect Shuffle | 3 | Ruby Flash adds 4 Hunger instead of 5 |
| Food for Thought | 3 | Gain 20 barrier on entering Food Coma |
| Royal Flush | 3 | Caado Flare critical chance +10 percentage points (50% cap) |
| Breakfast of Champions | 3 | Recover 15% of maximum HP on waking |
| Grand Caado | 4 | Ruby Flash and Caado Flare deal 20% more damage when cast below 10 Hunger |
| Five-Star Feast | 4 | Well Rested boosts all six stats by 30% instead of 20% for two active turns |

### Ermagerd

| Skill | SP | Effect |
| --- | --- | --- |
| Arcane Initiate | 1 | Magic Attack +4 |
| Studious Mind | 1 | Magic Defense +4 |
| Burning Quill | 1 | Cinder Ink direct damage +12 |
| Smoldering Pages | 1 | Burn damage +6 per tick |
| Unstable Formula | 1 | Luck +4 |
| Forbidden Text | 1 | Blight damage +8 per tick |
| Falling Star | 2 | Dark Star damage +18 |
| Reinforced Robes | 2 | Vitality +4 |
| Quick Casting | 2 | Agility +3 |
| Lingering Embers | 2 | Cinder Ink inflicts Burn for 4 rounds instead of 3 |
| Explosive Ink | 2 | Slow Eclipse direct damage +18 |
| Endless Night | 2 | Slow Eclipse inflicts Blight for 4 rounds instead of 3 |
| Grand Magus | 3 | Magic Attack +5 · Luck +3 |
| Ancient Wisdom | 3 | Magic Attack +4 · Magic Defense +4 |
| Dangerous Experiment | 3 | At 15+ Instability, direct spells gain 8 percentage points of critical chance (50% cap) |
| Controlled Chaos | 3 | Reduce the Magic Defense penalty by 5 percentage points, down to zero |
| Uncontrolled Power | 3 | At 15+ Instability, direct spells deal 10% more damage. Excludes releases and ticks. |
| Tranquil Mind | 3 | Meditation restores 20% of max HP instead of 15% |
| Apocalypse | 4 | Cataclysm deals 165% of unburned Dark Star damage instead of 140% |
| Final Chapter | 4 | Arcane Discharge deals 150% of its normal bonus tick damage. Base hit stays at 110%. |

### Suspense

| Skill | SP | Effect |
| --- | --- | --- |
| Natural Remedy | 1 | Magic Attack +3 |
| Thick Hide | 1 | Vitality +4 |
| Ripe Bananas | 1 | Banana Toss heals 6 more HP per ally |
| Powerful Grip | 1 | Briar Grip damage +12 |
| Quick Climb | 1 | Agility +3 |
| Primal Strength | 1 | Attack +4 |
| Soothing Song | 2 | Spring Howl heals 5 more HP per tick |
| Protective Instinct | 2 | Silverback Roar grants each living ally 6 barrier |
| Gentle Spirit | 2 | Magic Defense +4 |
| Dense Fur | 2 | Magic Defense +4 |
| Fruit Basket | 2 | Banana Toss grants each living ally 6 barrier |
| Jungle Feast | 2 | Briar Grip restores 10 HP to Suspense |
| Forest Wisdom | 3 | Magic Attack +4 · Agility +3 |
| Alpha Presence | 3 | Attack +5 · Vitality +3 |
| Lingering Melody | 3 | Spring Howl lasts 4 rounds instead of 3 |
| Territorial Roar | 3 | Silverback Roar reduces magic damage by 45% instead of 40% |
| Emergency Care | 3 | Normal Banana Toss heals each ally below 30% HP for 10% more |
| Apex Predator | 3 | At 15+ Harmony, normal Briar Grip deals 15% more damage |
| Nature's Bounty | 4 | Miracle Banquet heals for 175% of Banana Toss instead of 150% |
| King of the Jungle | 4 | Sanctuary grants 30 barrier and 25% physical protection. Magic protection stays at 50%. |
