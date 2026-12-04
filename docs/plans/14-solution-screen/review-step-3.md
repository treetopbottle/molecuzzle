# Review of step 3 of plan 14

Commits reviewed:
- fdae5c6 fix: the solution drawing's Bonds have a stroke, the card shares the panel's rule, and the drawing has no guard of its own on the pulse (review of step 2 of plan 14)
- 5a568f7 test: Show solution opens the solution view at once and changes nothing, and building the Molecule afterwards solves it (plan 14, step 3)
- e38fb05 feat: Show solution opens the solution view at once and leaves the game as it is (plan 14, step 3)

Checks at e38fb05:
- `npm run typecheck` passes.
- `npm test` passes: 19 files, 328 tests.
- `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes: 46 tests.
- `npm run test:screenshots` passes with podman: 11 tests, including `solution.png`. No other screenshot changed, and the working tree stayed clean.

Tests commit, in a separate `git worktree` of 5a568f7 with `node_modules` symlinked in (the worktree is removed now):
- `tsc` passes. That is expected, because step 2 already added the interfaces.
- 5 unit tests fail, each for the reason the step expects:
  - `ui.solutions` is empty, so `last()` throws "none yet".
  - The status is `revealed` instead of `solved` (Help.02).
  - The saved Puzzle Progress is different, because `revealed` blocks saving (GlobalProgress.05 and GlobalProgress.07).
  - `onShowSolution` isn't called after the confirm is declined (Input.03).
- 11 e2e tests fail: every new or rewritten test of Show solution, the narrative, the layout and phone tests of the solution view, and GlobalProgress.05 with Solution.06. Each fails because the solution view never opens, or because the dismissed dialog keeps it closed.
- A few tests pass there. Note 4 names them.

`docs/spec/screenshots/solution.png` matches Solution.01 and Solution.02:
- The view is in the order the spec gives: the heading "The solution of Puzzle 8", the drawing, and then the card. The card has "Puzzle 8 · Difficulty 12", "Serine", C₃H₇NO₃ with subscripts, the fact, "Your board is kept as you left it.", "← Back to my board" and "Next puzzle →".
- At 1280 px the card is right of the drawing.
- The drawing has the Atoms with their 7 hydrogens and the 6 Bonds of the solution, with C═O drawn double. The Bonds are visible now, so finding 1 of step 2 is fixed.
- The drawing has no Grid dots, and nothing for the empty Slots NH₂─OH and CH₂─OH.
- The page header with "Solved 0 of 30" is there.

## Findings

No must fix and no should fix.

1. **note**: `src/app.ts:41-48`: `keep()` still checks `game.revealed`, and its comment still says "While its solution counts as shown, nothing is kept". After this step the game never sets `revealed`, so the check is dead code and the comment describes something that can't happen. Step 4 removes both, as the plan says and as you noted. The same goes for the `revealed` code in `src/puzzle/game.ts:46`, `src/ui/messages.ts:12` and `src/ui/ui.ts:13`.

2. **note**: `tests/e2e/check.spec.ts:54`: the Messages.01 test lost its `revealed` half in this step, but the plan puts that change in step 4 ("`check.spec.ts:54`: the status line is green when solved"). Doing it now is right, because the old half would fail after step 3. Step 4's list should say that this item is already done, so nobody looks for it there.

3. **note**: `tests/unit/app.test.ts:91`: the title still says "changes, Undo, Reset and Show solution go to the game". After this step Show solution goes to the UI (`ui.showSolution`), and it never reaches the game. A title such as "... and Show solution goes to the UI" would match the code.

4. **note**: Some tests in the tests commit already pass at 5a568f7, because what they check already worked:
   - `tests/unit/app.test.ts:152` (GlobalProgress.05, Page.02). As you said, a shown solution was never saved.
   - `tests/unit/ui/ui.test.ts:89` (Input.05). It is the old test of the default `confirm`, now using Reset.
   - `tests/e2e/check.spec.ts:54` (Messages.01), which is note 2.

   All three are fine as tests of the spec. Mention them so nobody expects them to fail.

5. **note**: `src/ui/api.ts:54`: when the `Handlers` comment was edited, it was joined into one 131-character line. The rest of the comment, and the comments around it, wrap at about 80 characters. Wrap it again.

6. **note**: `tests/e2e/check.spec.ts:168` and `tests/e2e/narrative.spec.ts:55` assume an order in `PUZZLES[7].solution`:
   - `check.spec.ts:168` uses `.slice(1)`, which assumes that the first entry is NH₂─CH.
   - `narrative.spec.ts:55` filters out `a === 1 && b === 3`.

   The comments explain both, and the tests are correct today. If someone reorders Serine's `solution`, they would fail in a way that is hard to read. Filtering out the Bond the test already made, as the narrative test does, would also make the check.spec test independent of the order.

7. **note**: `src/ui/board.ts:3` (from fdae5c6) reads "solution of a Puzzle, with no Grid points or empty Slots, which can't be clicked." The "which" could refer to the empty Slots. CONTRIBUTING's style asks for one idea per sentence. For example: "It also draws the solution of a Puzzle. The drawing has no Grid points or empty Slots, and it can't be clicked."

Everything else matches the plan's Design and the spec rules of step 3:
- `onShowSolution` calls `ui.showSolution(createGame(puzzle, { bonds: puzzle.solution }))` and does nothing else. It doesn't render and it doesn't save. The Help.01 unit test checks this, and it also checks that the Bonds, the undo history and the status stay the same.
- A click on Show solution calls the handler at once, and the `confirm` isn't called (Input.03). Reset still asks first (Input.05).
- No test keeps the id Input.04. No e2e test accepts a dialog before Show solution anymore.
- After Show solution, building Serine marks it solved (Help.02). This is checked in the unit tests and the e2e tests.
- Showing the solution stores nothing new, before and after "← Back to my board" (GlobalProgress.05). After the solution view, Reset and Undo are saved as before (GlobalProgress.07).
- After a reload the page shows the play view (Solution.06). "Next puzzle →" opens the next Puzzle on the play view, where it was left, with focus on Show solution. The last Puzzle has no "Next puzzle →" (Solution.04).
- Only one of the two views shows at a time (Page.01). The card is right of the drawing on a wide screen and below it on a phone, and the page doesn't scroll sideways (Solution.01).
- The narrative test follows the new narrative. The screenshot test makes `solution.png` of Serine at 1280×800.
- The fixes in fdae5c6 match the outcome in `docs/plans/14-solution-screen/review-step-2.md`:
  - `.bond .vis` gets the stroke, and the hover rules stay on `.edge`. The new e2e test of Glycine's drawing checks that the computed stroke of all 5 lines isn't `none`.
  - `.panel, .card` is now one rule.
  - The pulse guard is gone, and the test has a comment that explains why the drawing doesn't pulse.
- No interfaces changed beyond the ones step 3 names. Storage, `scripts/` and `prototypes/` are unchanged. The step needs no new decision.

## Outcome

1. Kept: step 4 removes `revealed`, as the plan says.
2. Fixed in cb3133c: step 4's list says that step 3 already did this.
3. Fixed in cb3133c: the title says that Show solution goes to the UI.
4. Kept: these tests check rules of the spec that already held.
5. Fixed in cb3133c: the comment is wrapped again.
6. Fixed in cb3133c: the check.spec test leaves out the Bond it made, by its Atoms, as the narrative test does.
7. Fixed in cb3133c: the comment is split into sentences.
