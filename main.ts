// fried-rice-20261203: validates the seriously upgraded fried rice recipe
// and writes it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-1000 Unicode code points, UTF-8 text. Brief: complete recipe with
// exact sauce amounts, protein, vegetables, egg, aromatics, times and heat,
// two variation ideas, three tips for grains that stay separate, smoky, never soggy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;
const ENTRY =
  "Seriously Upgraded Fried Rice. Sauce: 1 tbsp soy sauce, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar. 2 cups day-old rice, 150 g diced chicken, 2 eggs, 1/2 cup peas and carrots, 3 cloves garlic, 2 spring onions, 1 tbsp oil, 1 knob butter. Heat the wok on high for 2 minutes until smoking. Fry the chicken 3 minutes until golden at the edges, set aside. Scramble the eggs 30 seconds, set aside. Oil in, garlic 20 seconds until fragrant, rice in, press flat, sear 2 minutes undisturbed until the bottom crackles for wok hei. Pour the sauce around the edges, toss 1 minute. Fold in chicken, egg and veg, 1 minute. Kill the heat, toss in the butter and spring onions so they stay bright. Variations: (1) swap chicken for prawns, chilli and lime; (2) kimchi with a fried egg on top. Tips: (1) day-old cold rice only; (2) wok screaming hot, never crowd it; (3) sauce around the edges, never on top, so the grains stay separate and smoky, never soggy.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief demands a complete recipe: sauce, protein, veg, egg, aromatics,
// two variations and three tips.
for (const need of ["Sauce:", "chicken", "eggs", "peas", "garlic", "Variations:", "Tips:"]) {
  if (!ENTRY.includes(need)) throw new Error(`entry is missing ${need}`);
}
if (!/wok hei/i.test(ENTRY)) {
  throw new Error("entry must name the smoky wok-hei upgrade");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
