# 4E.4C · Specialization comparison

[Matched branches](paths-balance.csv) · [Current journey](journey-4e4c.csv) · [Previous journey](journey-4e4b.csv)

## Decisions

- Growing Appetite retains its stats and grants +15% Ruby Flash and Caado Flare damage at 10 or more Hunger before casting. Grand Caado applies only below 10, including in mixed builds. The threshold rewards managing Hunger near sleep. It does not change Hunger costs.
- Five-Star Feast increases the Well Rested bonus from 25% to 30% for two active turns. The base bonus remains 20%. Waking alone provided little extra damage, so pair this with the earlier Growing Appetite change.
- Last Dance changes Attack per Rage from 3.25% to 4%, reaching +80% at 20. This is an Attack modifier. It does not multiply the entire dance. Silk Veil, barrier and recovery values remain unchanged.

## Results

Run `node tests/balance.cjs --paths`. There are 524 rows of 32 matched seeds. Vary one hero in the reference party at levels 1, 3, 5, 7 and 10 using starter and Brass equipment, standard supports, empty bags and coordinated or aggressive commands. Compare both branches and alternating tiers. Levels 7 and 10 use Vesper and Voltara. Lower levels use the opening trio, Tollpincher and Hushwing respectively. The prior plan restores 4E.4B combat formulas. High and wake isolate Keanu's changes, both combines them and rage tests Lily's new scaling. Alternating tiers skip Growing Appetite and Last Dance. Hybrid threshold tests also run in the Keanu regression suite.

Level 10 effective damage per active command, pooled across 256 fights per entry. Counters and lingering damage count toward the hero. A sleep skip is recorded separately. Rows use the same seeds across policies and equipment.

| Hero | First branch | Second branch before | Second branch after | Tradeoff |
| --- | ---: | ---: | ---: | --- |
| Wolf | 109.09 | 133.35 | 133.35 | Bastion parties absorbed 70,352 damage versus 46,892 for Retaliation. |
| Lily | 161.59 | 129.39 | 131.14 | Frustration also provided 2,200 barrier and 473 effective self-healing after tuning. |
| Keanu | 141.09 | 88.82 | 91.20 | Bottomless Appetite provided 4,464 Field Lunch barrier and 4,433 effective Lunch healing after tuning. |
| Ermagerd | 182.85 | 172.57 | 172.57 | Compare recoil and release choices before narrowing the damage gap. |
| Suspense | 54.67 | 72.91 | 72.91 | Wild Healer parties restored 16,590 HP versus 14,099 for Beast Guardian. |

At level 7, Growing Appetite raised active damage from 83.28 to 84.81, with 35 party KOs in each set. At level 10 the high-Hunger rule alone produced 90.96 and the wake bonus alone produced 88.97. The two offensive paths still lead. Revisit the gap with regular groups before increasing these bonuses again.

Direct healing and shields measure accepted amounts from Lily's results, Field Lunch and immediate ape forms only. Party totals include other sources. Accepted barrier can expire unused. Fight durations affect recovery opportunities and damage taken. These simulations measure the selected strategies, not actual player choices.
