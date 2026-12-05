# Review of plan 17, round 2: Collections in the Puzzles list

Commits reviewed: a61c871 (`docs/plans/17-collections/README.md`, `docs/decisions.md`), read next to plan 16 at the same commit.

Checked and correct: the rule ids, and that each has a step. Decisions 0039 and 0040 are linked the right way round. The Collection table: all 36 old numbers once, 45 in all, the difficulties, the order within each Collection and the seven ranges. The new details of plan 16's report agree with its line format and statuses. The candidate SMILES are valid, have no charges, use only C, N, O, S and H, and none needs aromatic atoms or a ring of 3. The ring systems of Ascorbic acid, Maltol, Limonene and Carvone have one way to place their double Bonds. The draft facts are true.

## Findings

1. **must fix**: `docs/plans/17-collections/README.md:201` and `:240–247`. Step 2(b) adds Ethanol and Ascorbic acid to `puzzles.ts`. That breaks plan 16's Generate.07/08 example and three tests in `candidates-script.test.ts`, which the plan fixes only in step 4. So `npm run check` fails from step 2(b) to step 4(b).
   - The example: Ethanol becomes "already Puzzle 1", and Acetic acid "already Puzzle 5". Halothane's After ("first", by difficulty in the flat list) is wrong too, as the list is no longer sorted.
   - The same-id test: "Ethanol" and "ethanol" both give "already Puzzle 1".
   - The look-alike test: the first "Ascorbic acid" gives "already Puzzle 9", so "Vitamin C" is measured against the Puzzle's layout.

   Step 2 should change these tests and the example, with other Molecules for the same-id and look-alike tests. Or step 4 has to come first.
2. **should fix**: `docs/plans/17-collections/README.md:180`. The narrative (`docs/spec/narratives.md:7`) describes Acetonitrile step by step: three atoms in a column, "1 of 4" and "4 of 4", three clicks for a triple Bond, then Acetic acid. With Ethanol first it has to be rewritten from Ethanol's layout, and `narrative.spec.ts` follows it. Say so, and say what replaces the [Bond] part.
3. **should fix**: `docs/plans/17-collections/README.md:173`. "Each keeps its Molecule" gives a wrong number in Solution.04 (`docs/spec/ui.md:281–285`): Acetonitrile becomes 12, so "Next puzzle →" gives 13, not 2. In the List.01/List.02 example (`ui.md:230`), Puzzles 2 and 3 are the first buttons, not Acetic acid and Glycine. List these as exceptions with their new numbers.
4. **should fix**: `docs/plans/17-collections/README.md:239`. If a place of Everyday molecules is left out, many more numbers in the plan move than the table and the count: Acetonitrile 12, Puzzle 45, Serine 19, "15 Malic acid", Acetic acid 5, "Puzzles 12 to 14", "28 Fluorouracil" and "There are 45". If Ethanol isn't kept, Page.01, Page.02, Panel.01 and the narrative name the wrong Molecule. Step 1 should fix every number and name in Design and Steps.
5. **should fix**: `docs/plans/17-collections/README.md:56–62`. The selection rule ignores two things the report does.
   - The report checks each candidate against every earlier candidate that is ok, including fallbacks that won't be kept. Small layouts are easy look-alikes. So a first choice can be rejected as a look-alike of an earlier fallback. Say that the first choices come first, or run one file per place.
   - The report keeps the hardest layout over its seeds. So a candidate can fail "at most 25" though another seed would pass, a real risk for Menthol and Ascorbic acid. Say which seeds step 1 uses, or allow an easier seed.
6. **should fix**: `docs/decisions.md:537`. "Today the two orders are the same" is no longer true. Ethylene and Nitrogen (difficulty 1) come after Ethanol (2).
7. **should fix**: `docs/plans/17-collections/README.md:244`. The list of tests and the search miss some:
   - `tests/e2e/bonding.spec.ts` (`openPuzzle(page, 1|2|3)`) and `tests/e2e/reset.spec.ts:7`. No search term matches `openPuzzle(page, 2)`.
   - Tests that click Acetonitrile's Slots right after `start(page)`: `tests/e2e/phone.spec.ts:6–8` and `tests/e2e/global-progress.spec.ts:39–40`.
   - The reduced-motion test in `screenshots.spec.ts` expects `PUZZLES[0]` to have the 3 hydrogens of a CH₃. Ethanol has 6.
   - `README.md:27` has the domain example "Puzzle 3, Glycine", which becomes 18.
