# Review of plan 22, step 9: Pictures

Commits reviewed: 568d938 (test: Pictures or numbers on the Puzzle overview) and 38abdff (feat: The Puzzle overview shows the Puzzles as pictures or as numbers).

There are no must-fix findings. Findings 2, 3 and 4 come from reading the code. I did not measure them in a browser, as I may only run the README's commands and may not write files.

## Findings

1. **should fix** `tests/e2e/check.spec.ts:189`: the phone half of the List.04 test never runs.
   - In `playwright.config.ts` the phone project has `testMatch: /(layout|phone)\.spec\.ts/`, so `check.spec.ts` runs only at 1280×800. The `else` branch (line 203) is dead code, although the title says "and only numbers on a phone".
   - The spec's example "a phone has only numbers" therefore has no end-to-end test.
   - The unit test uses a fake `wide`. So nothing tests the real `matchMedia` in `src/browser.ts:20-24` on a narrow screen, or its `change` event. If `wide` were always true, all tests would still pass.
   - A test in `phone.spec.ts` would hold the example. A resize across 820 and 821 px while the overview shows would hold the limit and the event.

2. **should fix** `src/ui/style.css:60-62`: a long name is probably wider than its button's column.
   - A column can be as narrow as 140 px. That leaves about 122 px for the label inside the padding and border.
   - Once Puzzle 40 is solved, its label has the single word "Dicyclohexylcarbodiimide". From the width of "Ethanol" in `pictures.png`, I estimate about 155 px.
   - Nothing lets the word break. `.pictures li` is a grid with an automatic column, so the button grows past its `li`.
   - At 1280 px, Puzzle 40 is in the last of 7 columns, so its button would stick out on the right. At about 900 px there are 5 columns, and it would cover part of Puzzle 41.
   - "Trichloroisocyanuric" (Puzzle in the same style, 20 letters) is close to the limit.
   - `minmax(0, 1fr)` for the column of the `li`, with `overflow-wrap: anywhere` on the label, would prevent it. No test or screenshot has a long solved name as a picture.

3. **note** `src/ui/ui.ts:80`: a change of width while the overview shows can lose the keyboard focus.
   - `renderOverview()` replaces all the buttons. If focus is on a Puzzle's button, it is lost. If focus is on "Pictures" or "Numbers" and the screen gets narrow, that button is hidden.
   - Zooming in with the keyboard also crosses 820 px. No rule covers this.

4. **note** `src/ui/style.css:63`: nothing shows that `content-visibility: auto` works or is needed.
   - The plan says to draw a picture only when it scrolls into view if 101 pictures take more than 200 ms. The commits and the plan don't record a measurement.
   - The property can only skip layout and painting. `renderPuzzleList` still makes 101 games and all their SVG elements at once. So it is not the plan's fallback if making them is the slow part.
   - The comment "the browser draws it only near the screen" depends on the browser applying the property to an `svg` element. I could not confirm that. Measure it, then keep the line with the number or remove it.

5. **note** `tests/unit/app.test.ts:143`: the test of `boardOf` has no Puzzle that was reset.
   - It covers a solved Puzzle, one with a Bond, the open one and an untouched one. A Puzzle marked solved with an empty entry must have a picture with no Bonds (GlobalProgress.07).
   - The code does this, as `boardOf` uses the same `resume()` as opening a Puzzle. That function has its own test at line 409. One more line here would hold it for the picture.

6. **note** `tests/unit/app.test.ts:144`, `tests/unit/ui/board.test.ts:282`: the feat commit corrects two tests of the tests commit.
   - `[[0, 1, 1]]` became `[[1, 2, 1]]`, and a type changed. In the tests commit, the first is a wrong Bond for the Puzzle, not only a missing feature.
   - Both corrections are right. The change to the List.03 test in `puzzle.spec.ts` is also right, as it now checks the names of the buttons.

## Checked and fine

- **Checks:** at 38abdff the type check passes, and so do 855 unit tests and 71 end-to-end tests. I did not run the screenshot tests, as asked. At 568d938 the 6 new unit tests fail. I did not run the end-to-end tests there.
- **The picture is the Board as the Puzzle opens:** `boardOf` gives the game itself for the open Puzzle and `resume()` for the others. That covers a solved Puzzle, a reset one and one with saved Bonds.
- **Nothing is written:** `boardOf` and `resume()` only read `progress` and make a game. Only `open()` and `keep()` call the store.
- **List.05 and Board.01:** a picture has the Atoms with their small balls, the Grid points, the Bonds and the empty Slots. It has no click area, `tabindex`, role or name, and it is `aria-hidden`. It never pulses, as it is created solved and rendered once.
- **Solution.02:** the drawing of the solution still has no Grid points or empty Slots, and keeps its roles and names. The Player's Board is unchanged.
- **List.01:** the names, ✓, the mark of the open Puzzle and the click are the same in both ways.
- **List.04:** pictures show first. The choice stays between visits and is not saved. A narrow screen has no choice and never calls `boardOf`. A change of width on another page does nothing until the overview opens.
- **Focus:** "Pictures" and "Numbers" are not drawn again, so focus stays on the one that was used. Tab then goes through the Puzzles' buttons in order, with one stop for each.
- **Design:** `boardOf` and `wide` are as in the plan, and the UI keeps the choice. No other interface changed.
- **Comments:** apart from finding 4, the new comments are true. The limit in `browser.ts` matches `style.css`.
- **Screenshots:** `pictures.png` shows Puzzle 1 with its solution, ✓ and "Ethanol", Puzzle 3 marked and Puzzle 5 with one Bond and no name. "Pictures" is chosen. `list.png` shows the same page with "Numbers" chosen, only numbers, and ✓ on Puzzle 1. Both match the spec.

My two worktrees and their folder are removed.

## Outcome

1. Fixed in 785bee4: a test on the phone checks that there are only numbers. It also makes the screen 821 and 820 px wide while the overview shows.
2. Fixed in 28963d5: a long name breaks. The test in 785bee4 found Puzzles 39 and 40 too wide at 821 px.
3. Kept: no rule covers it, and it only happens when the width crosses 820 px.
4. Kept, with the measurement in the comment since 28963d5. At 1280×800 in Chromium, opening the overview took about 210 ms until it was painted. With this line it takes about 130 ms.
5. Fixed in 785bee4.
6. Kept: the commits are not rewritten.
