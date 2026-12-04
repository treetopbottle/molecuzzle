# Review of step 2 of plan 14

Commits reviewed:
- 161f85a test: the solution view, its drawing and its card, and the handler onShowSolution (plan 14, step 2)
- d15b5e7 feat: the UI's solution view, with the drawing of a solution, Back and Escape (plan 14, step 2)

Checks at d15b5e7:
- `npm run typecheck` passes.
- `npm test` passes: 19 files, 326 tests.
- `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes: 40 tests.
- I skipped the screenshot tests (`npm run test:screenshots`, which needs podman). The author says they passed with no change. Step 2 adds no screenshot, and `solution.png` comes in step 3.

Tests commit, in a separate `git worktree` of 161f85a with `node_modules` symlinked in (the worktree is removed now):
- `tsc` fails on the missing `showSolution`, `onShowSolution`, `{ solution: true }` and `solution.ts`, as the step expects.
- 14 tests fail, and `solution.test.ts` fails to import. Each fails for the expected reason: a missing handler or method, "Board, 3 by 2", a `.cell` in the drawing, or no `#play`.
- 3 new tests already pass there. They are named in the third note below.

## Findings

1. **must fix**: The Bonds in the solution drawing are invisible. See `src/ui/style.css:58` and `src/ui/board.ts:52`. Bond lines get their stroke only from `.edge .vis { stroke: var(--bond); stroke-width: 3.4; ... }`. In solution mode a Bond is a `<g class="bond" role="img">` with no `.edge`, and its `<line class="vis">` has no stroke attribute. An SVG line has no stroke by default, so the drawing shows the Atoms and hydrogens but none of the Bonds. That breaks Solution.02 ("the Bonds of the solution"). No unit test can see this, because happy-dom doesn't compute styles. The e2e tests can't reach the view yet, because `app.ts` doesn't call `ui.showSolution` until step 3. The prototype has `.vis` without the `.edge` scope. A fix is `.edge .vis, .bond .vis { ... }`, or a `.bond .vis` rule with the same stroke. The hover rule at `:61` should stay on `.edge` only. Step 3's `solution.png` would catch this, but it is a bug in this step's code.

2. **should fix**: The test of the drawing's pulse doesn't test the change that it covers. See `tests/unit/ui/board.test.ts:241`. It passes at 161f85a, before `&& onChange` was added at `src/ui/board.ts:112`. The drawing's model is always created solved, so `wasSolved` is true from the start (`:37`) and nothing ever adds `pulse`. The guard can't be reached from this test, and probably not from any use in the Design. Either drop the guard and keep the test as a check of Solution.02, or say in the test that it holds without the guard. Making the guard testable would need a model that turns solved after creation. Today the guard is code with no test that fails without it.

3. **note**: Three new tests pass at the tests commit, because the behaviour they check already existed:
   - `tests/unit/ui/board.test.ts:72`, Board.01's dots. The spec only now describes dots the Board already drew.
   - `tests/unit/ui/ui.test.ts:295`, `open` on the play view leaves focus where it is.
   - Finding 2's test.

   The first two are fine as tests of the spec. Mention them in the step's checkpoint so nobody expects them to fail.

4. **note**: Some tests carry rule ids that step 2 doesn't name. `tests/unit/ui/ui.test.ts:225` names Page.01, and `:284` and `:295` name Solution.04. Both rules are in step 3. The behaviour these tests check (`open()` shows `#play` and focuses Show solution) is in step 2's Design, so testing it now is right. But the full Solution.04 (Next lands on the next Puzzle where it was left) and Page.01 are covered only when step 3 adds its tests. Step 3 should not count these tests as its own.

5. **note**: The heading levels on the solution view jump. See `src/ui/solution.ts:32` and `src/ui/index.html:37`. The Molecule's name is an `h3` under the `h2` "The solution of Puzzle <n>", as the brief says. The plan didn't fix this. While `#play` is hidden, the page's only `h1` (the panel's title, `src/ui/panel.ts:71`) is hidden too. So a screen reader's heading list on the solution view starts at level 2. That is minor and needs no decision. Step 5 or the architecture text could mention the level next to the Design's `<h2 id="solutionTitle">`.

6. **note**: `.card` at `src/ui/style.css:17` repeats every declaration of `.panel` at `:22`. The Design asks only that the card have the panel's look. One rule `.panel, .card { ... }` would keep the two from drifting apart when the theme changes.

7. **note**: The file comment at `src/ui/board.ts:2-3` says the solution drawing "has only its Bonds". The drawing also has the Atoms and their hydrogens. The comment means that it has no empty Slots and no grid points, and saying that would be clearer.

Everything else matches the Design and the spec rules of the step:
- `BoardOptions` and the drawing's name, roles, missing `.hit`, `tabindex` and dots.
- `renderSolution`, with its order, `btnBack`, `data-open` and no Next on Puzzle 30.
- `index.html`, the `[hidden]` rule and the grids at 820 px.
- `showSolution`, which removes `pulse` from `#board`, calls `scrollTo(0, 0)` and focuses with `preventScroll`.
- Back and Escape go to `#btnSolve`. Ctrl+Z and Cmd+Z do nothing on the solution view, and `open()` shows `#play`.
- `app.ts` only renames the handler, as step 2 says. The confirm before Show solution stays until step 3, as you noted.

## Outcome

1. Fixed in fdae5c6: `.bond .vis` gets the stroke of `.edge .vis`. The hover rules stay on `.edge`. Step 3's `solution.png` and an end-to-end test check that the Bonds show.
2. Fixed in fdae5c6: the guard is gone. The test says that it holds because a Board created solved never pulses.
3. Kept: the first two test rules that the spec only now writes down. The third is finding 2.
4. Kept: step 3 adds its own tests of Page.01 and Solution.04.
5. Kept: the h3 follows the h2 of the view, so the order is right within the view. The page has no h1 while the play view is hidden, which is minor.
6. Fixed in fdae5c6: one rule `.panel, .card`.
7. Fixed in fdae5c6: the comment says that the drawing has no Grid points or empty Slots.
