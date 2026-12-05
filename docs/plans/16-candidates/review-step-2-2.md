# Review of step 2 of plan 16, round 2

Commit reviewed: 9cd0940 (fix: the findings of the review of step 2 of plan 16), against `review-step-2.md` and its Outcome.

**Checks**

- **Outcome 1 to 6 match the commit.**
  - The limit of 1 at 2 Atoms and of n − 2 from 3 to 10 Atoms agrees in `docs/spec/puzzle.md:162`, decision 0038 and the plan's Design.
  - It also matches `alikeBy`: at n = 2 and 3, 1 point isn't a look-alike and 2 points are.
  - The limit test now covers 2 and 3 Atoms. The [2, 1, false] case would catch a reading of "n − 2" at 2 Atoms.
  - The 8-ways test uses Glucose. Its 3 by 5 layout has no symmetry, so each of the 8 ways is needed. With `WAYS` cut to the identity and the 4 ways that swap rows and columns, this test fails, and only this one.
  - The 1,4-Dioxane sentence, the links for the need (Puzzle.07 and 0036), "two layouts" and the Puzzle.10 example are all fixed, and their style is fine.
- **No code changed.**
- **Kept 7, 8 and 9 were notes. Keeping them is reasonable.**

## Findings

1. **note**: `src/puzzle/alike.ts:1`. The file comment still says "How alike the layouts of two Puzzles are". The spec now says "two layouts", following finding 5, and `scripts/candidates.ts` uses the code on candidates that aren't Puzzles.

## Outcome

1. Fixed in 1a2ae9a. The comment says "How alike two layouts are".