8. **note**: `docs/plans/17-collections/README.md:44–49`. Ethanol, Ethylene and Lactic acid, and the fallbacks Formaldehyde, Urea and Acetone, are removed Puzzles. Decision 0032 names "added again by mistake" as its cost. The plan should say they come back on purpose, and why the old reasons no longer hold. Global Progress is unaffected, as its key changed after they were removed.
9. **note**: plan 16 `README.md:128` and `:90`. Generate.08's format row says After "27 Abscisic acid", and Generate.06 says "measured on the 36 Puzzles". If either goes into the spec, plan 17 has to change it.
10. **note**: `docs/plans/17-collections/README.md:249`. Step 3(a) says the List.01 screenshot is made again, but that needs (b). Say that (a) changes only the example's text.
11. **note**: `docs/plans/17-collections/README.md:247`. Every entry moves 4 spaces deeper in `COLLECTIONS`. Plain `git diff --color-moved` shows them as changed. The review needs `--color-moved-ws=allow-indentation-change`.
12. **note**: `docs/plans/17-collections/README.md:226`. Only `candidates.ts` gets the new indent. `scripts/generate.ts` still prints for the flat `PUZZLES`, and the top comment of `puzzles.ts` says "Layouts come from scripts/generate.ts". Fix that indent too, or say why it is left.
13. **note**: `docs/plans/17-collections/README.md:201`. The example's After "by what it teaches" assumes Acetaldehyde `CC=O` is ok. Step 4 should check its result and choose another Molecule if it isn't.
14. **note**: `docs/plans/17-collections/README.md:76`, `:81` and `:82`. Loose wording: the classic test is bromine water, shown on Cyclohexene. Bombardier beetles spray to drive attackers off, not to warn them. Diallyl disulfide forms from allicin, which forms when garlic is cut. Morpholine's fact is about power stations, so it doesn't fit "In the lab" either, which decision 0039's cost could say.

## Outcome

1. Fixed in 1b0dab5: step 2 fixes plan 16's example and its tests of the same id and of a look-alike, with other Molecules. Step 4 then gives After its new meaning.
2. Fixed in 1b0dab5: the narrative's first paragraph is written again from Ethanol's layout, with Ethylene's double Bond as the [Bond] part. `narrative.spec.ts` follows it.
3. Fixed in 1b0dab5: an example that goes on to the next Puzzle names the new next one, as in Solution.04. The List.01 and List.02 example starts with Ethanol.
4. Fixed in 1b0dab5: step 1 fixes every number and name in Design and Steps if a place is left out.
5. Fixed in 1b0dab5: the first choices come first in the file, step 1 tries `seeds` 1 and 2 for a candidate over 25, and it runs the kept Puzzles once more at the end.
6. Fixed in 1b0dab5: the alternative in decision 0039 says why Ethylene and Nitrogen would come before Ethanol by difficulty.
7. Fixed in 1b0dab5: step 2 names `bonding.spec.ts`, `reset.spec.ts`, the tests that use Puzzle 1 at the start, the test of reduced motion and the README's example. The search adds `openPuzzle(page, ` and `start(page)`.
8. Fixed in 1b0dab5 and the next commit: the plan says why the six removed Molecules come back on purpose. The next commit corrects the reasons from the spec before 5e8e074.
9. Fixed in 1b0dab5: step 2 takes the new numbers in plan 16's examples if they are in the spec.
10. Fixed in 1b0dab5: step 3(a) changes only the example's text.
11. Fixed in 1b0dab5: the review of step 2(b) uses `--color-moved-ws=allow-indentation-change`.
12. Kept, with the reason in 1b0dab5: `scripts/generate.ts` prints only three lines, not an entry, and its examples show its indent. The top comment of `puzzles.ts` names both scripts.
13. Fixed in 1b0dab5: step 4 checks that Acetaldehyde is ok, or takes another Molecule.
14. Fixed in 1b0dab5: the wording on bromine water, the beetles and allicin, and decision 0039's cost names Morpholine.
