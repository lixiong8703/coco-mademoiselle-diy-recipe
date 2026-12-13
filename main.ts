// Mademoiselle at Home: one short DIY inspired-by perfume recipe.
// Entry for make.fun competition u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186
// Original inspired-by blend from Coco Mademoiselle's public notes; not a copy
// of the commercial formula. Writes the recipe to /output/entry.txt
// (UTF-8, 1-800 chars per the kit gate). Zero dependencies, zero network,
// deterministic: two runs produce byte-identical output.
//
// Revision note: first draft ran at 789 chars (only 11 under the gate).
// This rewrite tightens wording to leave >=20 chars of margin and clarifies
// the twist (lychee oil, not fresh fruit), the patch-test site (inner arm)
// and ventilation (ventilate room), without changing any dose.
//
// Formula design (verified by hand before writing):
//   Concentrate 3.0 mL = 60 drops (1 drop ~ 0.05 mL):
//     Top:   Sicilian orange 12/0.6 + bergamot FCF 8/0.4
//     Heart: May rose 10/0.5 + jasmine 6/0.3 + lychee fragrance oil 4/0.2
//     Base:  patchouli 4/0.2 + vetiver 2/0.1 + vanilla 6/0.3 + white musk 8/0.4
//     Drops 12+8+10+6+4+4+2+6+8 = 60; mL 0.6+0.4+0.5+0.3+0.2+0.2+0.1+0.3+0.4 = 3.0
//   Dilution: 3.0 mL concentrate + 17 mL perfumer's alcohol = 20 mL at 15%.
//   Short rest (judge brief: no long maceration): concentrate 24 h capped,
//   then 3 days after dilution, shaking daily; filter and bottle.
//   Twist: lychee as fragrance oil, not fresh fruit.
//   Safety: bergamot FCF (bergapten-free) + avoid strong sun after applying,
//   flammable alcohol / no flame / ventilate room, patch test inner arm 24 h,
//   external use only, avoid eyes, keep from children, store upright cool/dark.
//
// Gate guard: the sealed scorer only accepts 1-800 UTF-8 chars, so the program
// refuses to write anything outside that range instead of shipping invalid.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Mademoiselle at Home, 20mL/15%: original inspired-by DIY perfume, not a commercial copy. Essential/fragrance oil, drops/mL (1≈0.05mL):
Top: Sicilian orange 12/0.6, bergamot FCF (bergapten-free) 8/0.4.
Heart: May rose 10/0.5, jasmine 6/0.3, lychee fragrance oil 4/0.2 (twist: oil, not fresh fruit).
Base: patchouli 4/0.2, vetiver 2/0.1, vanilla 6/0.3, white musk 8/0.4 =60/3mL concentrate.
Steps: 1) Pipette/syringe, amber glass bottle; mix base→heart→top. 2) Cap, rest 24h. 3) Add 17mL perfumer's alcohol (or 95% ethanol), shake. 4) Mature 3 days cool/dark, shake daily; filter+bottle.
Safety: patch-test inner arm, wait 24h. Alcohol flammable—no flame; ventilate room. Avoid strong sun after applying. External use only; avoid eyes; keep from children. Store upright cool/dark.`;

if (RECIPE.length < 1 || RECIPE.length > 800) {
  throw new Error(`entry length ${RECIPE.length} chars is outside the 1-800 gate; refusing to write`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry is blank; refusing to write");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars to ${outDir}/entry.txt`);
