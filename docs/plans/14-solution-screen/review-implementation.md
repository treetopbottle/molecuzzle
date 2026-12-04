# Review of the implementation of plan 14

Commits reviewed: 1656f29..4cb01ff (`git diff 1656f29^ 4cb01ff`), and the code as it is at 4cb01ff.

This review looks at the plan as a whole. It doesn't repeat the findings of [review-plan.md](review-plan.md), the reviews of steps 1 to 4 or [review-decisions.md](review-decisions.md). `npm run check` passes at 4cb01ff: typecheck, 321 unit tests, 46 end-to-end tests and 11 screenshot tests.

## Findings

1. **should fix**: `tests/unit/ui/ui.test.ts:277` ("Solution.04 Next puzzle → goes to onOpen…") clicks the panel's hidden "Next puzzle →", not the one on the solution view's card.
   - `button()` (`tests/unit/ui/ui.test.ts:39`) takes the first button with that text in the order of the page. `#play` comes before `#solution`, so it finds the panel's `<button id="nextPuzzle" hidden>` (`src/ui/panel.ts:75`). On unsolved Serine that button is hidden, not disabled, and its `data-open` is "8" (`src/ui/panel.ts:116`). The `#info` listener calls `onOpen(8)`, which is what the test expects.
   - So the test would still pass if `"solution"` were removed from `for (const id of ["info", "solution"])` at `src/ui/ui.ts:51`, and the card's button did nothing.
   - The e2e test at `tests/e2e/check.spec.ts:151` still covers the rule on the built page, because `getByRole` skips hidden elements.
   - Fix: click the card's own button, for example `#solutionCard [data-open]`, or make `button()` skip hidden elements.
2. **note**: The first half of Solution.05, "the page scrolls to the top", is only tested in happy-dom with `scrollTo` mocked (`tests/unit/ui/ui.test.ts:211` and `:229`). The e2e test at `tests/e2e/check.spec.ts:85` checks only the focus. The scroll matters on a phone, where the Player may have scrolled down to Show solution. A phone e2e test could scroll to Show solution, click it and expect `scrollY` to be 0.
3. **note**: Solution.03 says the counts and the panel are as before Show solution. No test checks those two after Back. `tests/e2e/check.spec.ts:85` checks the Board and Undo, `:162` the status line and the badge. Nothing checks the counts line, or that the panel still shows "?" and doesn't name the Molecule, the case that step 4 removed with "Panel.01, List.02 a shown solution leaves the Puzzle unsolved". The risk is low: Back doesn't render again, and Help.01's test (`tests/unit/app.test.ts:122`) checks that no new view is rendered.
4. **note**: `docs/spec/README.md:11` still says that `src/app.ts` "has no features of its own". Decision 0035 (`docs/decisions.md:429`) now says that the Glue carries out Help and that its tests are in `app.test.ts`, as for GlobalProgress.05. The outcome of finding 7 of review-decisions.md fixed 0035 but not this line, so the two disagree.
5. **note**: `Game.done()` and `View.done` (`src/puzzle/api.ts:75`, `src/puzzle/game.ts:68`, `src/ui/api.ts:74`) now mean the same as a status of solved. They were there because a shown solution also counted as done. The Design keeps `done()` on purpose, so nothing is wrong, but a later cleanup could let the panel read `status` and drop `View.done`.

## Outcome

1. Fixed in 59c2a9b: the test clicks `#solutionCard button[data-open]`, and fails when the solution view's click listener is removed.
2. Kept: the user asked to fix findings 1 and 5 only. The unit test covers the call to `scrollTo`.
3. Kept: the user asked to fix findings 1 and 5 only. Back doesn't render again, and Help.01's test checks that no new view is rendered.
4. Kept for now: the clash comes from 0035's wording, "the Glue carries it out". Help holds because nothing changes the game, and the Glue is only where it could break. Whether to reword 0035 or move Help to `ui.md` is the user's choice.
5. Fixed in 3c9d2d3: `Game.done()` and `View.done` are gone, and the panel reads `status`.
