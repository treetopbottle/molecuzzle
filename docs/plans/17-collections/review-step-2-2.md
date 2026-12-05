# Review of step 2 of plan 17, round 2: The Puzzles in Collections

Commits reviewed: 539d6ae (test: fix the findings of the review of step 2 of plan 17)

Checked: `CHROMIUM_PATH=/usr/bin/chromium npm run check` at 539d6ae, in a separate worktree, passes 535 unit, 46 end-to-end and 13 screenshot tests. Each fix does what its Outcome line says. Ethyl maltol keeps a 5×3 layout of difficulty 16 with 1 seed, and the 4×4 layout of difficulty 19 with 2 or 3 seeds, so the test fails if fewer points came before difficulty. The After rule and its examples agree with `scripts/candidates.ts:129-130`. Page.02's example, `app.test.ts` and the end-to-end tests all open Puzzle 5.

## Findings

1. **note**, scripts/candidates.ts:15: the header comment still says the report gives "where it would go in the list". Until step 4, After gives the number of Puzzles that aren't harder and the Puzzle at that number.
2. **note**, docs/plans/17-collections/README.md:223: the step 2 bullet in Design still says "Halothane's After is 'first' now". The spec and the script give "2 Ethylene". The same bullet says that step 2 writes what the script gives, so the plan contradicts itself.
3. **note**, tests/e2e/phone.spec.ts:42-46: the Solution.01 phone loop doesn't check which Puzzle it opened. The Layout.01 loop above it checks the Board's name. That is how round 1's finding 1 got through.

## Outcome

1. Kept: step 4 rewrites After and the header comment with it.
2. Fixed in 36e510c: the bullet says that step 2 gives Halothane "2 Ethylene".
3. Fixed in c3a26e2: the loop checks the Board's name, as the Layout.01 loop does.
