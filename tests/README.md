# Sections of the Crystal regression checks

See [Build 6B.1C](JOURNAL.md) for filters, progress history, reward visibility and tracking.

See [Build 6B.1B](QUESTS.md) for quest categories, level gates, early completions and existing saves.

See [Build 6B.1A.1](ADVENTURE-PACE.md) for battle rewards, pace selection and upgrade coverage.

See [Build 6B](DUTY.md) for Wolf’s quest, Guardian’s Intercession and encounter checks.

See [Build 6A](PERSONAL.md) for invitations, story progress, save compatibility and reward checks.

See [Build 5I](PHASE5.md) for paired strategies, emergency healing, frozen references and release checks.

See [Build 5H](SYNERGY.md) for party synergies, support swaps, equipment comparisons and knockout checks.

See [Build 5G](PRESENTATION.md) for guides, forecasts, Battle Lab replays and mobile checks.

See [Build 5F](CANOPY.md) for automatic rescue targeting, Gibbon chains, frame timing and balance checks.

See [Build 5E](CONCOCTION.md) for Ermagerd’s flask animation, bonus ticks and balance checks.

See [Build 5D](CAADO.md) for Keanu’s hybrid damage, Hunger thresholds and animation checks.

See [Build 5C](ROULETTE.md) for Lily’s multi-hit combat, frame holds and balance checks.

See [Build 5B](BREAKER.md) for Wolf’s new move and the paired battle study.

See [Phase 5A](ADVANCED.md) for level gates and upgrade checks.

See [Phase 4 Stable](PHASE4.md) for the release baseline and chapter checks.

See [practice isolation](LAB.md), [combat timing](TURNS.md), [equipment](EQUIPMENT.md) and [skill redistribution](REDISTRIBUTION.md).

## Build 4F.1 · Journey saves

Run `node tests/verify.cjs --checks-only` for the [save checks](SAVE-INTEGRITY.md), gameplay regressions and offline checks. The mobile harness exercises slot creation, overwrite prompts and resuming in isolated storage.

## Build 4E.4F · Acceptance benchmark

See [live results and interpretation](FINAL.md). Run `node tests/verify.cjs` from the repository root, or add `--archive` to include all historical comparisons. Run `node tests/balance.cjs --final` for just the live benchmark.

## Build 4E.4E · Equipment and supplies

Run `node tests/balance.cjs --economy` to replay [the economic comparisons](ECONOMY.md) against [economy-balance.csv](economy-balance.csv). The regression suite includes shop prices, gear ownership, item targets and invalid purchases. The mobile test covers purchase quotes and effective healing previews.

## Build 4E.4D · Regular encounters

Run `node tests/balance.cjs --roads` to replay the [encounter comparisons](ROADS.md) against [roads-balance.csv](roads-balance.csv). Run `node tests/regression.cjs` to check the actual map selection thresholds. Fixed journey formations and boss settings retain their previous references.

## Build 4E.4C · Specializations

Run `node tests/balance.cjs --paths` to replay [branch comparisons](PATHS.md) against [paths-balance.csv](paths-balance.csv). Run `node tests/balance.cjs --journey` for [live journeys](journey-4e4c.csv). The resource study and historical comparisons restore the previous three talent formulas inside their VM.

## Build 4E.4B · Gauge timing

Run `node tests/balance.cjs --resource` to replay [the five gauge comparisons](RESOURCES.md) against [resource-balance.csv](resource-balance.csv). The frustration plan uses the shipped Silk Veil rule. The prior plan models 4E.4A. See [archived 4E.4B journeys](journey-4e4b.csv). The boss HP sweep still matches its original reference.

## Build 4E.4A · Boss pacing

Run `node tests/balance.cjs --pacing` to replay [21 HP settings](PACING.md) against [pacing-balance.csv](pacing-balance.csv). The [4E.4A journeys](journey-4e4a.csv) remain archived. The sweep changes each boss’s maximum HP only in the VM, including Vesper’s rewind ceiling. The live journey uses the actual game values.

For reproducibility, `--journey --historical` and the older individual, party and baseline studies restore the original Silk Veil bonus and four 4D.5 HP values inside their test VM. Their reports and CSVs remain historical controls. Use `--smoke` for a short check. Only use `--write` when deliberately replacing the selected reference after review.

Run `node tests/regression.cjs` from the repository root using Node 22 or newer. No dependencies, network access or credentials are needed. A failed assertion returns a nonzero exit code. The suite reads the game script directly from the player entry point. Update the release filenames in the tests when publishing a new release.

