# Phase 5A · Level 5 advanced abilities

This page records the original 5A milestone. [Build 5B](BREAKER.md) activates Wolf’s technique. [Build 5C](ROULETTE.md) activates Lily’s technique. [Build 5D](CAADO.md) activates Keanu’s technique. [Build 5E](CONCOCTION.md) activates Ermagerd’s technique. [Build 5F](CANOPY.md) activates Suspense’s technique.

Check the Character Guide on either side of 440 XP. Before the threshold it shows the requirement. Once reached it identifies the hero’s planned technique and its role. A victory crossing the threshold highlights the milestone once. Existing saves go straight to the appropriate guide state. No new save fields, SP purchases, chapter gates or tutorial events are needed.

The five techniques are scheduled separately in [the roadmap](../ROADMAP.md). Start each with a three-turn cooldown for playtesting. The release gate checks the skill identifier, card name, cooldown and current party level. Wolf reserves book indexes 3–5 for his unique commands. Use index 6 for his advanced move. Never register the final identifier until targeting, execution, resource costs, animation and forecasts work together. Check the actual command as well as its menu and guide.

Run `node tests/verify.cjs --checks-only` for the threshold, save, victory and practice regressions. The advanced test uses temporary command definitions inside an isolated VM. Lab checks exercise the live simulated level and the return to the journey. Run `node tests/verify.cjs` to compare combat against Phase 4. When a new move ships, retain the original reference and explicitly test changes in outcomes.

To reproduce the upgrade check, create records at 439, 440 and 1570 XP on 4F.6. Serve 5A on the same origin and visit update-advanced.html. After offline readiness, disconnect, open time-bandit.html, compare the stored records before loading, then inspect each guide in portrait and landscape. Run tests/mobile.html online for the full layout sweep.
