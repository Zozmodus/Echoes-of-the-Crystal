# 4E.4F · Balance reference

[Live results](final-4e4f.csv) · [Study source](final-balance.js) · [Mobile checks](mobile.html)

## Reproduction

Run `node tests/verify.cjs` with Node 22 or later. This runs the functional checks and compares seven reports byte for byte. Add `--archive` for the twelve older reports. Use `--checks-only` for functional tests or `--smoke` for a small sample without comparing CSVs. The runner cannot overwrite references. Keep historical results and inspect differences before creating a versioned successor.

The complete set covers 490,195 simulated battles across 19 reports. It includes overlapping scenarios, experimental rules and historical controls. The live reference alone has 18,841 completed battles, with 798,203 checks. Losses are valid outcomes. Study code stays out of the player and the 43-entry offline manifest.

## Shipped rules

The 1,800 grid rows vary the focal hero, level, full party equipment tier, support and skill path. Each uses eight matched seeds with empty bags. Path 0 takes the first branch, 1 the second, and 2 alternates starting on the first. Other heroes follow the reference path. A support swap can also affect another hero. All five heroes receive the chosen equipment tier. Some gear is deliberately tested before normal shop access. These are deterministic regression cases, not estimated player win rates.

| Encounter | Level | Battles | Mean rounds | Mean party commands | Restored HP | Absorbed damage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Dewdrop trio | 1 | 2,880 | 1.32 | 5.36 | 0 | 3.63 |
| Tollpincher | 3 | 2,880 | 2.01 | 7.44 | 0.39 | 36.21 |
| Hushwing | 5 | 2,880 | 2.91 | 12.57 | 13.99 | 103.57 |
| Vesper | 7 | 2,880 | 4.01 | 18.54 | 41.88 | 235.32 |
| Voltara | 10 | 2,880 | 4.96 | 22.80 | 83.15 | 323.61 |

All coordinated grid parties won without a KO. The CSV stores totals per row. Divide by trials for a per-battle mean. Hero columns count HP removed including lingering effects and reprisals. Turns 0–4 are active commands in roster order. Healing excludes overheal. Absorption counts barriers consumed. Resolve counts finishers, Rage counts fights reaching 15, coma counts sleep entries, releases count forced casts and primal counts Awakenings.

## Route results

Each starts with 48 seeds. The reference, no-item, offensive, defensive, extra-encounter, mixed random skill and max-level fully equipped routes all cleared Voltara 48 times. The minimal route won all three story fights 48 times. It starts with no items but can use subsequent loot. The max-level route tests capped progression, not every side quest. The casual policy only attacks and applies Burn. It cleared Vesper 25 times and Voltara zero times. It never heals or uses other abilities. Check skill discoverability before considering any reduction in boss difficulty.

The reference party averaged 30.15 commands, 115.50 effective healing and 494.58 absorbed damage against Voltara. The mixed random policy averaged 35.75 commands, 268.77 healing and 558.79 absorbed damage. See [economy](ECONOMY.md) for shop and item use, [roads](ROADS.md) for group timing and [paths](PATHS.md) for branch tradeoffs.

## Release checks

The shell is 393,012 bytes versus 392,564 before this release. No media added. Run the hosted mobile checks and retain the viewport summary and timing table with each release. The page checks 11 dimensions and reports a sampled heap value where available. This may cover unrelated browser allocations. It excludes full asset loading and cannot certify native memory use. The test includes rapid successive item selections, rotation, shop previews, Awakening and all five skill trees. Physical touch, resume and disconnected startup remain device checks.

The edge suite covers duplicate actions, escape, retry, inventory, counter and lingering victories, multi-target defeat, recoil, max Hunger and Harmony at victory and revival with cooldowns. Individual suites cover the remaining hero mechanics. Leave player stats, rewards, costs and art unchanged until a reproducible defect or play evidence warrants adjustment.

### Hosted Chrome reference · 4E.4F

[Release b86de72](https://github.com/Zozmodus/Echoes-of-the-Crystal/commit/b86de72332a176fcd7bf2f898237aa39e349821f) passed all 11 viewports with no layout failures or missed timing targets. The smallest measured skill or Awakening button dimension was 48 CSS pixels. The isolated test sampled up to 364 DOM elements and 3.2 MiB of JavaScript heap. Compare repeat runs on the same browser class. Timing includes synchronous layout and excludes painting, input delay and initial loading.

| Operation | Median ms | 95th percentile ms | Target ms |
| --- | ---: | ---: | ---: |
| Open | 11.3 | 58.7 | 200 |
| Hero | 6.6 | 28.6 | 100 |
| Filter | 5.5 | 13.8 | 100 |
| Inspect | 4.8 | 16.0 | 150 |
| Forecast | 1.7 | 8.7 | 150 |
| Undo | 8.7 | 22.9 | 100 |
| Redo | 7.2 | 18.3 | 100 |
