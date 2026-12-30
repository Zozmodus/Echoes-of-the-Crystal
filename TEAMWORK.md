# Phase 6H · Ability integration

Run `node tests/integration.cjs` for the full comparison or add `--smoke` for one seed. The test runs the shipping battle logic with rendering, audio delays and saving disabled. The JSON includes casts by hero in party order, victories, actions, rounds and surviving party members. Run `node tests/verify.cjs --smoke` for the wider suite, including the separate forecast checks in `tests/teamwork.js`.

## What the trials showed

The 6G and 6H builds produced identical aggregate combat results and cast counts across 23,040 matched trials. No balance coefficients changed. Each of the 32 quest ownership combinations was tested at levels 5, 6, 7, 8 and 10 against the Rimefang group, Vesper and Voltara. Each used two skill paths, gear ranks 0 and 2, three starting conditions or strategies, and four seeds. Each seed uses one pace. Within a seed all parties have the same starting experience, equipment and random sequence until their actions diverge.

All trials ended in victory. At levels 5 and 6 every ownership combination matched the corresponding unearned party in outcome, round count, action count, final HP and random state. The results below cover levels 7, 8 and 10 only. Each row covers 144 trials per ownership group.

| Strategy | Actions without quests | Actions with all five | Allies standing without quests | Allies standing with all five |
| --- | ---: | ---: | ---: | ---: |
| Full health, rotating skills | 17.94 | 19.05 | 5.00 | 5.00 |
| Lily down, Keanu at 35% HP | 18.97 | 22.28 | 4.00 | 4.83 |
| Basic attacks on even rounds | 24.99 | 26.46 | 4.91 | 4.92 |

The rescue trials demonstrate the tradeoff between spending actions on recovery and attacking. Extra actions include turns taken by revived characters. The policy deliberately uses available abilities in a fixed priority order. These figures do not predict individual player decisions or imply that learning a technique slows a party down.

## Story progression

Twelve additional parties began at level 5 with no quest rewards. The test runs Tollpincher, the Hushwing, both seal encounters and Vesper, carrying XP and story flags between fights. Both paces, both gear sets and both skill paths plus unspent SP all cleared the route. These are direct battle entries. Map access, shop affordability, travel and real play time still need separate validation.

## Follow-up

In 6I, check the playable route with skipped, interrupted, early and completed quests and offline saves. In Phase 8, measure difficulty with real travel, equipment budgets and less predictable play. The perfect win rate here leaves little evidence about whether the hardest fights are challenging enough. Keep progression rates and combat values stable until that comparison.
