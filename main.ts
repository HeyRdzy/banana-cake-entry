import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — 994 characters, inside the 1000-char gate.
// Five 1-lb ingredients in pounds and grams, mixing + baking steps with times
// and temperatures, two genuinely different variations, three fail-proof tips.
// Revision (v2): exact egg/banana counts (9 large eggs, 5-6 black-spotted
// bananas, peeled, all 454 g); salt contradiction removed (pinch-of-salt tip
// replaced by a ripeness tip); room-temp moved to step 1; "Level it" cut.
const entry = `ONE POUND, ONE PERFECT BANANA CAKE
Flour, butter, sugar: 1 lb (454 g) each; 9 large eggs (454 g); 5-6 black-spotted bananas, peeled, 454 g. + 2 tsp soda, 1 tsp baking powder, 1 tsp salt.
1. Oven 175C/350F. Room-temp butter + eggs. Grease + flour two 9x5-in loaf pans.
2. Mash bananas to a pulp.
3. Cream butter + sugar 4-5 min till pale. Add eggs one by one.
4. Stir in bananas. Fold in flour, soda, powder, salt in 2 batches; stop at no dry streaks.
5. Bake 55-65 min till skewer has moist crumbs, top springs back, edges pull away.
6. Cool 10 min in pan, turn out. Moist, tender crumb, golden top, banana in every bite.
VARIATIONS: (1) Chocolate-walnut: +150 g dark chocolate + 100 g toasted walnuts. (2) Brown-butter cinnamon: brown the butter, swap in 100 g brown sugar, cinnamon-sugar pan.
TIPS: Moist: stop once flour is in; overmix = tough, dry. Rise: level batter in pan, oven shut till 45 min or centre sinks. Flavour: black-spotted bananas only; riper = sweeter, pale ones bake bland.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
