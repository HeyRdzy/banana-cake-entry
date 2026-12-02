import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — 998 characters, inside the 1000-char gate.
// Five 1-lb ingredients in pounds and grams, mixing + baking steps with times
// and temperatures, two genuinely different variations, three fail-proof tips.
const entry = `ONE POUND, ONE PERFECT BANANA CAKE
Flour, butter, sugar, eggs, bananas: 1 lb (454 g) each; 8-9 eggs, 4 spotted. + 2 tsp baking soda, 1 tsp baking powder, 1 tsp salt.
1. Oven 175C/350F. Butter + flour two 9x5-in loaf pans.
2. Mash bananas to a pulp.
3. Cream butter + sugar 4-5 min till pale. Beat in eggs one by one.
4. Stir in bananas. Fold in flour, soda, powder, salt in 2 batches; stop at no dry streaks.
5. Level it. Bake 55-65 min till skewer has moist crumbs, top springs back, edges pull away.
6. Cool 10 min in pan, turn out. Buttery golden crumb, caramel-banana aroma, banana in every bite.
VARIATIONS: (1) Chocolate-walnut: +150 g dark chocolate + 100 g toasted walnuts, cocoa sugar. (2) Brown-butter cinnamon: brown the butter, 100 g brown sugar, cinnamon-sugar pan, rum drizzle.
TIPS: Moist: stop once flour is in; overmix = tough, dry. Rise: room-temp eggs + butter, level it, oven shut till 45 min or centre sinks. Flavour: black-spotted bananas only; pinch of salt lifts the banana.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
