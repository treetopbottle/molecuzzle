# Review of step 2 of plan 18: the Puzzles added

Commits reviewed: `bd658ed` (a), `aa91777` (b) and the fact fix `9e19ca6`.

## Checks

- `npm run check` passes: 824 unit and component tests, 49 end-to-end tests and 13 screenshot tests.
- The new tests fail at `bd658ed`: 21 unit tests and 37 end-to-end tests. The screenshot tests weren't run there.
- All 45 Puzzles that existed before have the same data. Each Collection keeps the order of its old Puzzles.
- The seven changed screenshots show 101 Puzzles, the new order and the new ranges.
- Each rule id that step 2 names has a test.

## Findings

No must fix.

1. **should fix** `docs/spec/ui.md:233` List.03 still gives "Kitchen and fruit (difficulty 17–27)" as its example. The range is 8–32.
2. **should fix** `tests/unit/ui/ui.test.ts:310`, `:320` The renumbering mapped these to Glutamic acid. The Puzzle after Serine is `PUZZLES[44]`, Cysteine. The tests pass, as they only check the view and the focus.
3. **should fix** `tests/unit/ui/solution.test.ts:47` The first render shows Anandamide, but the test checks that the card doesn't say "Prostaglandin E2". That is now always true.
4. **note** `tests/unit/app.test.ts:74`, `tests/e2e/global-progress.spec.ts:53` At `bd658ed` two expected results were wrong. `aa91777` fixed both.
5. **note** `README.md:28` The example of Collection names three Puzzles as if they were all of Kitchen and fruit.
6. **note** `tests/unit/puzzle/candidates-script.test.ts:78` "whose difficulty is of 16" isn't plain English.
7. **note** The pause note in the plan still lists the findings on the facts as left to do.
8. **note** Oxalic acid. The page mentions only the leaves of rhubarb, which people don't eat.
9. **note** Disulfiram. "Touched" is narrower than "exposed to", and the sentence is long.
10. **note** 9-Oxodecenoic acid. The page describes a blend that bees pass on by contact, not one that they smell.
11. **note** Diazabicycloundecene. The page doesn't say "strong".
12. **note** N,N-Dimethylformamide. "A common solvent in labs, known as DMF" can be misread.

## The facts of `9e19ca6`

The rewritten facts follow the Style rules. The checked ones are supported by their pages. The pages Glucuronidation, Gaucher's disease and Absence seizure weren't cached, so the review didn't verify what rests on them.

## Outcome

The fixes are in 249a02e.

1. Fixed.
2. Fixed.
3. Fixed. The test checks that the card doesn't say "Anandamide".
4. Kept. `aa91777` had fixed both, and the commits aren't rewritten.
5. Fixed.
6. Fixed.
7. Fixed. The note is gone.
8. Fixed. The fact no longer names rhubarb.
9. Fixed.
10. Fixed.
11. Fixed.
12. Fixed.

The three pages that the review couldn't check were read on 2026-12-05 when the facts were rewritten. Glucuronidation says that it happens mainly in the liver and helps substances leave the body. Absence seizure says that consciousness is briefly lost. Gaucher's disease says that the substance that builds up is a sphingolipid, which is a fat.
