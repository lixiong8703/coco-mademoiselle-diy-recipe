# Mademoiselle at Home: One DIY Inspired-By Perfume Recipe

[![make.fun · u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/lixiong8703/coco-mademoiselle-diy-recipe/rank.svg)](https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/lixiong8703/coco-mademoiselle-diy-recipe/reward.svg)](https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

Entry for the make.fun competition [The Coco Mademoiselle Copycat Perfume Recipe Contest](https://make.fun/c/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186): one short, simple DIY recipe for a homemade perfume in the spirit of Coco Mademoiselle, built from its public notes — an original inspired-by blend, not a copy of the commercial formula, mixable by a beginner at home with ordinary ingredients and household equipment.

## The recipe (778 chars, gate is 1–800; verbatim entry.txt output)

> Mademoiselle at Home, 20mL/15%: original inspired-by DIY perfume, not a commercial copy. Essential/fragrance oil, drops/mL (1≈0.05mL):
> Top: Sicilian orange 12/0.6, bergamot FCF (bergapten-free) 8/0.4.
> Heart: May rose 10/0.5, jasmine 6/0.3, lychee fragrance oil 4/0.2 (twist: oil, not fresh fruit).
> Base: patchouli 4/0.2, vetiver 2/0.1, vanilla 6/0.3, white musk 8/0.4 =60/3mL concentrate.
> Steps: 1) Pipette/syringe, amber glass bottle; mix base→heart→top. 2) Cap, rest 24h. 3) Add 17mL perfumer's alcohol (or 95% ethanol), shake. 4) Mature 3 days cool/dark, shake daily; filter+bottle.
> Safety: patch-test inner arm, wait 24h. Alcohol flammable—no flame; ventilate room. Avoid strong sun after applying. External use only; avoid eyes; keep from children. Store upright cool/dark.

## Numbers check

Doses are drops/mL with 1 drop ≈ 0.05 mL, so every drop count converts exactly:

| Layer | Ingredient | Drops | mL |
|---|---|---:|---:|
| Top | Sicilian orange | 12 | 0.6 |
| Top | Bergamot FCF (bergapten-free) | 8 | 0.4 |
| Heart | May rose | 10 | 0.5 |
| Heart | Jasmine | 6 | 0.3 |
| Heart | Lychee fragrance oil | 4 | 0.2 |
| Base | Patchouli | 4 | 0.2 |
| Base | Vetiver | 2 | 0.1 |
| Base | Vanilla | 6 | 0.3 |
| Base | White musk | 8 | 0.4 |
| **Concentrate** | | **60** | **3.0** |

- Drops: 12+8+10+6+4+4+2+6+8 = 60; mL: 0.6+0.4+0.5+0.3+0.2+0.2+0.1+0.3+0.4 = 3.0. ✓
- Dilution: 3.0 mL concentrate + 17 mL perfumer's alcohol (or 95% ethanol) = 20 mL; 3/20 = 15%. ✓
- All nine public notes appear in their stated layers: Sicilian orange and bergamot on top; May rose, jasmine and lychee in the heart; patchouli, vetiver, vanilla and white musk at the base.
- Short rest, no long maceration: concentrate rests capped 24 h, then matures 3 days after dilution with daily shaking, then filter and bottle — mixable this weekend, wearable days later.
- Twist: lychee comes from fragrance oil, not fresh fruit (fresh fruit spoils and gives no lasting scent); bergamot is specified FCF (bergapten-free) for phototoxicity, with a sun-avoidance note kept anyway.
- Safety in the text: 24 h inner-arm patch test, flammable alcohol / no flame / ventilate room, avoid strong sun after applying, external use only, avoid eyes, keep from children, store upright cool/dark.

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Zero dependencies, zero network, deterministic — two runs produce byte-identical output. The program refuses to write if the entry falls outside the 1–800 character gate or is blank.