- **saves.js** uses temporary storage for migration, recovery, quota errors, import cancellation and Battle Lab isolation.
- **skills.js** covers skill visibility, pending builds, forecasts, branch filters, swap previews, resets, history and discarding edits. The browser APIs and art are stubbed.
- **builds.js** checks five heroes at levels 1, 3, 5, 7 and 10 with no skills, left and right specializations, and alternating selections. The hybrid at level 1 has only one tier. It checks costs, hints, numeric outputs, equipment and supports. An observable forecast difference does not establish combat balance.
- **matrix.js** enumerates affordable tier prefixes and validates every single refund against the common rules.
- **offline.cjs** simulates a clean install, stale release, interrupted upgrade, a two-write quota, restart and audio seeking.

## Browser pass

Serve the repository over HTTP or use GitHub Pages. Open [mobile.html](mobile.html) and select **Run checks**. Keep the tab visible. The test loads the current release in a sandbox with no origin access and in-memory storage stubs. It skips startup assets and service worker registration. It renders the actual skill menu in eleven viewport sizes, measures synchronous work including layout, and checks pending state across rotation. A timing miss is a signal to repeat on a representative device. These numbers exclude input latency, painting and browser startup.

Before sign-off on devices, test Android and iOS with a disposable journey. Check scrolling, large text, rotation with an open inspection, fullscreen, resume after backgrounding, and a disconnected launch after the update. Record device, browser, timing results and any issues. Do not clear storage on a device with real saves.

These files stay outside the game and its offline manifest. Run them after changes to progression, menu layout, saves or caching.

## Wolf combat integration

The runner also executes wolf.js in an isolated game with accelerated timers and deterministic rolls. It exercises the live action and enemy turn handlers across four shields and six supports, including counter thresholds, shielding, healing, taunts, group attacks, KO and both finishers. The checks use simulated combat and do not assess animation timing or physical touch behavior.

## Lily combat integration

The same runner loads lily.js in a fresh combat simulation. Rolls just above and below the displayed thresholds exercise misses, normal hits and critical hits. Independent expected values cover attack scaling, damage, accuracy, Rage, healing and barrier limits. Multi-turn checks include cooldowns, Prima Donna, items, KO and revival.

## Keanu combat integration

keanu.js checks Hunger and damage thresholds, support and gear combinations, targeting, cancellation, solo meals, healing and barrier caps. It exercises turn progression through sleep, KO, revival, initiative changes and two active rested turns. It also checks that a finishing blow at 20 Hunger leaves no pending sleep.

## Ermagerd combat integration

ermagerd.js checks spell and release values independently at multiple levels and Instability thresholds. It runs ordered enemy phases, the standard three-spell rotation, both duration paths, Vesper’s rewind, forced releases, Meditation expiry, knockout and cooldown scenarios. Group forecasts assume enemies survive until their effects take place and other actors leave the effects unchanged.

## Suspense combat integration

suspense.js exercises all 24 transformation orders, repeated and interrupted chains, personal cooldowns, healing thresholds, all four awakenings and party interactions. Synthetic removable and permanent ailments check the cleanse rule. The mobile page also checks the four awakening choices for target size, clipping and horizontal overflow at each viewport.

## Combat measurements

Run with Node 22+ from the repository root. The regression and measurement runners share the isolated browser stubs in engine.cjs.

- `node tests/balance.cjs --smoke` checks two levels and a small encounter sample without changing files.
- `node tests/balance.cjs` runs the full matrix and fails on any difference from [baseline.csv](baseline.csv).
- `node tests/balance.cjs --write` intentionally replaces the reference after a reviewed combat change. Review the diff, refresh [the report](BASELINE.md) and rerun both suites before publishing.

The runner instruments a temporary copy of the game script. If an observation point moves or becomes ambiguous, check the combat logic and update the observer before accepting new measurements.

### Wolf strategy and passive comparisons

Run `node tests/balance.cjs --wolf` to reproduce the [Wolf study](WOLF.md) against [wolf-balance.csv](wolf-balance.csv). Add `--smoke` for a reduced sample or `--write` to replace only the Wolf reference after review. Run the original baseline and regression suite separately. The Wolf extension operates inside the temporary VM and adds checks for Resolve sources, barrier consumption, counters, thresholds and turn progress.

### Lily accuracy, Rage and passive comparisons

