# Review of step 4 of plan 16, round 2

Commit reviewed: 2ba4e61 (fix: the findings of the review of step 4 of plan 16), against `review-step-4.md` and its Outcome.

With `scripts/candidates.ts` from 2ba4e61^, the new tests of seeds "1.0", "0x2" and "1e0", of the `|` in a name and of no note on "no id" or "the id of line" fail. The determinism test now checks status 0 and the 5 rows of the table, so it can't pass without the script.

**Checks**

- **Finding 1 is fixed.** The determinism test checks status 0 and 5 rows of the table before it compares the two reports.
- **Finding 2 is fixed, apart from the part that was kept.** The test of Ascorbic acid, Aconitic acid and Kojic acid tells the three rules apart:
  - Ascorbic acid keeps seed 2 by difficulty, 24 against 21.
  - Aconitic acid keeps seed 3 by points, 16 against 20, at a level 26.
  - Kojic acid keeps seed 2 by the lower seed, at a level 16/16.
  - It would fail for "the lowest seed that isn't a look-alike", for a rule without the size step and for "the higher seed". The column indexes 4, 6 and 8 are Grid, Difficulty and Seed.
- **Findings 3 and 4 are fixed.** The spec sentences are split, and the spec now says the drawing has no `//` and the line `rows` has no difficulty.
- **Finding 5 is fixed.** `seeds` must match `/^[1-9]\d*$/` (`scripts/candidates.ts:53`).
- **Finding 7 is fixed.** `scripts/candidates.ts:124` checks `c.result`. `c.result` can hold a reason from `readSmiles` only when `c.read` is missing, and then `sameFormula` is missing too. So no reason gets a note by mistake.
- **Finding 8 is fixed.** The comment says what `seeds` is, its default, which layout is kept and what the report holds.
- **Kept 9 was a note. Keeping it is reasonable.**

## Findings

1. **should fix**: `scripts/candidates.ts:147` against `docs/spec/puzzle.md:174`. The code escapes `|` in every cell. The spec says it only for Molecule ("A `|` in it is written as `\|`").
   - So other cells get escaped too, and the spec doesn't say so. A SMILES `C|C` gives the Result "character \| at 2". A name with `|` gives "look-alike of A\|B, …" in Result and "9, A\|B" in Most points shared.
   - The Outcome says "A `|` in a cell is written as `\|`, as the spec now says". The spec doesn't say that.
   - Escaping every cell is the right behaviour. The spec should say it once for the table, for example "A `|` in a cell is written as `\|`, so that it doesn't end the cell."

2. **note**: `tests/unit/puzzle/candidates-script.test.ts:154-157`. The Alcohol test can't tell the rule "the name and the count are those of the lowest seed's layout" from simpler rules, because all 3 layouts give "Ethanol, 3 points". The Outcome says this part of finding 2 is kept. That is acceptable for a should-fix. The test also can't tell "every layout is a look-alike" from "the first layout is a look-alike". The Vitamin C test with 3 seeds covers that.

3. **note**: `docs/spec/puzzle.md:182`. The sentence "as `scripts/generate.ts` prints them … But the drawing has no `//` … and the line `rows` has no difficulty" leaves out one more difference. The lines have 4 spaces of indent, not the 2 that `generate.ts` uses. The example shows this.

4. **note**: `docs/plans/16-candidates/README.md:130-131`. The plan's Design still says the note "isn't added to "already Puzzle <n>"" only, and doesn't mention `|`. The spec now says more. Step 5 of the plan checks the spec against the plan, so this can wait until then.

5. **note**: `scripts/candidates.ts:14`. The new comment says the report gives "the Puzzle it looks most like". Most points shared can also name an earlier candidate that is ok.

## Outcome

1. Fixed in 1a2ae9a. The spec says once for the table that a `|` in a cell is written as `\|`.
2. Kept, as in the Outcome of the first review.
3. Fixed in 1a2ae9a. The spec says that the lines of the entry have 4 spaces before them, not 2.
4. For step 5, which brings the plan's Design in line with the spec.
5. Fixed in 1a2ae9a. The comment says "the Puzzle or earlier candidate it shares the most points with".
