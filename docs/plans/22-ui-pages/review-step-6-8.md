# Review of plan 22, steps 6 to 8: Solution page, overview and How to play

Commits reviewed:

- `4947a3e` test: The headings of the Collections, and How to play
- `311bdce` feat: The headings of the Collections follow the page's heading, and How to play is easier to read
- Step 6 has no commits. I checked Solution.01 to Solution.04 and Input.02 at `311bdce`.

Line numbers are those at `311bdce`.

## Findings

1. **should fix** `src/ui/style.css:26`: the solution page scrolls sideways on a very narrow screen when the Molecule's name is one long word. Solution.01 and Layout.01 say that the page never scrolls sideways.
   - I measured Puzzle 40, Dicyclohexylcarbodiimide, at 320×600. The page is 342 px wide.
   - The name is a 24 px heading that can't break, so it runs out of the card. The exact width depends on the font.
   - 1280×800 and 390×844 are fine.
   - The test for the longest name (`tests/e2e/phone.spec.ts:58`) runs only at 390 px, so it doesn't catch this.
   - I didn't measure the solved Puzzle page at 320 px. Its heading has the same size, so check it too.

2. **note** `tests/e2e/check.spec.ts:177` and `tests/unit/ui/how-to-play.test.ts:18`: no test outside the screenshots checks that the key is below the text of the fourth rule. Both tests only check that the key is inside that rule. If the key came before the text, they would still pass. `how-to-play.png` would catch it.

3. **note** `tests/e2e/check.spec.ts:92`: Solution.03 says that the counts are as the Player left them. The end-to-end tests of the way back check the Bond, Undo and the status line, but not `#counts`. The risk is small, as the same game stays open.

4. **note** `tests/e2e/check.spec.ts:178`: `await start(page)` is not needed. The `beforeEach` at the top of the file already does it.

5. **note** `tests/unit/ui/ui.test.ts:198`: the change from `h3` to `h2` in this List.03 test is in the feat commit. It belongs in the tests commit. The commits shouldn't be rewritten, so there is nothing to fix.

6. **note** `tests/e2e/check.spec.ts:177`: the new How to play test already passes at the tests commit, because step 2 built that behaviour. It guards what exists. The feat commit changes only the look of that page, and only the screenshot covers that. The two changed List.03 tests do fail at the tests commit, for the expected reason (`H3` instead of `H2`).

## Checked and fine

- **Checks at `311bdce`:** the type check is clean, all 849 unit tests pass and all 70 end-to-end tests pass. I skipped the screenshot tests, as asked.
- **Step 6 is fully built, apart from finding 1:**
  - Solution.01: the heading, the order of the card, and no "Next puzzle →" on Puzzle 101. The card is right of the drawing at 821 px and below it at 820 px.
  - Solution.02: the names, and no dots, empty Slots or pulse. In the browser, Tab goes from "← Back to my board" to "Next puzzle →" and never to the drawing.
  - Solution.03 and Solution.04: the button and Escape both use `onBack()`, and the next Puzzle opens where it was left.
  - Input.02: Ctrl+Z and Cmd+Z do nothing outside the Puzzle page. Escape works only on the solution page.
- **List.01 and List.03:** the names, ✓, the mark on the open Puzzle, the group, the ranges, and each list named by its heading. `h2` is the right level below the page's `h1`.
- **Panel.04 and Panel.05:** the six rules match the spec word for word. The key is in the fourth rule, with the right names, sticks and numbers.
- **Sizes:** I measured the overview, How to play and the solutions of Puzzles 40 and 100 at 1280×800 and 390×844, with every Puzzle marked solved. Nothing scrolls sideways. The overview and How to play also fit at 320 px. At 1280×800, the solution of Puzzle 100 is 8 px taller than the screen. No rule forbids that.
- **Code:** I found no unused code or CSS for these pages, and no untrue comments in `solution.ts`, `puzzle-list.ts`, `how-to-play.ts` and `key.ts`.
- **Screenshots:** `solution.png`, `list.png` and `how-to-play.png` match the spec.

## How I ran it

- I worked in my own worktree outside the repository and have removed it. For the measurements I used a temporary test file there, which is gone too.
- **A mistake of mine, now undone:** I first chose the path `scratchpad/wt`, where another worktree (at `242b388`) already existed. My `ln -s` followed its `node_modules` link and put a stray link, `node_modules/node_modules`, in the repository's real `node_modules` at 21:35:12. I removed that link soon after. I changed nothing else there and didn't use that worktree for the review.

## Outcome

The review at the end of the plan also checks these fixes.

1. Fixed in 34fa398, also for the solved Puzzle page: a long name breaks. The test is in ffc2f93.
2. Fixed in ffc2f93.
3. Kept: the counts come from the same game as the Board.
4. Fixed in ffc2f93.
5. Kept: the commits are not rewritten.
6. Kept: the test is for the example in the spec.