Run `node tests/balance.cjs --lily` to reproduce [Lily's study](LILY.md) and compare it with [lily-balance.csv](lily-balance.csv). Add `--smoke` for a small sample or `--write` to replace only the Lily reference after review. Use one hero flag at a time. Forced misses, extended enemy health and observers exist only in the measurement VM. Run the general baseline, Wolf study and regression suite separately after changing the shared harness.

### Keanu Hunger, sleep and meal comparisons

Run `node tests/balance.cjs --keanu` to reproduce [Keanu’s study](KEANU.md) against [keanu-balance.csv](keanu-balance.csv). Use `--smoke` for a reduced run. Only use `--write` to replace this reference after a reviewed change. The runner checks Hunger sources and resets, the wake and rested turn counts, meal targeting and barrier absorption. The general, Wolf and Lily references each run separately.

### Ermagerd Instability, releases and effect timing

Run `node tests/balance.cjs --ermagerd` to reproduce [Ermagerd’s study](ERMAGERD.md) against [ermagerd-balance.csv](ermagerd-balance.csv). Add `--smoke` for reduced coverage or `--write` to replace just this reference after review. Run the general, Wolf, Lily and Keanu suites separately. The measurement VM checks stage counts, release effects, damage and Instability accounting, Vesper’s rewind and nonlethal recoil.

### Suspense Harmony and healing comparisons

Run `node tests/balance.cjs --suspense` to compare [Suspense’s study](SUSPENSE.md) with [suspense-balance.csv](suspense-balance.csv). Add `--smoke` for a small sample or `--write` to replace this reference after review. The long healing simulations allow 90 rounds. Other studies retain their original 30-round limit. Rerun each earlier reference and the regression suite after changing the common harness.

### Party defense and barrier timing

Run `node tests/balance.cjs --defense` to reproduce the [party defense report](DEFENSE.md) data and compare it with [defense-balance.csv](defense-balance.csv). Add `--smoke` for reduced sampling or `--write` to replace just this reference after review. The defense VM exercises controlled three-phase sequences and full battles with a 90-round limit. It checks the strongest ward, Defend, weakening, barrier caps, per-hit losses and where each barrier point went. Rerun the original and five individual studies separately after changes to the shared scripts.

### Party recovery, regeneration and inventory

Run `node tests/balance.cjs --recovery` to compare the [recovery study](RECOVERY.md) with [recovery-balance.csv](recovery-balance.csv). Add `--smoke` for a short check or `--write` to replace this reference after a reviewed change. The runner checks recipient and source totals, HP changes, remaining regeneration and each item type. Series trials carry remaining stock between simulated fights without writing to journey storage. Other studies run separately.

### Party offense and targeting

Run `node tests/balance.cjs --offense` to compare the [offense study](OFFENSE.md) with [offense-balance.csv](offense-balance.csv). Use `--smoke` for two seeds per row or `--write` to replace the reference after review. The offline runner checks raw and effective damage, per-hero overkill, resource changes and enemy HP. Compare wins before command counts. Charged openings are separate from natural starts. Run the regression suite and each earlier reference separately after shared changes.

### Shared vulnerabilities and recovery

Run `node tests/balance.cjs --vulnerability` to reproduce the [vulnerability study](VULNERABILITY.md) and compare with [vulnerability-balance.csv](vulnerability-balance.csv). Use `--smoke` for two seeds per row. Use `--write` only to replace a reviewed reference. Tests run in memory with no journey saves. Natural battles, imposed cooldowns, pre-existing KOs, forced final actions and the isolated Well Rested comparison are labeled separately. The runner checks cooldowns, moves, sleep, wake-up, KOs, revivals, item use and damage. Rerun all earlier references after changing shared code.

### Party builds, equipment and support combinations

Run `node tests/balance.cjs --builds` to compare the [customization study](BUILDS.md) with [builds-balance.csv](builds-balance.csv). Use `--smoke` for one seed per configuration. The finalist count can differ with the sample. Only `--write` on a full run replaces this reference. The offline VM checks equal SP investment, unique supports, equipment scaling, price limits, stock and damage attribution. Screening and finalist validation use separate seed ranges. Run earlier studies individually after any shared harness change.

### Full encounter and journey stress tests

Run `node tests/balance.cjs --journey --historical` to compare the [encounter review and priorities](JOURNEY.md) with [journey-balance.csv](journey-balance.csv). Use `--smoke` for one seed per scenario. Later rows disappear when an opening seed loses. Only use `--write` to replace the reference after review. The study runs the game's reward, inventory and purchase functions inside the test VM with saving and presentation disabled. Other balance studies retain their isolated practice rewards. Run all earlier balance references and regression checks after changing the shared runner.
