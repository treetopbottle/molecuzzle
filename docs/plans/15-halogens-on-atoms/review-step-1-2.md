# Review of step 1 of plan 15, round 2

Commits reviewed: `840fcdd` (fix: Generate.02 refuses Elements with a valence of 1, and the style of step 1). It fixes the findings in `review-step-1.md`.

What I verified:
- **The checks pass at `840fcdd`.** I ran them in a detached `git worktree` in the scratchpad, with the main checkout's `node_modules` symlinked in.
  - `npm run typecheck` is clean (exit 0).
  - `npm test`: 19 files, 329 tests passed. That is 325 plus 4 new ones: 3 rows in `generate.test.ts` and 1 test in `generate-script.test.ts`.
  - I removed the worktree afterwards. I did not run or change anything in the main working tree.
- **Finding 1 (generator refuses valence-1 labels) is fixed.**
  - Generate.02's bullet now reads "the Bond has an Atom whose Element has a valence of 1, such as H or Cl" (`docs/spec/puzzle.md:139`). The new `"Cl-CH3"` example is at `docs/spec/puzzle.md:169-174`.
  - The tests cover it: `generate.test.ts:55-57` (Cl, I, F) and `generate-script.test.ts:60-64`.
  - The plan's step 1 (b) now records the change. Step 2 (a) no longer claims the first bullet or `Cl-CH3`. It also says that `"CCl4-CH3"` already passes at (a), and why. Step 2's review will not trip on this now.
- **Finding 2 (stale generator comments) is fixed.** The `findLayout` doc comment (`generate.ts:25-27`) and the `Kind` comment (`generate.ts:10`) are updated. A smaller stale comment is left, in finding 3 below.
- **Findings 3 to 7 (notes) are dealt with.** Note 3 was only partly addressed (finding 4 below).
  - Puzzle.01's bullet was reworded.
  - The Halothane example's Then line is split in two.
  - The schema description uses a full stop instead of a semicolon.
  - The comments in `elements.ts`, `solver.ts` and `api.ts` are rewritten as suggested.
  - Halothane now lives once, as `HALOTHANE` in `tests/helpers/puzzles.ts:9-18`, and the three test files use it.
- **Nothing else in the commit looks wrong.**
  - No imports were left unused: `Puzzle` is still used in `draw.test.ts` and `game.test.ts`.
  - `HALOTHANE` is typed `Puzzle`, and the schema test still type-checks and passes.
  - The new Generate.02 tests describe behaviour that `480d423` already had, so they could not fail at a tests commit. That is expected for a fix that brings the spec up to the code.

## Findings

1. **should fix**: `docs/plans/15-halogens-on-atoms/review-step-1.md` (end of file, at `840fcdd`). The report has no **Outcome**. `docs/workflow/review.md` asks whoever fixes the findings to add one, with one line per finding: fixed (with the commit) or kept (and why). `840fcdd` doesn't touch the report. Add it, unless a later commit already does.

2. **note**: `docs/plans/15-halogens-on-atoms/README.md:86`. Step 1's heading still lists only "Puzzle.07, Valence.01, Puzzle.01 (its bullet on the formula); the schema". Step 1 (b) now says that Generate.02's first bullet and its `"Cl-CH3"` example moved into step 1. So the heading should also list "Generate.02 (its first bullet)", to keep "every rule id has a step" true at a glance.

3. **note**: `src/puzzle/generate.ts:37`. The doc comment of the inner `atom` function was missed by the fix of finding 2. It reads "A label's Element and hydrogens, or null if it isn't a label of an Atom with room for a Bond." Since `480d423`, it also returns `halogens: []`. It also returns null for an Element with a valence of 1, such as `Cl`, which has room for a Bond. So the "room for a Bond" reason doesn't cover that case.

4. **note**: `docs/spec/puzzle.md:11`. The new bullet reads "has the Atoms of its formula with their hydrogens and halogens, and no more". It still differs from the plan's wording ("its Atoms with their hydrogens and halogens are those of its formula"). It can also be read as saying that every atom of the formula is an Atom on the Grid, when the H and halogens are not. The key condition "and no more" still comes after a comma. The plan's wording avoids both.

5. **note**: `tests/unit/puzzle/game.test.ts:98`. The test name still runs together "…1 chlorine; each needs 1, and one single Bond solves it", with a semicolon. The spec example it mirrors is now split into its own "And each needs 1" line (`docs/spec/puzzle.md:117-118`). The name could follow that split. This is cosmetic.

## Outcome

1. Fixed: `review-step-1.md` has its Outcome, in the commit of this Outcome.
2. Fixed in `883af96`: step 1's heading names Generate.02's first bullet.
3. Fixed in `883af96`: the comment of `atom` names its halogens and Elements that can't be on the Grid.
4. Fixed: the bullet is now "matches its formula: its Atoms with their hydrogens and halogens are those of the formula", in the commit of this Outcome.
5. Fixed in `883af96`: the test name has two sentences.
