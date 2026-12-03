import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — v2 (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
// Writes one classic banana cake recipe to /output/entry.txt.
// Gate: 1-1000 chars, UTF-8, not whitespace-only. Entry: 991 chars, 993 bytes.
// Classic: one pound each of flour, butter, sugar, eggs (8 large, weighed) and
// very ripe bananas, plus 1 tsp baking soda + 1 tsp baking powder. 5 steps,
// Bundt, 350F, 60-70 min. Variations: espresso-mocha; coconut + lime zest.
// Tips: moist crumb, even rise, banana flavour — each with a visible sign.
const recipe = `ONE-POUND BANANA CAKE
Self-raising flour 1 lb (454g), butter 1 lb, caster sugar 1 lb, eggs 1 lb (8 large, weighed), very ripe bananas 1 lb (3-4, black), 1 tsp baking soda, 1 tsp baking powder, 1 tsp vanilla, pinch of salt.
1. Heat oven 350F/175C, middle rack. Butter a 10-in Bundt tin, flour it. Mash bananas with a fork to a coarse pulp — dark banana ribbons stay.
2. Beat butter and sugar till pale and fluffy, 5 min. Add eggs one at a time, then vanilla.
3. Sift in flour, soda and powder, fold till just combined, stop at streaks. Fold in bananas, 3 turns only.
4. Pour into tin, bake 60-70 min. Never open the door before 50 min — the rise sinks. Ready when deep gold, top springs back, skewer has moist crumbs. Cool 15 min, turn out.
Variations: espresso-mocha (2 tsp instant coffee + 100g dark choc chunks); toasted coconut + lime zest (1/2 cup coconut, zest of 1 lime).
Tips: stop at streaks for a moist crumb; room-temp eggs and never open the door early for an even rise; mash with a fork, never a blender, and use nearly-black bananas only for real banana flavour. Smells of warm butter, ripe banana, golden crust.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
